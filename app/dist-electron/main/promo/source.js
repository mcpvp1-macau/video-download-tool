"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROMO_SIGNATURE_SUFFIX = exports.PROMO_MANIFEST_URL = void 0;
exports.decodePublicKey = decodePublicKey;
exports.isAllowedPromoUrl = isAllowedPromoUrl;
exports.resolvePromoSource = resolvePromoSource;
const build_info_1 = require("../build-info");
// 推广清单托管在营销站（douzy-landing 仓库 public/promo/，推送即部署）。
// 信任来自签名而不是托管方：营销站或其部署账号被改，应用也只认这把公钥签过的内容。
exports.PROMO_MANIFEST_URL = 'https://douzy.navs.dpdns.org/promo/promo.json';
exports.PROMO_SIGNATURE_SUFFIX = '.sig';
// 与营销站 scripts/promo-public-key.txt 是同一把公钥；私钥只在签名人本机。
const PROMO_PUBLIC_KEY_BASE64 = '//z/yVljSV5GT4Ufd4+F+JhuARzqn1a5Wx9G4dngV0A=';
const PUBLIC_KEY_BYTES = 32;
const LOOPBACK_HOST = '127.0.0.1';
function decodePublicKey(text) {
    const bytes = Buffer.from(text, 'base64');
    if (bytes.length !== PUBLIC_KEY_BYTES || bytes.toString('base64') !== text)
        return null;
    return new Uint8Array(bytes);
}
function isAllowedPromoUrl(value, allowLoopbackHttp) {
    try {
        const url = new URL(value);
        if (url.username || url.password)
            return false;
        if (url.protocol === 'https:')
            return true;
        return allowLoopbackHttp && url.protocol === 'http:' && url.hostname === LOOPBACK_HOST;
    }
    catch {
        return false;
    }
}
/**
 * 正式包（release / diagnostic）固定用营销站地址和内置公钥，环境变量一律不认。
 * dev 构建默认不拉取，E2E 不受线上内容影响；同时给了 DOUZY_PROMO_MANIFEST_URL 和
 * DOUZY_PROMO_PUBLIC_KEY 才启用，用于把应用指向本机的测试清单。
 */
function resolvePromoSource(env = process.env, devBuild = (0, build_info_1.isDevBuild)()) {
    if (!devBuild) {
        const publicKey = decodePublicKey(PROMO_PUBLIC_KEY_BASE64);
        return publicKey ? { manifestUrl: exports.PROMO_MANIFEST_URL, publicKey, allowLoopbackHttp: false } : null;
    }
    const manifestUrl = env.DOUZY_PROMO_MANIFEST_URL;
    const keyText = env.DOUZY_PROMO_PUBLIC_KEY;
    if (!manifestUrl || !keyText || !isAllowedPromoUrl(manifestUrl, true))
        return null;
    const publicKey = decodePublicKey(keyText);
    return publicKey ? { manifestUrl, publicKey, allowLoopbackHttp: true } : null;
}
