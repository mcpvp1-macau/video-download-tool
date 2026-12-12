"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.xAccessFile = xAccessFile;
exports.xLegalMajorIdentity = xLegalMajorIdentity;
exports.readXPanelSnapshot = readXPanelSnapshot;
exports.setXPanelOpen = setXPanelOpen;
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const xRuntime_1 = require("../../shared/xRuntime");
const durable_json_1 = require("../plugins/durable-json");
const CLOSED = { schemaVersion: 1, status: 'closed' };
function xAccessFile() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), 'platforms', 'x', 'gallery-dl-access.json');
}
function major(version) {
    const value = version.split('.')[0];
    return /^\d+$/.test(value) ? value : '0';
}
function xLegalMajorIdentity(versions) {
    return [
        `eula:${major(versions.eula)}`,
        `privacy:${major(versions.privacy)}`,
        `disclaimer:${major(versions.disclaimer)}`,
    ].join('|');
}
function parseAccess(value) {
    if (!value || typeof value !== 'object')
        return { ...CLOSED };
    const record = value;
    if (record.schemaVersion !== 1 ||
        !['closed', 'open', 'reconfirm_required'].includes(record.status ?? ''))
        return { ...CLOSED };
    return record;
}
async function readAccess() {
    try {
        return parseAccess(JSON.parse(await promises_1.default.readFile(xAccessFile(), 'utf8')));
    }
    catch {
        return { ...CLOSED };
    }
}
function reconcile(access, legalIdentity) {
    if (access.status !== 'open')
        return access;
    const matches = access.acceptedLegalMajorIdentity === legalIdentity &&
        access.dependencyIdentity === xRuntime_1.GALLERY_DL_RUNTIME.dependencyIdentity;
    return matches ? access : { ...access, status: 'reconfirm_required' };
}
async function readXPanelSnapshot(legalIdentity) {
    const access = await readAccess();
    const reconciled = reconcile(access, legalIdentity);
    if (reconciled.status !== access.status)
        await (0, durable_json_1.writeJsonAtomic)(xAccessFile(), reconciled);
    const { schemaVersion: _schemaVersion, ...panel } = reconciled;
    return { loadState: 'ready', panel, runtime: xRuntime_1.GALLERY_DL_RUNTIME };
}
async function setXPanelOpen(open, legalIdentity) {
    const next = open
        ? {
            schemaVersion: 1,
            status: 'open',
            openedAt: new Date().toISOString(),
            acceptedLegalMajorIdentity: legalIdentity,
            dependencyIdentity: xRuntime_1.GALLERY_DL_RUNTIME.dependencyIdentity,
        }
        : { ...CLOSED };
    await (0, durable_json_1.writeJsonAtomic)(xAccessFile(), next);
}
