"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.closedPanels = closedPanels;
exports.readAccess = readAccess;
exports.writeAccess = writeAccess;
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const types_1 = require("./types");
const durable_json_1 = require("./durable-json");
// 2026.06.09 仅在协议主版本为 4 的发行版中可用。
const LEGACY_LEGAL_IDENTITY = 'eula:4|privacy:4|disclaimer:4';
const LEGACY_MANIFEST_IDENTITY = '6fb551d4636bd5bf57b7884abf416ecd70212e83d8a571a859c1dc5fdd9412f0';
function materialRoot() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), 'plugins', 'yt-dlp');
}
function accessFile() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), 'plugins', '.state', 'yt-dlp-access.json');
}
function legacyAccessFile() {
    return node_path_1.default.join(materialRoot(), 'access.json');
}
function closedPanels(panels) {
    return Object.fromEntries(types_1.PLATFORMS.map((platform) => [platform, { ...panels?.[platform], status: 'closed' }]));
}
function defaultAccess() {
    return { schemaVersion: 1, enabled: false, panels: closedPanels() };
}
async function readJson(file) {
    try {
        return JSON.parse(await promises_1.default.readFile(file, 'utf8'));
    }
    catch {
        return null;
    }
}
function isPanel(value) {
    if (!value || typeof value !== 'object')
        return false;
    const status = value.status;
    return ['closed', 'open', 'reconfirm_required'].includes(status);
}
function restoreLegacyAcceptance(access) {
    if (!access.installationId || access.pluginManifestIdentity !== LEGACY_MANIFEST_IDENTITY
        || access.acceptedLegalMajorIdentity !== LEGACY_LEGAL_IDENTITY)
        return access;
    for (const platform of types_1.PLATFORMS) {
        const panel = access.panels[platform];
        if (panel.status !== 'reconfirm_required' || panel.acceptedLegalMajorIdentity)
            continue;
        // 旧版会丢掉确认字段，但只有曾打开的面板会进入这个状态。
        access.panels[platform] = { ...panel, acceptedLegalMajorIdentity: LEGACY_LEGAL_IDENTITY };
    }
    return access;
}
function parseAccess(value) {
    if (!value || typeof value !== 'object')
        return defaultAccess();
    const access = value;
    if (access.schemaVersion !== 1 || typeof access.enabled !== 'boolean') {
        return defaultAccess();
    }
    if (!access.panels || !types_1.PLATFORMS.every((p) => isPanel(access.panels?.[p]))) {
        return defaultAccess();
    }
    return restoreLegacyAcceptance(access);
}
async function readAccess() {
    const current = await readJson(accessFile());
    if (current)
        return parseAccess(current);
    return parseAccess(await readJson(legacyAccessFile()));
}
async function writeAccess(access, beforeRename) {
    await (0, durable_json_1.writeJsonAtomic)(accessFile(), access, beforeRename ? { beforeRename } : undefined);
}
