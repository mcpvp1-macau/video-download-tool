"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PLUGIN_ACCESS_ERROR_PREFIX = void 0;
exports.isPluginPlatform = isPluginPlatform;
function isPluginPlatform(platform) {
    return platform === 'douyin' || platform === 'tiktok' || platform === 'youtube';
}
exports.PLUGIN_ACCESS_ERROR_PREFIX = 'PLUGIN_ACCESS_REQUIRED:';
