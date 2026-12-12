"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EXITED_BEFORE_READY_PREFIX = exports.STARTUP_TIMEOUT_PREFIX = void 0;
exports.errorSummary = errorSummary;
exports.sidecarFailureCause = sidecarFailureCause;
exports.sidecarFailure = sidecarFailure;
// startSidecar 启动失败的报错前缀：sidecar.ts 用这两个常量拼报错，这里据此分类，改文案两边一致
exports.STARTUP_TIMEOUT_PREFIX = 'sidecar did not become ready';
exports.EXITED_BEFORE_READY_PREFIX = 'sidecar exited before ready';
// 原因里的错误摘要只取首行并截断；完整错误已由 sidecar 启动日志记录
const DETAIL_MAX_CHARS = 200;
// sidecar 启动错误的首行以「; stderr:」收尾、stderr 本身在后面几行：去掉这个悬空的段
const DANGLING_STDERR_LABEL = /;\s*stderr:\s*$/;
function messageOf(err) {
    return err instanceof Error ? err.message : String(err);
}
function errorSummary(err) {
    return messageOf(err).split('\n', 1)[0].replace(DANGLING_STDERR_LABEL, '').slice(0, DETAIL_MAX_CHARS);
}
function sidecarFailureCause(err) {
    const message = messageOf(err);
    if (message.startsWith(exports.STARTUP_TIMEOUT_PREFIX))
        return 'startup_timeout';
    if (message.startsWith(exports.EXITED_BEFORE_READY_PREFIX))
        return 'exited_early';
    return 'other';
}
/** 启动失败的原因：大类决定界面上的通俗说明，摘要只给排查用 */
function sidecarFailure(err) {
    return { cause: sidecarFailureCause(err), detail: errorSummary(err) };
}
