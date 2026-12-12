"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPluginStaging = createPluginStaging;
exports.removeStagingBestEffort = removeStagingBestEffort;
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
async function createPluginStaging(root) {
    const parent = node_path_1.default.dirname(root);
    await promises_1.default.mkdir(parent, { recursive: true });
    return promises_1.default.mkdtemp(node_path_1.default.join(parent, '.yt-dlp-staging-'));
}
async function removeStagingBestEffort(staging, cleanup) {
    try {
        if (cleanup)
            await cleanup(staging);
        else
            await promises_1.default.rm(staging, { recursive: true, force: true });
    }
    catch {
        // Recovery removes crash or lock leftovers on the next startup.
    }
}
