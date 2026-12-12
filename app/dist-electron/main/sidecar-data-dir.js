"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sidecarDataDir = sidecarDataDir;
const node_os_1 = __importDefault(require("node:os"));
const node_path_1 = __importDefault(require("node:path"));
function sidecarDataDir(platform = process.platform, env = process.env, home = node_os_1.default.homedir()) {
    if (platform === 'darwin') {
        return node_path_1.default.posix.join(home, 'Library', 'Application Support', 'DouyinDownloader');
    }
    if (platform === 'win32') {
        return node_path_1.default.win32.join(env.APPDATA || home, 'DouyinDownloader');
    }
    return node_path_1.default.posix.join(env.XDG_DATA_HOME || node_path_1.default.posix.join(home, '.local', 'share'), 'DouyinDownloader');
}
