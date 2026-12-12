"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBatchActive = getBatchActive;
exports.setBatchActive = setBatchActive;
exports.confirmExitIfBatchActive = confirmExitIfBatchActive;
exports.registerBatchQuitGuard = registerBatchQuitGuard;
const electron_1 = require("electron");
const data_operation_gate_1 = require("./data-operation-gate");
/**
 * Tracks whether the Batch_Download_Page queue is in the `running` state
 * (requirements.md R8.9). The renderer synchronises this flag via a
 * fire-and-forget `batch:setActive` IPC send whenever the queue status
 * flips; the main process reads the flag from `before-quit` to decide
 * whether to prompt the user before exiting.
 *
 * Design note: this is single-window by construction (the app has only a
 * main BrowserWindow). A module-level boolean is the smallest fit; we
 * don't track per-window state because `before-quit` fires once for the
 * whole app and the flag is not observable by anything else.
 */
let batchActive = false;
/** Read the current flag. Intended for tests only — production callers
 * should use the confirmation helper below. */
function getBatchActive() {
    return batchActive;
}
/** Set the flag (test hook). */
function setBatchActive(v) {
    batchActive = !!v;
}
/**
 * Synchronous confirm dialog invoked from `before-quit`. Returns `true`
 * when the user confirms exit (or the queue isn't running), `false`
 * when the user cancels.
 *
 * The message contains the exact copy required by R8.9 so assistive tech
 * and QA can reliably find it. Default focus sits on "取消" — the
 * `cancelId` property binds Escape to the safe path.
 */
function confirmExitIfBatchActive() {
    if (!batchActive)
        return true;
    const res = electron_1.dialog.showMessageBoxSync({
        type: 'warning',
        buttons: ['取消', '退出'],
        defaultId: 0,
        cancelId: 0,
        title: '批量队列仍在执行',
        message: '批量队列仍在执行，退出将中止未完成的任务',
        detail: '当前批量下载尚未完成。确认退出将中止排队中和正在运行的任务；已经完成的结果会保留在历史记录中。',
    });
    // buttons index 1 = "退出"
    return res === 1;
}
/**
 * Register the IPC listener. Idempotent — safe to call once from
 * `registerIpc`. We use `ipcMain.on` (not `handle`) because the renderer
 * fires and forgets; no reply is needed and synchronous round-trips on
 * the renderer side are undesirable.
 */
function registerBatchQuitGuard() {
    electron_1.ipcMain.removeAllListeners('batch:setActive');
    electron_1.ipcMain.on('batch:setActive', (_event, active) => {
        // Preserve the busy flag during relocation; admission is closed and the
        // renderer cannot make an active queue appear idle while being torn down.
        if ((0, data_operation_gate_1.dataOperationsFrozen)())
            return;
        batchActive = active === true;
    });
}
