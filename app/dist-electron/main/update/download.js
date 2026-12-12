"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.latestAssetUrl = latestAssetUrl;
exports.versionAssetUrl = versionAssetUrl;
exports.isAllowedUpdateUrl = isAllowedUpdateUrl;
exports.fetchSmall = fetchSmall;
exports.downloadVerified = downloadVerified;
const node_crypto_1 = require("node:crypto");
const promises_1 = __importDefault(require("node:fs/promises"));
const electron_1 = require("electron");
const releases_1 = require("../../shared/releases");
const electron_fetch_1 = require("./electron-fetch");
// 应用内更新的下载（spec §6.3）：只认 https 与 GitHub 发布相关主机、Douzy 下载服务器，手动逐跳校验跳转；
// 流式写 .part，边写边算 sha256，超过清单 size 立即中止；校验通过才 rename 成正式文件。
// allowLoopbackHttp（Ruling R2）仅供非发布构建的本地测试 feed：额外放行 http://127.0.0.1，默认关闭，
// 并随每一跳的校验一起传递。
const ALLOWED_HOSTS = new Set([
    'github.com', 'objects.githubusercontent.com', 'release-assets.githubusercontent.com', releases_1.DOWNLOAD_MIRROR_HOST,
]);
const LOOPBACK_HOST = '127.0.0.1';
const MAX_REDIRECTS = 5;
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);
// 超时只在调用方传了时才有：Electron 的 net.request 自己不超时，后面还有备用来源（或要和另一个来源比版本）时，
// 卡住的请求不能一直占着。fired 区分「超时」和「用户取消」（外层 signal）
function timeoutAbort(ms, outer) {
    if (!ms)
        return null;
    const controller = new AbortController();
    let fired = false;
    const fire = () => { fired = true; controller.abort(); };
    const onOuter = () => controller.abort();
    if (outer?.aborted)
        controller.abort();
    outer?.addEventListener('abort', onOuter, { once: true });
    let timer = setTimeout(fire, ms);
    return {
        signal: controller.signal,
        fired: () => fired,
        /** 空闲超时：每收到一块数据重新计时 */
        touch: () => { clearTimeout(timer); timer = setTimeout(fire, ms); },
        stop: () => { clearTimeout(timer); outer?.removeEventListener('abort', onOuter); },
    };
}
function latestAssetUrl(name) {
    return `${releases_1.RELEASES_LATEST_URL}/download/${encodeURIComponent(name)}`;
}
function versionAssetUrl(version, name) {
    return `${releases_1.RELEASES_URL}/download/desktop-v${encodeURIComponent(version)}/${encodeURIComponent(name)}`;
}
function isAllowedUpdateUrl(value, opts = {}) {
    try {
        const url = new URL(value);
        if (url.protocol === 'https:')
            return ALLOWED_HOSTS.has(url.hostname);
        return opts.allowLoopbackHttp === true && url.protocol === 'http:' && url.hostname === LOOPBACK_HOST;
    }
    catch {
        return false;
    }
}
// 不能用 net.fetch：Electron 29 里 redirect:'manual' 遇 3xx 会抛 "Redirect was cancelled"（见 electron-fetch.ts）。
function defaultFetch() {
    if (typeof electron_1.net?.request === 'function')
        return electron_fetch_1.electronFetch;
    return fetch;
}
async function fetchAllowed(initial, ctx) {
    let url = initial;
    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
        if (!isAllowedUpdateUrl(url, ctx))
            throw new Error('update download redirect to an unapproved host');
        const response = await ctx.fetchFn(url, { redirect: 'manual', signal: ctx.signal });
        if (!REDIRECT_STATUSES.has(response.status)) {
            if (!response.ok)
                throw new Error(`update download failed: HTTP ${response.status}`);
            return response;
        }
        const location = response.headers.get('location');
        if (!location)
            throw new Error('update download redirect without a location');
        url = new URL(location, url).toString();
    }
    throw new Error('update download has too many redirects');
}
async function* chunks(response, signal) {
    if (!response.body)
        return;
    const reader = response.body.getReader();
    // 中止时取消读取：传输层不一定会因 signal 让挂起的 read() 失败
    const onAbort = () => { reader.cancel().catch(() => undefined); };
    signal?.addEventListener('abort', onAbort, { once: true });
    try {
        for (;;) {
            const { done, value } = await reader.read();
            if (done)
                return;
            if (value)
                yield value;
        }
    }
    finally {
        signal?.removeEventListener('abort', onAbort);
        await reader.cancel().catch(() => undefined); // 提前中止（超限 / 取消）时释放连接
    }
}
async function fetchSmall(url, opts) {
    const timeout = timeoutAbort(opts.timeoutMs, opts.signal);
    const signal = timeout?.signal ?? opts.signal;
    try {
        const response = await fetchAllowed(url, { ...opts, signal, fetchFn: opts.fetchFn ?? defaultFetch() });
        const parts = [];
        let total = 0;
        for await (const chunk of chunks(response, signal)) {
            total += chunk.length;
            if (total > opts.maxBytes)
                throw new Error('update metadata too large');
            parts.push(chunk);
        }
        if (timeout?.fired())
            throw new Error('update metadata request timed out');
        return Buffer.concat(parts);
    }
    catch (error) {
        if (timeout?.fired())
            throw new Error('update metadata request timed out');
        throw error;
    }
    finally {
        timeout?.stop();
    }
}
async function downloadVerified(opts) {
    const part = `${opts.dest}.part`;
    await promises_1.default.rm(part, { force: true });
    try {
        await streamToFile(opts, part);
        await promises_1.default.rename(part, opts.dest);
    }
    catch (error) {
        await promises_1.default.rm(part, { force: true });
        throw error;
    }
}
async function streamToFile(opts, part) {
    const idle = timeoutAbort(opts.idleTimeoutMs, opts.signal);
    try {
        await writeVerified({ ...opts, signal: idle?.signal ?? opts.signal }, part, () => idle?.touch());
        if (idle?.fired())
            throw new Error('update download timed out');
    }
    catch (error) {
        if (idle?.fired())
            throw new Error('update download timed out');
        throw error;
    }
    finally {
        idle?.stop();
    }
}
async function writeVerified(opts, part, onChunk) {
    const response = await fetchAllowed(opts.url, { ...opts, fetchFn: opts.fetchFn ?? defaultFetch() });
    const hash = (0, node_crypto_1.createHash)('sha256');
    // 用 FileHandle 而不是 WriteStream：写盘失败（磁盘满、目录消失）直接 reject，
    // 不会在没有 error 监听的流上抛出主进程未捕获异常。
    const handle = await promises_1.default.open(part, 'wx');
    let received = 0;
    try {
        for await (const chunk of chunks(response, opts.signal)) {
            onChunk();
            received += chunk.length;
            if (received > opts.size)
                throw new Error('update download exceeds the manifest size');
            hash.update(chunk);
            await handle.writeFile(chunk);
            opts.onProgress?.(received, opts.size);
        }
    }
    finally {
        await handle.close();
    }
    if (received !== opts.size)
        throw new Error('update download size mismatch');
    if (hash.digest('hex') !== opts.sha256)
        throw new Error('update download sha256 mismatch');
}
