"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.xBrowserCandidates = xBrowserCandidates;
const LABELS = {
    brave: 'Brave',
    chrome: 'Chrome',
    chromium: 'Chromium',
    edge: 'Edge',
    firefox: 'Firefox',
    safari: 'Safari',
    vivaldi: 'Vivaldi',
};
const ORDERS = {
    darwin: ['chrome', 'safari', 'edge', 'firefox', 'brave', 'chromium', 'vivaldi'],
    win32: ['chrome', 'edge', 'firefox', 'brave', 'chromium', 'vivaldi'],
    other: ['chrome', 'chromium', 'firefox', 'brave', 'edge', 'vivaldi'],
};
function xBrowserCandidates(platform = process.platform) {
    const key = platform === 'darwin' || platform === 'win32' ? platform : 'other';
    return ORDERS[key].map((browser) => ({
        browser,
        label: LABELS[browser],
        descriptor: `${browser}/x.com`,
    }));
}
