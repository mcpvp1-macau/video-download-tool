"use strict";
// 应用内浏览区：主进程用 BrowserView 显示网页，渲染层画右侧工具栏并保留原应用页面。
// 并把网页区域的位置报给主进程。渲染层拿不到网址，只拿显示用的标题和域名。
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLOSED_BROWSER_POPUP = void 0;
exports.CLOSED_BROWSER_POPUP = { open: false };
