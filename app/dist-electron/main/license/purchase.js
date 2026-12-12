"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openPurchaseInBrowser = openPurchaseInBrowser;
exports.openEnglishPurchaseInBrowser = openEnglishPurchaseInBrowser;
const electron_1 = require("electron");
const browser_popup_1 = require("../browser-popup");
const purchase_diagnostics_1 = require("./purchase-diagnostics");
// Douzy 官网购买页，写死在 Main：不随许可证 API 的 dev 覆盖变化，Renderer 也改不了。
// 更早版本使用的 KeyHub 网页入口仍指向旧官网。
const PURCHASE_URL = 'https://godouzy.com/buy';
let pendingPurchase = null;
async function openPurchaseRequest(owner) {
    // 应用内浏览器弹窗打开；窗口已关等建不出弹窗时退回系统浏览器
    if (owner && (0, browser_popup_1.openBrowserPopup)(owner, PURCHASE_URL))
        return { ok: true };
    try {
        await electron_1.shell.openExternal(PURCHASE_URL);
        return { ok: true };
    }
    catch (error) {
        (0, purchase_diagnostics_1.recordPurchaseFailure)('open_failed', error);
        return { ok: false, code: 'open_failed', purchaseUrl: PURCHASE_URL };
    }
}
/** 同一时间只开一个购买页：连点、中英文入口同时触发都只开一次 */
function openOnce(request) {
    if (pendingPurchase)
        return pendingPurchase;
    pendingPurchase = request().finally(() => { pendingPurchase = null; });
    return pendingPurchase;
}
function openPurchaseInBrowser(owner, _scene, _appVersion) {
    return openOnce(() => openPurchaseRequest(owner));
}
// 英文界面的购买页：同一个官网地址加 lang=en。服务端开了海外收款时那里用美元付款，
// 付完在页面上拿激活码。在系统浏览器打开：银行卡验证、钱包和已保存的卡在用户自己的浏览器里最稳。
const ENGLISH_PURCHASE_URL = `${PURCHASE_URL}?lang=en`;
async function openEnglishPurchaseRequest() {
    try {
        await electron_1.shell.openExternal(ENGLISH_PURCHASE_URL);
        return { ok: true };
    }
    catch (error) {
        (0, purchase_diagnostics_1.recordPurchaseFailure)('open_failed', error);
        return { ok: false, code: 'open_failed', purchaseUrl: ENGLISH_PURCHASE_URL };
    }
}
function openEnglishPurchaseInBrowser() {
    return openOnce(openEnglishPurchaseRequest);
}
