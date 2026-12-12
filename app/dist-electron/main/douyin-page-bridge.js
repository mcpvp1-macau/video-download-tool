"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DouyinPageBridge = exports.PAGE_BRIDGE_ALLOWED_PATHS = void 0;
exports.validatePageBridgeRequest = validatePageBridgeRequest;
exports.stripSdkManagedParams = stripSdkManagedParams;
exports.parseJsonPreservingBigInts = parseJsonPreservingBigInts;
exports.buildPageFetchScript = buildPageFetchScript;
/**
 * 抖音页面签名通道(Page Bridge)。
 *
 * 被 ArgusSecurityPlugin 门禁的端点(favorite / collects / listcollection,
 * 2026-09-10 起还有 mix/aweme,2026-09-14 起扩到作品详情 / 主页作品 / 合集 /
 * 音乐)要求
 * `uifid` + `timestamp` + `x-secsdk-web-signature`,后者只有页面内 webmssdk 的
 * fetch hook 能产出。本模块在登录分区的隐藏窗口里跑页面 fetch,把响应原样交回
 * sidecar;业务逻辑仍在 Python。设计见
 * docs/superpowers/specs/2026-08-22-my-content-page-bridge-design.md。
 *
 * 窗口装配见 ./douyin-page-bridge-electron，文档生命周期见 ./page-bridge-document。
 */
const page_bridge_document_1 = require("./page-bridge-document");
exports.PAGE_BRIDGE_ALLOWED_PATHS = new Set([
    '/aweme/v1/web/aweme/favorite/',
    '/aweme/v1/web/collects/list/',
    '/aweme/v1/web/collects/video/list/',
    '/aweme/v1/web/aweme/listcollection/',
    '/aweme/v1/web/mix/listcollection/',
    '/aweme/v1/web/mix/aweme/',
    '/aweme/v1/web/aweme/detail/',
    '/aweme/v1/web/aweme/post/',
    '/aweme/v1/web/mix/detail/',
    '/aweme/v1/web/mix/list/',
    // 作者主页「合集」的第二个来源(new mix)。当前不在 Argus 名单里，但
    // ``get_user_mix`` 与 ``mix/list`` 一起走本通道，名单不放行就会 400。
    '/aweme/v1/web/series/list/',
    '/aweme/v1/web/music/detail/',
    '/aweme/v1/web/music/aweme/',
    '/aweme/v1/web/music/list/',
]);
// 页面 SDK 自己会补这几项(并追加 timestamp / x-secsdk-web-signature);
// 由 sidecar 带来的值只会和页面上下文冲突。
const SDK_MANAGED_PARAMS = new Set(['msToken', 'a_bogus', 'uifid']);
const IN_PAGE_FETCH_TIMEOUT_MS = 25_000;
function toStringMap(raw) {
    if (raw === null || raw === undefined)
        return {};
    if (typeof raw !== 'object' || Array.isArray(raw))
        return null;
    const out = {};
    for (const [key, value] of Object.entries(raw)) {
        if (value === null || value === undefined)
            continue;
        if (typeof value === 'object')
            return null;
        out[key] = String(value);
    }
    return out;
}
function validatePageBridgeRequest(raw) {
    if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
        return { error: 'body must be an object' };
    }
    const obj = raw;
    if (typeof obj.path !== 'string' || !exports.PAGE_BRIDGE_ALLOWED_PATHS.has(obj.path)) {
        return { error: 'path not allowed' };
    }
    const method = obj.method === undefined ? 'GET' : obj.method;
    if (method !== 'GET' && method !== 'POST')
        return { error: 'method not allowed' };
    const query = toStringMap(obj.query);
    if (query === null)
        return { error: 'query must be a flat object' };
    let form = null;
    if (method === 'POST') {
        form = toStringMap(obj.form);
        if (form === null)
            return { error: 'form must be a flat object' };
    }
    return { request: { path: obj.path, query, method, form } };
}
function stripSdkManagedParams(query) {
    const out = {};
    for (const [key, value] of Object.entries(query)) {
        if (!SDK_MANAGED_PARAMS.has(key))
            out[key] = value;
    }
    return out;
}
/**
 * `JSON.parse` 会把超过 2^53 的整数四舍五入:抖音的 `collects_id` 是裸 int64
 * (7288947735614046258 → 7288947735614046000),sidecar 再拿它去查就是一个不存在的
 * 收藏夹,抖音回 `aweme_list:null`,和"空收藏夹"完全同形。
 *
 * 实现刻意**不用** reviver 的 `context.source`(V8 ≥ 11.4):那是运行时特性,
 * Electron 29(V8 12.2)有,但仓库 CI 与本地工具链跑的 Node 20(V8 11.3)没有——
 * 依赖它会让这条不变量在测试环境里静默失效,只能靠生产环境验证。改成先扫描原文、
 * 把不安全的整数字面量加引号,任何运行时行为一致,测试也就真的护得住。
 */
