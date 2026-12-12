"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.describeError = describeError;
exports.isCloseKey = isCloseKey;
exports.toRect = toRect;
exports.scaleRect = scaleRect;
exports.describeUrl = describeUrl;
exports.readableTitle = readableTitle;
exports.schemeOf = schemeOf;
// 弹窗用到的纯函数：渲染层报来的网页区域、快捷键、给界面显示的网址信息
// 渲染层报来的网页区域超出这个边长就当坏数据
const MAX_EDGE = 16_384;
const SCHEME = /^[a-z][a-z0-9+.-]*:/i;
const PRINTABLE_ASCII = /^[\x20-\x7e]$/;
function describeError(error) {
    return error instanceof Error ? error.message : String(error);
}
/**
 * Esc，或 Cmd/Ctrl+W：在弹窗里只关弹窗，不关应用窗口。
 * 输入法组字时的按键留给输入法（Esc 是取消组字）；网页自己用 Esc 的场合（收起下拉框等）也会关弹窗，自家页面可以接受。
 */
function isCloseKey(input) {
    if (input.type !== 'keyDown' || input.alt || input.isComposing)
        return false;
    if (input.key === 'Escape')
        return !input.control && !input.meta && !input.shift;
    return isKeyW(input) && (input.meta || input.control) && !input.shift;
}
// 俄文等非拉丁布局下 W 键打出别的字母，系统菜单仍把它当 Cmd+W：这时按物理键位认
function isKeyW(input) {
    const key = input.key.toLowerCase();
    return key === 'w' || (input.code === 'KeyW' && !PRINTABLE_ASCII.test(key));
}
function isEdge(value) {
    return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= MAX_EDGE;
}
function toRect(value) {
    if (typeof value !== 'object' || value === null)
        return null;
    const { x, y, width, height } = value;
    if (!isEdge(x) || !isEdge(y) || !isEdge(width) || !isEdge(height))
        return null;
    return width >= 1 && height >= 1 ? { x, y, width, height } : null;
}
/** CSS 像素换成窗口坐标：应用页面缩放（菜单的放大 / 缩小）后两者不再相等 */
function scaleRect(rect, zoom) {
    const round = (n) => Math.round(n * zoom);
    return { x: round(rect.x), y: round(rect.y), width: round(rect.width), height: round(rect.height) };
}
function describeUrl(url) {
    try {
        const parsed = new URL(url);
        return { host: parsed.host, secure: parsed.protocol === 'https:' };
    }
    catch {
        return { host: '', secure: false };
    }
}
/** 没有 <title> 时 Electron 拿网址充当标题：这种情况返回空串，界面改显示域名 */
function readableTitle(title, url) {
    return title && title !== url && !/^[a-z][a-z0-9+.-]*:\/\//i.test(title) ? title : '';
}
/** 日志只记协议，不记完整网址 */
function schemeOf(url) {
    return SCHEME.exec(url)?.[0] ?? 'invalid';
}
