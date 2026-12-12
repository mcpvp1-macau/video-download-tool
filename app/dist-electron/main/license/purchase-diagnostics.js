"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordPurchaseFailure = recordPurchaseFailure;
const sidecarLogStore_1 = require("../stores/sidecarLogStore");
const NETWORK_REASONS = [
    ['timeout', /abort|timed?\s*out|timeout/i],
    ['dns', /ENOTFOUND|EAI_AGAIN|ERR_NAME_NOT_RESOLVED/],
    ['tls', /CERT_|certificate|SSL|TLS/i],
    ['connection', /ECONN|ENET|EHOST|ERR_CONNECTION|ERR_PROXY/],
];
function recordPurchaseFailure(code, error) {
    const message = error instanceof Error ? error.message : '';
    const network = NETWORK_REASONS.find(([, pattern]) => pattern.test(message))?.[0] ?? 'unknown';
    const status = error && typeof error === 'object' && 'status' in error ? error.status : null;
    const httpStatus = typeof status === 'number' && Number.isInteger(status) ? status : 'none';
    // 只记录本地错误分类，不写异常原文、URL、响应正文或授权/支付凭证。
    sidecarLogStore_1.sidecarLogStore.recordMain(`purchase failed code=${code} httpStatus=${httpStatus} network=${network}`);
}
