"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerBrowserPopupIpc = registerBrowserPopupIpc;
const electron_1 = require("electron");
const browserPopup_1 = require("../../shared/browserPopup");
const index_1 = require("./index");
// 渲染层只能操作自己窗口上的弹窗：报网页区域、关闭、重新加载、改用系统浏览器。
// 打开弹窗不走这里：由购买入口、推广位在主进程按固定地址或验签过的清单打开。
function registerBrowserPopupIpc() {
    electron_1.ipcMain.handle('browserPopup:getState', (event) => (0, index_1.browserPopupFor)(event.sender)?.state() ?? browserPopup_1.CLOSED_BROWSER_POPUP);
    electron_1.ipcMain.on('browserPopup:setBounds', (event, rect) => (0, index_1.browserPopupFor)(event.sender)?.setBounds(rect));
    electron_1.ipcMain.handle('browserPopup:close', (event) => (0, index_1.browserPopupFor)(event.sender)?.close());
    electron_1.ipcMain.handle('browserPopup:back', (event) => (0, index_1.browserPopupFor)(event.sender)?.back());
    electron_1.ipcMain.handle('browserPopup:reload', (event) => (0, index_1.browserPopupFor)(event.sender)?.reload());
    electron_1.ipcMain.handle('browserPopup:openExternal', (event) => (0, index_1.browserPopupFor)(event.sender)?.openExternal());
}
