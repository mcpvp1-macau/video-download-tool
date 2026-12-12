"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDouyinPageBridge = createDouyinPageBridge;
/**
 * 抖音页面签名通道 —— 生产环境装配(真实 Electron)。
 *
 * 纯逻辑与窗口生命周期管理见 ./douyin-page-bridge;本文件只负责把
 * DouyinPageBridge 接到真实的 BrowserWindow / 登录分区 / 日志。
 */
const electron_1 = require("electron");
const login_window_1 = require("./login-window");
const sidecarLogStore_1 = require("./stores/sidecarLogStore");
const douyin_page_bridge_1 = require("./douyin-page-bridge");
const ALLOWED_NAVIGATION_ORIGIN = 'https://www.douyin.com';
function isAllowedNavigationTarget(url) {
    try {
        return new URL(url).origin === ALLOWED_NAVIGATION_ORIGIN;
    }
    catch {
        return false;
    }
}
function createDouyinPageBridge() {
    return new douyin_page_bridge_1.DouyinPageBridge({
        createWindow: () => {
            (0, login_window_1.ensureLoginSessionUserAgent)();
            const win = new electron_1.BrowserWindow({
                width: 1280,
                height: 800,
                show: false,
                webPreferences: {
                    partition: login_window_1.LOGIN_PARTITION,
                    nodeIntegration: false,
                    contextIsolation: true,
                    backgroundThrottling: false,
                },
            });
            win.webContents.setUserAgent((0, login_window_1.chromeUserAgent)());
            win.webContents.setAudioMuted(true);
            // The hidden window only ever needs to run the SDK-hooked fetch on
            // douyin.com; deny window.open entirely and block any navigation
            // (redirect, link, script) that would take it off-origin.
            win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
            win.webContents.on('will-navigate', (event, url) => {
                if (!isAllowedNavigationTarget(url))
                    event.preventDefault();
            });
            return win;
        },
        isLoggedIn: async () => (0, login_window_1.hasRequiredCookies)(await (0, login_window_1.readLoginCookies)()),
        log: (message) => sidecarLogStore_1.sidecarLogStore.recordMain(message),
    });
}