function parseJsonPreservingBigInts(text) {
    return JSON.parse(quoteUnsafeIntegerLiterals(text));
}
const CHAR_QUOTE = 0x22;
const CHAR_BACKSLASH = 0x5c;
const CHAR_MINUS = 0x2d;
const CHAR_PLUS = 0x2b;
const CHAR_DOT = 0x2e;
const CHAR_ZERO = 0x30;
const CHAR_NINE = 0x39;
const CHAR_LOWER_E = 0x65;
const CHAR_UPPER_E = 0x45;
function isDigit(code) {
    return code >= CHAR_ZERO && code <= CHAR_NINE;
}
/**
 * 把 JSON 文本里**超出安全范围的整数字面量**原地加引号,其余字节不动。
 * 字符串内容(含转义)整段跳过,所以带数字的文本值不会被误伤;小数与指数形式
 * 不是整数字面量,同样保持数字类型。
 */
function quoteUnsafeIntegerLiterals(text) {
    let out = '';
    let copiedUpTo = 0;
    let i = 0;
    while (i < text.length) {
        const code = text.charCodeAt(i);
        if (code === CHAR_QUOTE) {
            i += 1;
            while (i < text.length) {
                const inner = text.charCodeAt(i);
                if (inner === CHAR_BACKSLASH) {
                    i += 2;
                    continue;
                }
                i += 1;
                if (inner === CHAR_QUOTE)
                    break;
            }
            continue;
        }
        if (code !== CHAR_MINUS && !isDigit(code)) {
            i += 1;
            continue;
        }
        // JSON 数字:  -?  int  ( . frac )?  ( [eE] [+-]? exp )?
        const start = i;
        if (code === CHAR_MINUS)
            i += 1;
        const digitsStart = i;
        while (i < text.length && isDigit(text.charCodeAt(i)))
            i += 1;
        if (i === digitsStart) {
            // 单独的 `-`(非 JSON 数字)。原样跳过,好让畸形响应照旧抛 SyntaxError,
            // 而不是被我们改写成能 parse 的东西。
            i = start + 1;
            continue;
        }
        let isInteger = true;
        if (i < text.length && text.charCodeAt(i) === CHAR_DOT) {
            isInteger = false;
            i += 1;
            while (i < text.length && isDigit(text.charCodeAt(i)))
                i += 1;
        }
        const exponent = i < text.length ? text.charCodeAt(i) : 0;
        if (exponent === CHAR_LOWER_E || exponent === CHAR_UPPER_E) {
            isInteger = false;
            i += 1;
            const sign = i < text.length ? text.charCodeAt(i) : 0;
            if (sign === CHAR_PLUS || sign === CHAR_MINUS)
                i += 1;
            while (i < text.length && isDigit(text.charCodeAt(i)))
                i += 1;
        }
        const literal = text.slice(start, i);
        if (isInteger && !Number.isSafeInteger(Number(literal))) {
            out += text.slice(copiedUpTo, start) + '"' + literal + '"';
            copiedUpTo = i;
        }
    }
    return copiedUpTo === 0 ? text : out + text.slice(copiedUpTo);
}
/**
 * 页面内执行的脚本:相对路径 fetch(同源,经 SDK hook),返回 { status, text }。
 * 超时 / 网络错误返回 status 0 + error,交给 main 进程分类。
 */
