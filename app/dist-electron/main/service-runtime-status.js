"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getServiceUnavailable = getServiceUnavailable;
exports.setServiceUnavailable = setServiceUnavailable;
exports.registerServiceStatusIpc = registerServiceStatusIpc;
exports.restartOrRetryService = restartOrRetryService;
const electron_1 = require("electron");
const data_operation_gate_1 = require("./data-operation-gate");
// 后台服务（标准版 sidecar 也起不来，或运行中停止响应且自动重启失败）的故障状态。主进程是唯一
// 真源：不再弹系统错误框退出，渲染层启动时经 `runtime:getServiceUnavailable` 取一次，之后只听
// `runtime:serviceUnavailable` 广播，在界面顶部提示并提供重试。
const STILL_UNAVAILABLE_MESSAGE = '后台服务仍未能启动，原因见页面顶部的提示';
let current = null;
let retryService = null;
function getServiceUnavailable() {
    return current;
}
function setServiceUnavailable(next) {
    // 每次服务正常启动都会清一次；本来就没有故障时不必打扰渲染层
    if (current === null && next === null)
        return;
    current = next;
    for (const w of electron_1.BrowserWindow.getAllWindows()) {
        if (!w.isDestroyed())
            w.webContents.send('runtime:serviceUnavailable', next);
    }
}
/** 重试会拉起 sidecar、读写数据目录：与其他数据操作一样，在数据迁移期间拒绝 */
function registerServiceStatusIpc(retry) {
    retryService = retry;
    electron_1.ipcMain.handle('runtime:getServiceUnavailable', () => current);
    (0, data_operation_gate_1.handleDataIpc)('runtime:retryService', () => retry());
}
/**
 * 诊断页「重启服务」：故障提示中改走界面「重试」的路径——直接重启绕过档位切换，会留下一个盖在
 * 正常服务上的故障横幅，健康轮询也不会恢复。仍没起来时抛错，由诊断页如实提示。
 */
async function restartOrRetryService(restart) {
    if (current === null || !retryService) {
        await restart();
        return;
    }
    await retryService();
    if (current !== null)
        throw new Error(STILL_UNAVAILABLE_MESSAGE);
}
