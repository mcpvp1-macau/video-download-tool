"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.rollbackXCookiesImport = exports.commitXCookiesImport = void 0;
exports.validateXCookiesFile = validateXCookiesFile;
exports.managedXCookiesPath = managedXCookiesPath;
exports.recoverXCookiesImport = recoverXCookiesImport;
exports.beginXCookiesImport = beginXCookiesImport;
exports.removeManagedXCookiesFile = removeManagedXCookiesFile;
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const node_util_1 = require("node:util");
const xRuntime_1 = require("../../shared/xRuntime");
const youtube_cookies_storage_1 = require("../youtube-cookies-storage");
const HEADER = '# Netscape HTTP Cookie File';
const HTTP_ONLY = '#HttpOnly_';
function decode(data) {
    try {
        return new node_util_1.TextDecoder('utf-8', { fatal: true }).decode(data).replace(/^\uFEFF/, '');
    }
    catch {
        throw new Error('cookies.txt 不是 Netscape 格式，请重新导出。');
    }
}
function normalizedDomain(value) {
    return value.replace(/^#HttpOnly_/i, '').replace(/^\./, '').toLowerCase();
}
function validateXCookiesFile(name, data) {
    if (node_path_1.default.extname(name).toLowerCase() !== '.txt') {
        throw new Error('请选择 .txt 格式的 cookies.txt 文件。');
    }
    if (data.length === 0)
        throw new Error('cookies.txt 为空，请重新导出。');
    if (data.length > xRuntime_1.X_COOKIE_IMPORT.maxBytes) {
        throw new Error('cookies.txt 超过 1 MiB 限制。');
    }
    const lines = decode(data).split(/\r?\n/);
    if (lines[0]?.trim() !== HEADER)
        throw new Error('cookies.txt 不是 Netscape 格式，请重新导出。');
    let hasAuthToken = false;
    for (const raw of lines.slice(1)) {
        if (!raw || (raw.startsWith('#') && !raw.startsWith(HTTP_ONLY)))
            continue;
        const columns = raw.trimEnd().split('\t');
        if (columns.length !== 7)
            throw new Error('cookies.txt 包含格式不完整的 Cookie 记录。');
        const domain = normalizedDomain(columns[0]);
        if ((domain === 'x.com' || domain === 'twitter.com') && columns[5] === 'auth_token') {
            hasAuthToken = true;
        }
    }
    if (!hasAuthToken)
        throw new Error('cookies.txt 不包含 X 登录 Cookie，请在 X 页面重新导出。');
}
function managedXCookiesPath() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), xRuntime_1.X_COOKIE_IMPORT.managedDirectory, xRuntime_1.X_COOKIE_IMPORT.managedFile);
}
async function readSource(source) {
    try {
        const stat = await promises_1.default.stat(source);
        if (!stat.isFile())
            throw new Error('请选择有效的 cookies.txt 文件。');
        if (stat.size > xRuntime_1.X_COOKIE_IMPORT.maxBytes)
            throw new Error('cookies.txt 超过 1 MiB 限制。');
        const data = await promises_1.default.readFile(source);
        validateXCookiesFile(node_path_1.default.basename(source), data);
        return data;
    }
    catch (error) {
        if (error instanceof Error && /^(cookies\.txt|请选择)/.test(error.message))
            throw error;
        throw new Error('无法读取 cookies.txt，请确认文件仍存在且可访问。');
    }
}
async function recoverXCookiesImport() {
    await (0, youtube_cookies_storage_1.recoverManagedReplacement)(managedXCookiesPath());
}
async function beginXCookiesImport(source) {
    const target = managedXCookiesPath();
    const transactionId = await (0, youtube_cookies_storage_1.beginManagedReplacement)(target, await readSource(source));
    return { managedPath: target, transactionId };
}
exports.commitXCookiesImport = youtube_cookies_storage_1.commitManagedReplacement;
exports.rollbackXCookiesImport = youtube_cookies_storage_1.rollbackManagedReplacement;
async function removeManagedXCookiesFile() {
    await (0, youtube_cookies_storage_1.removeManagedFile)(managedXCookiesPath());
}
