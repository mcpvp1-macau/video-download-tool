"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openApplicationLink = openApplicationLink;
exports.registerApplicationLinks = registerApplicationLinks;
const electron_1 = require("electron");
const browser_popup_1 = require("./browser-popup");
const policy_1 = require("./browser-popup/policy");
const sidecarLogStore_1 = require("./stores/sidecarLogStore");
/** 普通网页入口共用的默认规则；无主工作区的启动恢复流程才退回系统浏览器。 */
async function openApplicationLink(owner, value) {
    if (typeof value !== 'string')
        throw new Error('invalid url');
    if (!(0, policy_1.canHandOff)(value))
        throw new Error('only https URLs without credentials are allowed');
    const url = new URL(value).toString();
    if (owner && (0, browser_popup_1.openBrowserPopup)(owner, url))
        return;
    await electron_1.shell.openExternal(url);
}
/** 同时覆盖原生链接和 window.open，远程页面不能替换带 preload 的应用页面。 */
function registerApplicationLinks(owner) {
    const open = (url) => {
        void openApplicationLink(owner, url).catch(() => {
            // 不记录网址，避免订单凭证和其他查询参数进入日志。
            sidecarLogStore_1.sidecarLogStore.recordMain('application link could not be opened');
        });
    };
    owner.webContents.on('will-navigate', (event, url) => {
        event.preventDefault();
        // 分包加载失败时，原生刷新当前文档以清除模块缓存。导航目标仍由主进程掌控。
        if (url === owner.webContents.getURL()) {
            owner.webContents.reload();
            return;
        }
        open(url);
    });
    owner.webContents.setWindowOpenHandler(({ url }) => {
        open(url);
        return { action: 'deny' };
    });
}
