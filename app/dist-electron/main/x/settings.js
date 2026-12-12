"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.xSettingsFile = xSettingsFile;
exports.readXSettings = readXSettings;
exports.updateXSettings = updateXSettings;
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const durable_json_1 = require("../plugins/durable-json");
const cookies_1 = require("./cookies");
const HANDLE = /^[A-Za-z0-9_]{1,15}$/;
const BROWSER = /^(brave|chrome|chromium|edge|firefox|safari|vivaldi)\/x\.com(?:\+[a-z0-9_-]+)?(?::([^:/\\\r\n]+))?(?:::(all|none|[^:/\\\r\n]+))?$/;
const DEFAULTS = {
    schemaVersion: 1,
    handle: '',
    auth: null,
    mediaFilter: 'all',
    increment: true,
};
function xSettingsFile() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), 'platforms', 'x', 'settings.json');
}
function samePath(left, right) {
    const values = [left, right].map((value) => node_path_1.default.resolve(value));
    return process.platform === 'win32'
        ? values[0].toLowerCase() === values[1].toLowerCase()
        : values[0] === values[1];
}
function normalizeHandle(value) {
    if (typeof value !== 'string')
        throw new Error('invalid X handle');
    const handle = value.trim().replace(/^@/, '');
    if (handle && !HANDLE.test(handle))
        throw new Error('invalid X handle');
    return handle;
}
function normalizeAuth(value) {
    if (value === null)
        return null;
    if (!value || typeof value !== 'object')
        throw new Error('invalid X auth source');
    const auth = value;
    if (auth.kind === 'browser' && typeof auth.value === 'string') {
        const match = BROWSER.exec(auth.value);
        if (!match || match[2] === '.' || match[2] === '..') {
            throw new Error('invalid X browser profile');
        }
        return { kind: 'browser', value: auth.value };
    }
    if (auth.kind === 'file' &&
        typeof auth.value === 'string' &&
        samePath(auth.value, (0, cookies_1.managedXCookiesPath)()))
        return { kind: 'file', value: (0, cookies_1.managedXCookiesPath)() };
    if (auth.kind === 'file')
        throw new Error('only the managed X cookies file is allowed');
    throw new Error('invalid X auth source');
}
function normalize(value) {
    if (!value || typeof value !== 'object')
        throw new Error('invalid X settings');
    const settings = value;
    if (settings.schemaVersion !== 1 || typeof settings.increment !== 'boolean') {
        throw new Error('invalid X settings');
    }
    if (!['all', 'images', 'videos'].includes(settings.mediaFilter ?? '')) {
        throw new Error('invalid X media filter');
    }
    return {
        schemaVersion: 1,
        handle: normalizeHandle(settings.handle),
        auth: normalizeAuth(settings.auth),
        mediaFilter: settings.mediaFilter,
        increment: settings.increment,
    };
}
async function readXSettings() {
    try {
        return normalize(JSON.parse(await promises_1.default.readFile(xSettingsFile(), 'utf8')));
    }
    catch {
        return { ...DEFAULTS };
    }
}
async function updateXSettings(patch) {
    const current = await readXSettings();
    const next = normalize({ ...current, ...patch, schemaVersion: 1 });
    await (0, durable_json_1.writeJsonAtomic)(xSettingsFile(), next);
    return next;
}
