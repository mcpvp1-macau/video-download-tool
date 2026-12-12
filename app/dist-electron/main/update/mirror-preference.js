"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readMirrorEnabled = readMirrorEnabled;
exports.writeMirrorEnabled = writeMirrorEnabled;
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
// 「设置 › 通用 › 更新 › 优先使用 Douzy 下载服务器」开关，存在 <userData>/download-mirror.json。
// 默认打开；文件缺失或损坏都按打开处理。每次用到时现读，改了开关下一次检查 / 下载就生效。
const FILE_NAME = 'download-mirror.json';
function preferenceFile() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), FILE_NAME);
}
async function readMirrorEnabled() {
    try {
        const parsed = JSON.parse(await promises_1.default.readFile(preferenceFile(), 'utf8'));
        const enabled = parsed?.enabled;
        return typeof enabled === 'boolean' ? enabled : true;
    }
    catch {
        return true;
    }
}
async function writeMirrorEnabled(enabled) {
    const file = preferenceFile();
    const temp = `${file}.tmp`;
    await promises_1.default.mkdir(node_path_1.default.dirname(file), { recursive: true });
    await promises_1.default.writeFile(temp, JSON.stringify({ enabled }), 'utf8');
    await promises_1.default.rename(temp, file);
}
