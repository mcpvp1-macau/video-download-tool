"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProUnavailable = getProUnavailable;
exports.setProUnavailable = setProUnavailable;
exports.registerProRuntimeStatusIpc = registerProRuntimeStatusIpc;
const electron_1 = require("electron");
// K9：授权有效但 Pro sidecar 没在跑时的降级状态。主进程是唯一真源，渲染层启动时
// 经 `runtime:getProUnavailable` 取一次，之后只听 `runtime:proUnavailable` 广播。
let current = null;
function getProUnavailable() {
    return current;
}
function setProUnavailable(next) {
    // 每次 Pro 正常启动都会清一次；本来就没有降级时不必打扰渲染层
    if (current === null && next === null)
        return;
    current = next;
    for (const w of electron_1.BrowserWindow.getAllWindows()) {
        if (!w.isDestroyed())
            w.webContents.send('runtime:proUnavailable', next);
    }
}
function registerProRuntimeStatusIpc() {
    electron_1.ipcMain.handle('runtime:getProUnavailable', () => current);
}