function buildPageFetchScript(request) {
    const qs = new URLSearchParams(stripSdkManagedParams(request.query)).toString();
    const url = JSON.stringify(qs ? `${request.path}?${qs}` : request.path);
    const body = request.method === 'POST' ? JSON.stringify(new URLSearchParams(request.form ?? {}).toString()) : 'null';
    return `(async () => {
  const init = { method: ${JSON.stringify(request.method)}, credentials: 'include', signal: AbortSignal.timeout(${IN_PAGE_FETCH_TIMEOUT_MS}) };
  const body = ${body};
  if (body !== null) {
    init.headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
    init.body = body;
  }
  try {
    const response = await fetch(${url}, init);
    const text = await response.text();
    return { status: response.status, text };
  } catch (error) {
    const name = error && error.name ? String(error.name) : '';
    return { status: 0, text: '', error: name === 'TimeoutError' || name === 'AbortError' ? 'timeout' : String(error) };
  }
})()`;
}
const CALLER_GONE = { ok: false, error_code: 'TIMEOUT', message: 'caller gave up before the request started' };
function decodePageResponse(raw) {
    const result = raw;
    if (!result || typeof result.status !== 'number') {
        throw new page_bridge_document_1.BridgeFailure('PAGE_LOAD_FAILED', 'page fetch returned an unexpected value');
    }
    if (result.status === 0) {
        if (result.error === 'timeout')
            throw new page_bridge_document_1.BridgeFailure('TIMEOUT', 'page fetch timed out', true);
        throw new page_bridge_document_1.BridgeFailure('PAGE_LOAD_FAILED', result.error ?? 'page fetch failed');
    }
    const text = typeof result.text === 'string' ? result.text : '';
    let body = null;
    try {
        body = parseJsonPreservingBigInts(text);
    }
    catch {
        body = null;
    }
    // `text` is only for the non-JSON fallback case.
    return { ok: true, http_status: result.status, body, text: body === null ? text.slice(0, 512) : '' };
}
class DouyinPageBridge {
    deps;
    record = null;
    queue = Promise.resolve();
    constructor(deps) {
        this.deps = deps;
    }
    fetch(request, signal) {
        // sidecar 那头已经超时 / 取消的请求,排到队首时直接跳过,别再占着串行队列跑一遍。
        const run = this.queue.then(() => {
            if (!signal?.aborted)
                return this.runOne(request);
            this.deps.log(`page-bridge path=${request.path} skipped=caller_gone`);
            return CALLER_GONE;
        });
        // 队列永不因单个失败而断链。
        this.queue = run.catch(() => undefined);
        return run;
    }
    disposeWindow() {
        const record = this.record;
        this.record = null;
        record?.dispose();
    }
    async runOne(request) {
        // 上一个请求可能已经挂上了 idle 计时器;本次请求的 await 边界会给它
        // 机会在请求进行中触发,必须先清掉,避免中途销毁窗口。
        this.record?.cancelIdle();
        const startedAt = Date.now();
        try {
            if (!(await this.deps.isLoggedIn())) {
                throw new page_bridge_document_1.BridgeFailure('NOT_LOGGED_IN', 'login partition has no Douyin session');
            }
            if (!this.record?.active) {
                this.disposeWindow();
                this.record = new page_bridge_document_1.PageBridgeDocument(this.deps.createWindow(), this.deps);
            }
            const result = decodePageResponse(await this.record.request(buildPageFetchScript(request)));
            this.deps.log(`page-bridge path=${request.path} http=${result.http_status} duration_ms=${Date.now() - startedAt}`);
            return result;
        }
        catch (error) {
            const failure = error instanceof page_bridge_document_1.BridgeFailure
                ? error
                : new page_bridge_document_1.BridgeFailure('PAGE_LOAD_FAILED', error instanceof Error ? error.message : String(error));
            if (failure.code !== 'NOT_LOGGED_IN' && !failure.keepWindow)
                this.disposeWindow();
            this.deps.log(`page-bridge path=${request.path} error=${failure.code} duration_ms=${Date.now() - startedAt}`);
            return { ok: false, error_code: failure.code, message: failure.message };
        }
        finally {
            this.record?.armIdle(() => this.disposeWindow());
        }
    }
}
exports.DouyinPageBridge = DouyinPageBridge;
