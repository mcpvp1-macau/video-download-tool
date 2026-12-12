"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.forceUpdateWindowChrome = forceUpdateWindowChrome;
function forceUpdateWindowChrome(platform = process.platform) {
    return platform === 'darwin'
        ? { closable: false, titleBarStyle: 'hiddenInset' }
        : { closable: false };
}
