"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAllowedPluginSource = isAllowedPluginSource;
exports.defaultFetch = defaultFetch;
exports.verifyArchive = verifyArchive;
exports.downloadVerifiedArchive = downloadVerifiedArchive;
exports.downloadFromSources = downloadFromSources;
const node_crypto_1 = require("node:crypto");
const electron_1 = require("electron");
const registry_1 = require("./registry");
const zip_1 = require("./zip");
// 自动获取插件包的网络部分：只请求 YT_DLP_SOURCE_URLS 里的固定地址，按顺序换来源，收完先校验再交给调用方落盘。
const DEFAULT_TIMEOUT_MS = 30_000;
// 后面还有备用来源时，这么久没有新数据就换下一个；最后一个来源沿用调用方的空闲超时
const FALLBACK_TIMEOUT_MS = 10_000;
const MAX_DOWNLOAD_MS = 15 * 60_000;
const MAX_REDIRECTS = 5;
function isAllowedPluginSource(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && registry_1.YT_DLP_SOURCE_URLS.includes(url.href);
    }
    catch {
        return false;
    }
}
function defaultFetch() {
    if (typeof electron_1.net?.fetch === 'function') {
        return electron_1.net.fetch.bind(electron_1.net);
    }
    if (typeof fetch === 'function')
        return fetch;
    throw new Error('plugin material fetch is unavailable');
}
function isRedirect(status) {
    return [301, 302, 303, 307, 308].includes(status);
}
async function fetchAllowed(initialUrl, fetchFn, signal) {
    let currentUrl = initialUrl;
    for (let redirectCount = 0; redirectCount <= MAX_REDIRECTS; redirectCount += 1) {
        if (!isAllowedPluginSource(currentUrl))
            throw new Error('unapproved source redirect');
        // Electron 29 net.fetch 遇 redirect:'manual' 的 3xx 直接抛 "Redirect was cancelled"；白名单只认固定地址，
        // 任何跳转本就要拒（fail closed），这个来源算失败、换下一个。固定地址都是直链（2026-11-28 实测各镜像与
        // codeload 都直接回 200），别换成会 302 的地址（如 github.com/archive）。
        const response = await fetchFn(currentUrl, { redirect: 'manual', signal });
        if (!isRedirect(response.status)) {
            const finalUrl = response.url || currentUrl;
            if (!isAllowedPluginSource(finalUrl))
                throw new Error('unapproved source redirect');
            return response;
        }
        const location = response.headers.get('location');
        if (!location)
            throw new Error('plugin material redirect is missing a location');
        currentUrl = new URL(location, currentUrl).toString();
    }
    throw new Error('plugin material has too many redirects');
}
async function readLimitedBody(response, limit, onChunk) {
    if (!response.body) {
        const raw = await response.arrayBuffer();
        const body = Buffer.isBuffer(raw) ? raw : Buffer.from(raw);
        if (body.byteLength > limit)
            throw new Error('plugin material is too large');
        return body;
    }
    const reader = response.body.getReader();
    const chunks = [];
    let total = 0;
    while (true) {
        const { done, value } = await reader.read();
        if (done)
            break;
        if (!value)
            continue;
        onChunk();
        const chunk = Buffer.from(value);
        total += chunk.byteLength;
        if (total > limit) {
            await reader.cancel().catch(() => { });
            throw new Error('plugin material is too large');
        }
        chunks.push(chunk);
    }
    return Buffer.concat(chunks, total);
}
// 空闲超时每收到一块数据就重新计时，慢速网络只要还在传就不中止；
// 总时长上限从发请求起算、从不重置（下载期间其他插件 IPC 都在排队，不能无限挂着）。
function armTimeouts(controller, timeouts) {
    const abort = () => controller.abort();
    const deadline = setTimeout(abort, timeouts.maxMs);
    let idle = setTimeout(abort, timeouts.idleMs);
    return {
        restart: () => { clearTimeout(idle); idle = setTimeout(abort, timeouts.idleMs); },
        stop: () => { clearTimeout(idle); clearTimeout(deadline); },
    };
}
async function downloadMaterial(url, limit, fetchFn, timeouts) {
    if (!isAllowedPluginSource(url))
        throw new Error('unapproved source');
    const controller = new AbortController();
    const timers = armTimeouts(controller, timeouts);
    try {
        const response = await fetchAllowed(url, fetchFn, controller.signal);
        if (!response.ok)
            throw new Error(`download failed: ${response.status}`);
        const declared = Number(response.headers.get('content-length') ?? '0');
        if (declared > limit)
            throw new Error('plugin material is too large');
        const body = await readLimitedBody(response, limit, timers.restart);
        if (body.byteLength === 0)
            throw new Error('plugin material is empty');
        return body;
    }
    catch (error) {
        if (controller.signal.aborted || error.name === 'AbortError') {
            throw new Error('plugin material request timed out');
        }
        throw error;
    }
    finally {
        timers.stop();
    }
}
// 只按已核准的内容摘要缓存 ZIP 检查；每次读盘仍对实际字节计算摘要。
const verifiedDigests = new Set();
function verifyArchive(archive) {
    const archiveSha256 = (0, node_crypto_1.createHash)('sha256').update(archive).digest('hex');
    if (verifiedDigests.has(archiveSha256))
        return archiveSha256;
    if (!(0, zip_1.isZipArchive)(archive))
        throw new Error('source archive is not a zip file');
    if (!registry_1.YT_DLP_ACCEPTED_SHA256.includes(archiveSha256))
        throw new Error('source archive checksum mismatch');
    verifiedDigests.add(archiveSha256);
    return archiveSha256;
}
// 按 YT_DLP_SOURCE_URLS 的顺序试：网络错误、非 200、跳转、超时、内容校验不过都换下一个，
// 全部失败时报最后一个来源的错误。总时长上限从第一次请求起算，所有来源共用。
async function downloadVerifiedArchive(fetchFn, options) {
    const idleMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const fallbackIdleMs = Math.min(idleMs, options.fallbackTimeoutMs ?? FALLBACK_TIMEOUT_MS);
    const deadline = Date.now() + (options.maxDurationMs ?? MAX_DOWNLOAD_MS);
    let lastError = new Error('plugin material request timed out');
    for (const [index, url] of registry_1.YT_DLP_SOURCE_URLS.entries()) {
        const maxMs = deadline - Date.now();
        if (maxMs <= 0)
            break;
        const isLast = index === registry_1.YT_DLP_SOURCE_URLS.length - 1;
        try {
            const body = await downloadMaterial(url, registry_1.YT_DLP_REGISTRY.maxArchiveBytes, fetchFn, {
                idleMs: isLast ? idleMs : fallbackIdleMs,
                maxMs,
            });
            return { body, digest: verifyArchive(body) };
        }
        catch (error) {
            lastError = error;
        }
    }
    throw lastError;
}
async function downloadFromSources(fetchFn, options) {
    return (await downloadVerifiedArchive(fetchFn, options)).body;
}
