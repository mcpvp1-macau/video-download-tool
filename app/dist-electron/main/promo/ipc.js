"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.openPromoSlide = openPromoSlide;
exports.registerPromoIpc = registerPromoIpc;
const electron_1 = require("electron");
const node_path_1 = __importDefault(require("node:path"));
const node_url_1 = require("node:url");
const promo_1 = require("../../shared/promo");
const browser_popup_1 = require("../browser-popup");
const build_info_1 = require("../build-info");
const index_1 = require("./index");
const events_1 = require("./events");
function depsFor(owner) {
    return {
        findUrl: index_1.findPromoUrl,
        openInApp: (url) => owner !== null && (0, browser_popup_1.openBrowserPopup)(owner, url),
        openExternal: (url) => electron_1.shell.openExternal(url),
    };
}
async function openPromoSlide(id, deps) {
    if (typeof id !== 'string' || !promo_1.PROMO_ID_PATTERN.test(id))
        return { ok: false, code: 'invalid_id' };
    const url = deps.findUrl(id);
    if (!url)
        return { ok: false, code: 'not_found' };
    try {
        if (!deps.openInApp(url))
            await deps.openExternal(url);
        return { ok: true };
    }
    catch {
        return { ok: false, code: 'open_failed' };
    }
}
function promoOwner(event) {
    const owner = electron_1.BrowserWindow.fromWebContents(event.sender);
    if (!owner || owner.isDestroyed() || owner.webContents !== event.sender)
        return null;
    if (event.senderFrame !== event.sender.mainFrame)
        return null;
    const expected = (0, node_url_1.pathToFileURL)(node_path_1.default.resolve(__dirname, '../../../dist/index.html')).href;
    const url = event.sender.getURL().split(/[?#]/)[0];
    return url === expected || ((0, build_info_1.isDevBuild)() && url === 'http://127.0.0.1:5173/') ? owner : null;
}
function findSlide(id) {
    if (typeof id !== 'string' || !promo_1.PROMO_ID_PATTERN.test(id))
        return null;
    return (0, index_1.getPromoSnapshot)().slides.find((slide) => slide.id === id) ?? null;
}
function registerPromoIpc() {
    const impressions = new WeakMap();
    electron_1.ipcMain.handle('promo:getSnapshot', () => (0, index_1.getPromoSnapshot)());
    electron_1.ipcMain.handle('promo:recordImpression', (event, id) => {
        if (!promoOwner(event))
            return false;
        const slide = findSlide(id);
        if (!slide)
            return false;
        const seen = impressions.get(event.sender) ?? new Set();
        if (seen.has(slide.id))
            return true;
        (0, events_1.recordPromoEvent)('promo_impression', slide);
        seen.add(slide.id);
        impressions.set(event.sender, seen);
        return true;
    });
    electron_1.ipcMain.handle('promo:open', async (event, id) => {
        const owner = promoOwner(event);
        if (!owner || typeof id !== 'string' || !promo_1.PROMO_ID_PATTERN.test(id))
            return { ok: false, code: 'invalid_id' };
        const slide = findSlide(id);
        if (!slide)
            return { ok: false, code: 'not_found' };
        (0, events_1.recordPromoEvent)('promo_click', slide);
        const result = await openPromoSlide(id, depsFor(owner));
        (0, events_1.recordPromoEvent)('promo_open_result', slide, result.ok ? 'opened' : result.code);
        return result;
    });
}
