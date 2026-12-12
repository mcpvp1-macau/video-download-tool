"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.openForceUpdateWindow = openForceUpdateWindow;
const e2e_background_1 = require("./e2e-background");
const electron_1 = require("electron");
const node_path_1 = __importDefault(require("node:path"));
const releases_1 = require("../shared/releases");
const window_chrome_1 = require("./window-chrome");
const window_theme_1 = require("./window-theme");
const build_info_1 = require("./build-info");
const auto_update_1 = require("./auto-update");
const defaults_1 = require("./update/defaults");
// 只认构建常量：发布包改名后 app.isPackaged 为 false，也不能去加载 localhost 页面（SPEC H3）
const isDev = (0, build_info_1.isDevBuild)();
let win = null;
async function openForceUpdateWindow(manifest) {
    registerIpc(manifest);
    const chrome = window_theme_1.WINDOW_THEME_CHROME[await (0, window_theme_1.readLaunchWindowTheme)()];
    win = new electron_1.BrowserWindow({
        width: 480,
        height: 360,
        resizable: false,
        minimizable: false,
        maximizable: false,
        fullscreenable: false,
        title: 'Update Required',
        backgroundColor: chrome.background,
        ...(0, window_chrome_1.forceUpdateWindowChrome)(),
        ...(0, e2e_background_1.backgroundWindowOptions)(),
        webPreferences: {
            preload: node_path_1.default.join(__dirname, '..', 'preload', 'force-update.js'),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true,
        },
    });
    if (isDev) {
        await win.loadURL('http://127.0.0.1:5173/src/renderer/force-update/force-update.html');
    }
    else {
        await win.loadFile(node_path_1.default.join(__dirname, '..', '..', 'dist', 'src', 'renderer', 'force-update', 'force-update.html'));
    }
    // 强制模式不走 initAutoUpdate，控制器在这里首次创建；启动流程与主窗口相同（Ruling R35），
    // 不做 6 小时定时检查。窗口加载前就广播的状态由 force-update:get-status 补读（Ruling R34）
    (0, auto_update_1.startUpdateFlow)((0, defaults_1.getUpdateController)());
}
function registerIpc(manifest) {
    electron_1.ipcMain.handle('force-update:get-manifest', () => ({
        ...manifest,
        currentVersion: electron_1.app.getVersion(),
    }));
    electron_1.ipcMain.handle('force-update:open-in-browser', async () => {
        await openDownloadPage(manifest);
    });
    electron_1.ipcMain.handle('force-update:quit', () => {
        electron_1.app.quit();
    });
    // 应用内更新（spec §8）：强制窗口不加载主应用，直接驱动同一个更新控制器；
    // 下载只在用户点「立即更新」后发起，控制器自己校验当前阶段
    electron_1.ipcMain.handle('force-update:start-update', () => (0, defaults_1.getUpdateController)().download());
    electron_1.ipcMain.handle('force-update:install', () => (0, defaults_1.getUpdateController)().install());
    electron_1.ipcMain.handle('force-update:get-status', () => (0, defaults_1.getUpdateController)().status());
}
async function openDownloadPage(manifest) {
    const url = manifest.downloadUrl ?? releases_1.RELEASES_LATEST_URL;
    await electron_1.shell.openExternal(url);
}
