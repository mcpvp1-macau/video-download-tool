"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const bridge = {
    getManifest: () => electron_1.ipcRenderer.invoke('force-update:get-manifest'),
    openInBrowser: () => electron_1.ipcRenderer.invoke('force-update:open-in-browser'),
    quit: () => electron_1.ipcRenderer.invoke('force-update:quit'),
    // 应用内更新（spec §8）：与主窗口共用同一个更新控制器，状态同样经 update:status 广播
    startUpdate: () => electron_1.ipcRenderer.invoke('force-update:start-update'),
    installUpdate: () => electron_1.ipcRenderer.invoke('force-update:install'),
    getUpdateStatus: () => electron_1.ipcRenderer.invoke('force-update:get-status'),
    onUpdateStatus: (callback) => {
        const listener = (_event, status) => callback(status);
        electron_1.ipcRenderer.on('update:status', listener);
        return () => electron_1.ipcRenderer.removeListener('update:status', listener);
    },
};
electron_1.contextBridge.exposeInMainWorld('forceUpdate', bridge);
