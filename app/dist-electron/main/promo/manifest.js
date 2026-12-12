"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromoManifestError = exports.MAX_IMAGE_BYTES = exports.MAX_SLIDES = void 0;
exports.verifyPromoSignature = verifyPromoSignature;
exports.parsePromoManifest = parsePromoManifest;
const ed25519_1 = require("@noble/curves/ed25519");
const promo_1 = require("../../shared/promo");
// 推广清单与营销站 scripts/promo-lib.mjs 是同一份契约，改字段要两边一起改。
// 字数、宽度等编辑规则由签名脚本把关；这里只做安全与结构校验，单条不合格只丢这一条。
const DOMAIN = 'douzy-promo-v1';
const KEY_ID = 'promo-2026-11';
const SIGNATURE_BYTES = 64;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_LIFETIME_MS = 180 * DAY_MS;
exports.MAX_SLIDES = 5;
exports.MAX_IMAGE_BYTES = 300 * 1024;
const MAX_TITLE_CHARS = 64;
const MAX_DESCRIPTION_CHARS = 128;
const MAX_URL_CHARS = 2048;
const DEFAULT_FOCUS = '50% 50%';
const IMAGE_PATH_PATTERN = /^img\/[A-Za-z0-9][A-Za-z0-9._-]{0,127}\.(?:jpe?g|png|webp)$/;
const SHA256_HEX = /^[0-9a-f]{64}$/;
const FOCUS_PATTERN = /^(?:100|[1-9]?\d)% (?:100|[1-9]?\d)%$/;
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;
const LANGS = new Set(['zh-CN', 'en-US']);
const AUDIENCES = new Set(['all', 'free']);
class PromoManifestError extends Error {
}
exports.PromoManifestError = PromoManifestError;
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
/** 签名覆盖「域字符串 + 清单原始字节」；先验签再解析，解析器不碰未验证的数据。 */
function verifyPromoSignature(manifestBytes, signatureText, publicKey) {
    const signature = parseSignature(signatureText);
    const prefix = new TextEncoder().encode(`${DOMAIN}\n`);
    const payload = new Uint8Array(prefix.length + manifestBytes.length);
    payload.set(prefix);
    payload.set(manifestBytes, prefix.length);
    let valid = false;
    try {
        valid = ed25519_1.ed25519.verify(signature, payload, publicKey);
    }
    catch {
        valid = false;
    }
    if (!valid)
        throw new PromoManifestError('promo manifest signature invalid');
}
function parseSignature(text) {
    let doc;
    try {
        doc = JSON.parse(text);
    }
    catch {
        throw new PromoManifestError('promo signature malformed');
    }
    if (!isRecord(doc) || doc.v !== 1 || doc.keyId !== KEY_ID || typeof doc.signature !== 'string') {
        throw new PromoManifestError('promo signature has an unknown version or key id');
    }
    const bytes = Buffer.from(doc.signature, 'base64');
    if (bytes.length !== SIGNATURE_BYTES || bytes.toString('base64') !== doc.signature) {
        throw new PromoManifestError('promo signature malformed');
    }
    return new Uint8Array(bytes);
}
function parsePromoManifest(bytes) {
    let doc;
    try {
        doc = JSON.parse(Buffer.from(bytes).toString('utf8'));
    }
    catch {
        throw new PromoManifestError('promo manifest is not JSON');
    }
    if (!isRecord(doc) || doc.schema !== 1)
        throw new PromoManifestError('promo manifest schema unsupported');
    const issuedAt = parseTime(doc.issuedAt);
    const expiresAt = parseTime(doc.expiresAt);
    if (issuedAt === null || expiresAt === null || expiresAt <= issuedAt || expiresAt - issuedAt > MAX_LIFETIME_MS) {
        throw new PromoManifestError('promo manifest validity window invalid');
    }
    if (!Array.isArray(doc.slides))
        throw new PromoManifestError('promo manifest slides missing');
    return { issuedAt, expiresAt, slides: collectSlides(doc.slides) };
}
function parseTime(value) {
    if (typeof value !== 'string')
        return null;
    const time = Date.parse(value);
    return Number.isFinite(time) ? time : null;
}
function collectSlides(raw) {
    const seen = new Set();
    const slides = [];
    for (const item of raw) {
        if (slides.length >= exports.MAX_SLIDES)
            break;
        const slide = parseSlide(item);
        if (!slide || seen.has(slide.id))
            continue;
        seen.add(slide.id);
        slides.push(slide);
    }
    return slides;
}
function parseSlide(value) {
    if (!isRecord(value))
        return null;
    const meta = parseMeta(value);
    const copy = parseCopy(value);
    const art = parseArt(value);
    return meta && copy && art ? { ...meta, ...copy, ...art } : null;
}
// hideForLifetime 可省略（= false）；不认识它的旧版本照 audience 显示
function parseMeta(value) {
    const { id, lang, audience, sponsored, hideForLifetime = false } = value;
    if (typeof id !== 'string' || !promo_1.PROMO_ID_PATTERN.test(id))
        return null;
    if (typeof lang !== 'string' || !LANGS.has(lang))
        return null;
    if (typeof audience !== 'string' || !AUDIENCES.has(audience))
        return null;
    if (typeof sponsored !== 'boolean' || typeof hideForLifetime !== 'boolean')
        return null;
    // 第三方广告只投免费用户：签名脚本也这么要求，这里再兜一次
    const effective = sponsored ? 'free' : audience;
    return { id, lang: lang, audience: effective, sponsored, hideForLifetime };
}
function parseCopy(value) {
    const title = parseText(value.title, MAX_TITLE_CHARS);
    const description = parseText(value.description, MAX_DESCRIPTION_CHARS);
    const url = parseTargetUrl(value.url);
    return title && description && url ? { title, description, url } : null;
}
function parseText(value, maxChars) {
    if (typeof value !== 'string')
        return null;
    const text = value.trim();
    if (!text || CONTROL_CHARS.test(text) || [...text].length > maxChars)
        return null;
    return text;
}
/** 跳转目标只允许 https，且不带账号密码。 */
function parseTargetUrl(value) {
    if (typeof value !== 'string' || value.length > MAX_URL_CHARS)
        return null;
    try {
        const url = new URL(value);
        if (url.protocol !== 'https:' || url.username || url.password)
            return null;
        return url.toString();
    }
    catch {
        return null;
    }
}
function parseArt(value) {
    const image = parseImage(value.image);
    const imageDark = value.imageDark === undefined ? null : parseImage(value.imageDark);
    if (!image || (value.imageDark !== undefined && !imageDark))
        return null;
    const focus = value.focus === undefined ? DEFAULT_FOCUS : value.focus;
    if (typeof focus !== 'string' || !FOCUS_PATTERN.test(focus))
        return null;
    return { image, imageDark, focus };
}
function parseImage(value) {
    if (!isRecord(value))
        return null;
    const { path, sha256, bytes } = value;
    if (typeof path !== 'string' || !IMAGE_PATH_PATTERN.test(path))
        return null;
    if (typeof sha256 !== 'string' || !SHA256_HEX.test(sha256))
        return null;
    if (typeof bytes !== 'number' || !Number.isInteger(bytes) || bytes < 1 || bytes > exports.MAX_IMAGE_BYTES)
        return null;
    return { path, sha256, bytes };
}
