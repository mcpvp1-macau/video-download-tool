"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BROWSER_POPUP_PARTITION = void 0;
exports.openBrowserPopup = openBrowserPopup;
exports.browserPopupFor = browserPopupFor;
const electron_1 = require("electron");
const build_info_1 = require("../build-info");
const sidecarLogStore_1 = require("../stores/sidecarLogStore");
const frame_1 = require("./frame");
const policy_1 = require("./policy");
const popup_1 = require("./popup");
// 内存分区：不落盘、应用退出即清空，和主窗口、抖音登录分区的 cookie 互不相通。
// 同一次运行里关掉再开弹窗，发证后台的订单 cookie 还在。
exports.BROWSER_POPUP_PARTITION = 'douzy-browser-popup';
// 复制激活码要写剪贴板；通知、摄像头、拉起外部应用的自定义协议（openExternal）等一律拒绝
const ALLOWED_PERMISSIONS = new Set(['clipboard-sanitized-write']);
const WEB_PAGE_BACKGROUND = '#ffffff';
// 全应用同时只有一个弹窗：另一个窗口打开时，原窗口上留着的页面（包括付到一半的订单）随之关掉
let popup = null;
let sessionReady = false;
function log(message) {
    sidecarLogStore_1.sidecarLogStore.recordMain(`browser popup: ${message}`);
}
function prepareSession() {
    if (sessionReady)
        return;
    sessionReady = true;
    const popupSession = electron_1.session.fromPartition(exports.BROWSER_POPUP_PARTITION);
    popupSession.setPermissionRequestHandler((_contents, permission, callback) => {
        callback(ALLOWED_PERMISSIONS.has(permission));
    });
    popupSession.setPermissionCheckHandler((_contents, permission) => ALLOWED_PERMISSIONS.has(permission));
    popupSession.on('will-download', (event, item, contents) => {
        if (!(0, policy_1.canHandOff)(item.getURL())) {
            event.preventDefault();
            log('blocked a non-web download');
            return;
        }
        // 保留 Electron 的原生保存对话框：用户选择位置后才保存，不设置静默下载路径，也不自动运行。
        item.setSaveDialogOptions({ title: '保存文件' });
        popup?.downloadStarted(contents);
    });
}
function createView(owner) {
    prepareSession();
    const view = new electron_1.BrowserView({
        webPreferences: {
            partition: exports.BROWSER_POPUP_PARTITION,
            sandbox: true,
            contextIsolation: true,
            nodeIntegration: false,
            webSecurity: true,
            safeDialogs: true,
            spellcheck: false,
            devTools: (0, build_info_1.isDevBuild)(),
        },
    });
    // 网页未指定背景色时仍使用浏览器白底，避免深色应用里出现默认黑字配黑底。
    view.setBackgroundColor(WEB_PAGE_BACKGROUND);
    const contents = view.webContents;
    return {
        contents,
        setBounds: (rect) => view.setBounds(rect),
        attach: () => {
            if (!owner.isDestroyed())
                owner.addBrowserView(view);
        },
        detach: () => {
            if (!owner.isDestroyed())
                owner.removeBrowserView(view);
        },
        destroy: () => {
            const close = () => {
                if (!contents.isDestroyed())
                    contents.close();
            };
            // 窗口正在销毁（它的 closed 事件里）时网页的视图还挂在窗口上：此刻同步关掉网页，macOS 在销毁
            // 收尾的鼠标命中测试里会读到已释放的网页而崩溃（退出走 app.exit 时可复现），推到这轮销毁之后再关。
            // 不用 nextTick：它仍在销毁的调用栈里执行
            if (owner.isDestroyed()) {
                setImmediate(close);
                return;
            }
            owner.removeBrowserView(view);
            close();
        },
    };
}
function hostOf(owner) {
    return {
        contents: owner.webContents,
        isDestroyed: () => owner.isDestroyed(),
        onClosed: (listener) => {
            owner.once('closed', listener);
            return () => owner.removeListener('closed', listener);
        },
    };
}
function createPopup(owner) {
    const instance = new popup_1.BrowserPopup(hostOf(owner), {
        createView: () => createView(owner),
        origins: (0, policy_1.firstPartyOrigins)(),
        openExternal: (url) => electron_1.shell.openExternal(url),
        log,
        onDisposed: () => {
            if (popup === instance)
                popup = null;
        },
    });
    return instance;
}
/**
 * 在 owner 窗口右侧的工作区打开网页。
 * 返回 false（非网页链接、窗口已关、建不出网页）时由调用方处理。
 */
function openBrowserPopup(owner, url) {
    if (owner.isDestroyed())
        return false;
    try {
        if (popup && !popup.isHost(owner.webContents))
            popup.dispose();
        popup ??= createPopup(owner);
        return popup.open(url);
    }
    catch (error) {
        log(`open failed: ${(0, frame_1.describeError)(error)}`);
        return false;
    }
}
/** 只认弹窗所在窗口自己的页面发来的请求（弹窗里的网页、别的窗口都不行） */
function browserPopupFor(sender) {
    return popup?.isHost(sender) ? popup : null;
}
