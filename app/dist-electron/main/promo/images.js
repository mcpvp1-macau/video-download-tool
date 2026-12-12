"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectImageMime = detectImageMime;
exports.sha256Hex = sha256Hex;
exports.toVerifiedDataUrl = toVerifiedDataUrl;
const node_crypto_1 = require("node:crypto");
// 图片类型按文件头判断，不信服务器的 Content-Type；只接受 JPEG / PNG / WebP。
const JPEG_MAGIC = [0xff, 0xd8, 0xff];
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const RIFF_MAGIC = [0x52, 0x49, 0x46, 0x46];
const WEBP_MAGIC = [0x57, 0x45, 0x42, 0x50];
const WEBP_TAG_OFFSET = 8;
function startsWith(bytes, magic, offset = 0) {
    if (bytes.length < offset + magic.length)
        return false;
    return magic.every((value, index) => bytes[offset + index] === value);
}
function detectImageMime(bytes) {
    if (startsWith(bytes, JPEG_MAGIC))
        return 'image/jpeg';
    if (startsWith(bytes, PNG_MAGIC))
        return 'image/png';
    if (startsWith(bytes, RIFF_MAGIC) && startsWith(bytes, WEBP_MAGIC, WEBP_TAG_OFFSET))
        return 'image/webp';
    return null;
}
function sha256Hex(bytes) {
    return (0, node_crypto_1.createHash)('sha256').update(bytes).digest('hex');
}
/** 字节与清单声明的大小、哈希都一致且是受支持的图片时，返回 data: URL。 */
function toVerifiedDataUrl(bytes, expected) {
    if (bytes.length !== expected.bytes || sha256Hex(bytes) !== expected.sha256)
        return null;
    const mime = detectImageMime(bytes);
    return mime ? `data:${mime};base64,${Buffer.from(bytes).toString('base64')}` : null;
}
