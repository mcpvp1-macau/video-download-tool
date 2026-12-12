"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFirstPartyOrigins = buildFirstPartyOrigins;
exports.firstPartyOrigins = firstPartyOrigins;
exports.classifyNavigation = classifyNavigation;
exports.isBrowserPopupUrl = isBrowserPopupUrl;
exports.canHandOff = canHandOff;
exports.isFrameAllowed = isFrameAllowed;
const keys_1 = require("../license/keys");
const source_1 = require("../promo/source");
function buildFirstPartyOrigins({ commerceBaseUrl, promoManifestUrl }) {
    const origins = new Set([new URL(source_1.PROMO_MANIFEST_URL).origin, new URL(commerceBaseUrl).origin]);
    if (promoManifestUrl)
        origins.add(new URL(promoManifestUrl).origin);
    return origins;
}
/** 正式包只有营销站和发证后台两个固定域名；dev 构建另加指向本机的发证后台、推广清单地址 */
function firstPartyOrigins() {
    return buildFirstPartyOrigins({
        commerceBaseUrl: (0, keys_1.getCommerceApiBaseUrl)(),
        promoManifestUrl: (0, source_1.resolvePromoSource)()?.manifestUrl ?? null,
    });
}
function parseWebUrl(value) {
    try {
        const url = new URL(value);
        if (url.username || url.password)
            return null;
        return url.protocol === 'https:' || url.protocol === 'http:' ? url : null;
    }
    catch {
        return null;
    }
}
/**
 * allow：留在应用内；block：直接拦下（自定义协议、file: 等）。
 * 本机 http 地址只会经 dev 构建的覆盖进入 origins，正式包里 http 一律拦下。
 */
function classifyNavigation(target, origins) {
    const url = parseWebUrl(target);
    if (!url)
        return 'block';
    return url.protocol === 'https:' || origins.has(url.origin) ? 'allow' : 'block';
}
function isBrowserPopupUrl(target) {
    return classifyNavigation(target, firstPartyOrigins()) === 'allow';
}
/** 交给系统浏览器的只能是 https 网页：dev 构建里自家的本机 http 地址也不外放 */
function canHandOff(target) {
    return parseWebUrl(target)?.protocol === 'https:';
}
// 页面自己生成的内容（空白页、srcdoc、data / blob）没有别家来源，子框架里照常放行
const INLINE_FRAME_SCHEMES = new Set(['about:', 'data:', 'blob:']);
/** 网页可嵌入其他 HTTPS 页面；子框架仍不能拉起应用或读取本地文件。 */
function isFrameAllowed(target, origins) {
    try {
        if (INLINE_FRAME_SCHEMES.has(new URL(target).protocol))
            return true;
    }
    catch {
        return false;
    }
    return classifyNavigation(target, origins) === 'allow';
}
