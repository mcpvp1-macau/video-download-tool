"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PAGE_BRIDGE_HEADER = void 0;
exports.createPageBridgeServer = createPageBridgeServer;
exports.startPageBridge = startPageBridge;
exports.rotatePageBridgeToken = rotatePageBridgeToken;
exports.stopPageBridge = stopPageBridge;
exports.disposePageBridgeWindow = disposePageBridgeWindow;
/**
 * Page bridge 的 loopback HTTP 入口:sidecar → Electron 的唯一反向通道。
 * 服务器随应用生命周期(app 启动到退出)存在,只接受 POST /fetch;每次派生
 * sidecar 只轮换 token(同步、无 I/O),保证 `startSidecar` 在第一个 await
 * 之前就已同步调用到 `spawn()`——sidecar 生命周期测试的既有断言依赖这一点。
 */
const node_crypto_1 = require("node:crypto");
const node_http_1 = require("node:http");
const douyin_page_bridge_electron_1 = require("./douyin-page-bridge-electron");
const douyin_page_bridge_1 = require("./douyin-page-bridge");
const sidecarLogStore_1 = require("./stores/sidecarLogStore");
exports.PAGE_BRIDGE_HEADER = 'x-douzy-page-bridge';
const MAX_BODY_BYTES = 64 * 1024;
const LOOPBACK = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);
function tokenMatches(header, token) {
    const value = Array.isArray(header) ? header[0] : header;
    // An empty header or an empty current token must never authenticate —
    // `timingSafeEqual` of two zero-length buffers is `true`, which would let
    // a bare `X-Douzy-Page-Bridge:` header through whenever the token getter
    // momentarily returns `''` (e.g. mid-`stopPageBridge`).
    if (typeof value !== 'string' || value.length === 0 || token.length === 0)
        return false;
    const a = Buffer.from(value);
    const b = Buffer.from(token);
    return a.length === b.length && (0, node_crypto_1.timingSafeEqual)(a, b);
}
function readBody(req) {
    return new Promise((resolve) => {
        const chunks = [];
        let size = 0;
        req.on('data', (chunk) => {
            size += chunk.length;
            if (size > MAX_BODY_BYTES) {
                resolve(null);
                req.destroy();
                return;
            }
            chunks.push(chunk);
        });
        req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
        req.on('error', () => resolve(null));
    });
}
function send(res, status, payload) {
    const body = JSON.stringify(payload);
    res.writeHead(status, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(body) });
    res.end(body);
}
function badRequest(res, message) {
    send(res, 400, { ok: false, error_code: 'BAD_REQUEST', message });
}
async function handle(bridge, getToken, req, res) {
    if (!LOOPBACK.has(req.socket.remoteAddress ?? '') || !tokenMatches(req.headers[exports.PAGE_BRIDGE_HEADER], getToken())) {
        send(res, 403, { ok: false, error_code: 'FORBIDDEN', message: 'forbidden' });
        return;
    }
    if (req.method !== 'POST' || req.url !== '/fetch') {
        send(res, 404, { ok: false, error_code: 'NOT_FOUND', message: 'not found' });
        return;
    }
    const raw = await readBody(req);
    if (raw === null) {
        badRequest(res, 'body too large');
        return;
    }
    let parsed;
    try {
        parsed = JSON.parse(raw);
    }
    catch {
        badRequest(res, 'invalid JSON');
        return;
    }
    const validated = (0, douyin_page_bridge_1.validatePageBridgeRequest)(parsed);
    if ('error' in validated) {
        badRequest(res, validated.error);
        return;
    }
    // sidecar 超时 / 取消会断开连接;把它传给 bridge,让还在排队的请求直接跳过。
    const callerGone = new AbortController();
    res.on('close', () => {
        if (!res.writableEnded)
            callerGone.abort();
    });
    send(res, 200, await bridge.fetch(validated.request, callerGone.signal));
}
function createPageBridgeServer(bridge, token) {
    const getToken = typeof token === 'function' ? token : () => token;
    return new Promise((resolve, reject) => {
        const server = (0, node_http_1.createServer)((req, res) => {
            handle(bridge, getToken, req, res).catch((error) => {
                sidecarLogStore_1.sidecarLogStore.recordMain(`page-bridge server error=${error instanceof Error ? error.message : String(error)}`);
                if (!res.headersSent)
                    send(res, 500, { ok: false, error_code: 'INTERNAL', message: 'internal error' });
            });
        });
        server.on('error', reject);
        server.listen(0, '127.0.0.1', () => {
            const { port } = server.address();
            resolve({
                url: `http://127.0.0.1:${port}`,
                token: getToken(),
                close: () => new Promise((done) => {
                    server.closeAllConnections?.();
                    server.close(() => done());
                }),
            });
        });
    });
}
// —— 单例生命周期 ——
// 服务器随 app 启动一次、退出时关闭;token 随每次 sidecar 派生同步轮换
// (见 rotatePageBridgeToken),避免在 `startSidecar` 里插入真正的 I/O await。
let currentBridge = null;
let currentServer = null;
let currentToken = null;
function freshToken() {
    return (0, node_crypto_1.randomBytes)(32).toString('hex');
}
async function startPageBridge() {
    if (currentServer) {
        currentToken = freshToken();
        sidecarLogStore_1.sidecarLogStore.recordMain(`page-bridge token rotated url=${currentServer.url}`);
        return { url: currentServer.url, token: currentToken };
    }
    currentBridge = (0, douyin_page_bridge_electron_1.createDouyinPageBridge)();
    currentToken = freshToken();
    currentServer = await createPageBridgeServer(currentBridge, () => currentToken ?? '');
    sidecarLogStore_1.sidecarLogStore.recordMain(`page-bridge listening url=${currentServer.url}`);
    return { url: currentServer.url, token: currentToken };
}
/**
 * 同步轮换当前 token(不做任何 I/O):每次 sidecar 派生调用,旧 token 立即失效、
 * 旧 page-bridge 窗口一并销毁,换取下一次 fetch 时的干净状态。服务器未启动时
 * 返回 null——调用方(`startSidecar`)据此判定 page bridge 不可用并 fail closed。
 */
function rotatePageBridgeToken() {
    if (!currentServer)
        return null;
    currentToken = freshToken();
    currentBridge?.disposeWindow();
    sidecarLogStore_1.sidecarLogStore.recordMain(`page-bridge token rotated url=${currentServer.url}`);
    return { url: currentServer.url, token: currentToken };
}
async function stopPageBridge() {
    const server = currentServer;
    const bridge = currentBridge;
    currentServer = null;
    currentBridge = null;
    currentToken = null;
    bridge?.disposeWindow();
    if (server)
        await server.close();
}
function disposePageBridgeWindow() {
    currentBridge?.disposeWindow();
}
