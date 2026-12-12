"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.guardNavigation = guardNavigation;
const frame_1 = require("./frame");
const policy_1 = require("./policy");
/**
 * 网页导航统一留在当前浏览区，新窗口链接也转到同一视图；所有框架拒绝非网页协议。
 */
function guardNavigation(page, deps) {
    const openInPlace = (url) => {
        if ((0, policy_1.classifyNavigation)(url, deps.origins) !== 'allow') {
            deps.log(`blocked ${(0, frame_1.schemeOf)(url)} link`);
            return;
        }
        deps.navigate(url);
    };
    const onFrame = (details) => {
        if (details.isMainFrame || (0, policy_1.isFrameAllowed)(details.url, deps.origins))
            return;
        details.preventDefault();
        deps.log(`blocked a ${(0, frame_1.schemeOf)(details.url)} frame`);
    };
    // will-navigate 只报主框架；will-redirect 主、子框架都报
    const onNavigation = (details) => {
        if (!details.isMainFrame)
            return onFrame(details);
        const verdict = (0, policy_1.classifyNavigation)(details.url, deps.origins);
        if (verdict === 'allow')
            return;
        details.preventDefault();
        deps.log(`blocked ${(0, frame_1.schemeOf)(details.url)} link`);
        deps.onRefused(verdict);
    };
    page.on('will-navigate', onNavigation);
    page.on('will-redirect', onNavigation);
    // 主框架另由 will-navigate 处理，避免同一次导航重复处理。
    page.on('will-frame-navigate', onFrame);
    page.setWindowOpenHandler(({ url }) => {
        openInPlace(url);
        return { action: 'deny' };
    });
}
