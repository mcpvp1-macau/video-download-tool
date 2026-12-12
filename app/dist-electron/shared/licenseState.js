"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isStorageLocked = isStorageLocked;
/**
 * license.bin 仍在、只是系统钥匙串 / DPAPI 拒绝解密（SPEC C3，K8 storage_locked）。
 * 主进程（license:retryStorage）与渲染层（授权面板、Paywall、重试按钮）共用这一个判定。
 */
function isStorageLocked(state) {
    return state?.kind === 'blocked' && state.reason === 'storage_locked';
}
