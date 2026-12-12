"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateYouTubeCookiesFile = validateYouTubeCookiesFile;
exports.managedYouTubeCookiesPath = managedYouTubeCookiesPath;
exports.recoverYouTubeCookiesImport = recoverYouTubeCookiesImport;
exports.beginYouTubeCookiesImport = beginYouTubeCookiesImport;
exports.commitYouTubeCookiesImport = commitYouTubeCookiesImport;
exports.rollbackYouTubeCookiesImport = rollbackYouTubeCookiesImport;
exports.installYouTubeCookiesFile = installYouTubeCookiesFile;
exports.removeManagedYouTubeCookiesFile = removeManagedYouTubeCookiesFile;
exports.registerYouTubeCookiesIpc = registerYouTubeCookiesIpc;
const electron_1 = require("electron");
const youtube_chrome_1 = require("./youtube-chrome");
const data_operation_gate_1 = require("./data-operation-gate");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const node_util_1 = require("node:util");
const youtubeCookies_1 = require("../shared/youtubeCookies");
const youtube_cookies_storage_1 = require("./youtube-cookies-storage");
const HEADERS = new Set([
    '# Netscape HTTP Cookie File',
    '# HTTP Cookie File',
]);
const HTTP_ONLY_PREFIX = '#HttpOnly_';
const SOURCE_READ_ERROR = '无法读取 cookies.txt，请确认文件仍存在且可访问。';
function decode(data) {
    try {
        return new node_util_1.TextDecoder('utf-8', { fatal: true }).decode(data).replace(/^\uFEFF/, '');
    }
    catch {
        throw new Error('cookies.txt 不是 Netscape 格式，请在扩展中选择 Netscape 后重新导出。');
    }
}
function cookieRows(lines) {
    const rows = [];
    for (const rawLine of lines.slice(1)) {
        const line = rawLine.trimEnd();
        if (!line || (line.startsWith('#') && !line.startsWith(HTTP_ONLY_PREFIX))) {
            continue;
        }
        const columns = line.split('\t');
        if (columns.length !== 7) {
            throw new Error('cookies.txt 包含格式不完整的 Cookie 记录，请重新导出。');
        }
        rows.push(columns);
    }
    return rows;
}
function isYouTubeDomain(value) {
    const domain = value
        .replace(/^#HttpOnly_/i, '')
        .replace(/^\./, '')
        .toLowerCase();
    return domain === 'youtube.com' || domain.endsWith('.youtube.com');
}
function validateYouTubeCookiesFile(name, data) {
    if (node_path_1.default.extname(name).toLowerCase() !== '.txt') {
        throw new Error('请选择 .txt 格式的 cookies.txt 文件。');
    }
    if (data.length === 0)
        throw new Error('cookies.txt 为空，请重新导出。');
    if (data.length > youtubeCookies_1.YOUTUBE_COOKIE_IMPORT.maxBytes) {
        throw new Error('cookies.txt 超过 5 MiB 限制。');
    }
    const lines = decode(data).split(/\r?\n/);
    if (!HEADERS.has(lines[0]?.trim())) {
        throw new Error('cookies.txt 不是 Netscape 格式，请在扩展中选择 Netscape 后重新导出。');
    }
    const rows = cookieRows(lines);
    if (rows.length === 0)
        throw new Error('cookies.txt 没有有效的 Cookie 记录。');
    if (!rows.some((columns) => isYouTubeDomain(columns[0]))) {
        throw new Error('cookies.txt 不包含 YouTube Cookie，请在 YouTube 页面重新导出。');
    }
}
function managedYouTubeCookiesPath() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), youtubeCookies_1.YOUTUBE_COOKIE_IMPORT.managedDirectory, youtubeCookies_1.YOUTUBE_COOKIE_IMPORT.managedFile);
}
async function readSource(source) {
    try {
        const stat = await promises_1.default.stat(source);
        if (!stat.isFile())
            throw new Error('请选择有效的 cookies.txt 文件。');
        if (stat.size === 0)
            throw new Error('cookies.txt 为空，请重新导出。');
        if (stat.size > youtubeCookies_1.YOUTUBE_COOKIE_IMPORT.maxBytes) {
            throw new Error('cookies.txt 超过 5 MiB 限制。');
        }
        const data = await promises_1.default.readFile(source);
        validateYouTubeCookiesFile(node_path_1.default.basename(source), data);
        return data;
    }
    catch (error) {
        if (error instanceof Error && error.message.startsWith('cookies.txt'))
            throw error;
        if (error instanceof Error && error.message.startsWith('请选择'))
            throw error;
        throw new Error(SOURCE_READ_ERROR);
    }
}
async function recoverYouTubeCookiesImport() {
    await (0, youtube_cookies_storage_1.recoverManagedReplacement)(managedYouTubeCookiesPath());
}
async function beginYouTubeCookiesImport(source) {
    const data = await readSource(source);
    const target = managedYouTubeCookiesPath();
    const transactionId = await (0, youtube_cookies_storage_1.beginManagedReplacement)(target, data);
    return { managedPath: target, transactionId };
}
async function commitYouTubeCookiesImport(transactionId) {
    await (0, youtube_cookies_storage_1.commitManagedReplacement)(transactionId);
}
async function rollbackYouTubeCookiesImport(transactionId) {
    await (0, youtube_cookies_storage_1.rollbackManagedReplacement)(transactionId);
}
async function installYouTubeCookiesFile(source) {
    const result = await beginYouTubeCookiesImport(source);
    await commitYouTubeCookiesImport(result.transactionId);
    return result.managedPath;
}
async function removeManagedYouTubeCookiesFile() {
    await (0, youtube_cookies_storage_1.removeManagedFile)(managedYouTubeCookiesPath());
}
async function selectAndInstall(event) {
    const parent = electron_1.BrowserWindow.fromWebContents(event.sender) ?? undefined;
    const options = {
        title: '选择 cookies.txt',
        properties: ['openFile'],
        filters: [{ name: 'cookies.txt', extensions: ['txt'] }],
    };
    const result = parent
        ? await electron_1.dialog.showOpenDialog(parent, options)
        : await electron_1.dialog.showOpenDialog(options);
    if (result.canceled || result.filePaths.length === 0)
        return { canceled: true };
    return {
        canceled: false,
        ...await beginYouTubeCookiesImport(result.filePaths[0]),
    };
}
function registerYouTubeCookiesIpc() {
    (0, data_operation_gate_1.handleDataIpc)('youtube-cookies:openLogin', () => (0, youtube_chrome_1.openYouTubeChrome)(electron_1.app.getPath('appData')));
    (0, data_operation_gate_1.handleDataIpc)('youtube-cookies:openExtension', () => electron_1.shell.openExternal(youtubeCookies_1.YOUTUBE_COOKIE_IMPORT.extensionUrl));
    (0, data_operation_gate_1.handleDataIpc)('youtube-cookies:openRobots', () => electron_1.shell.openExternal(youtubeCookies_1.YOUTUBE_COOKIE_IMPORT.robotsUrl));
    (0, data_operation_gate_1.handleDataIpc)('youtube-cookies:import', selectAndInstall);
    (0, data_operation_gate_1.handleDataIpc)('youtube-cookies:commitImport', (_event, transactionId) => commitYouTubeCookiesImport(transactionId));
    (0, data_operation_gate_1.handleDataIpc)('youtube-cookies:rollbackImport', (_event, transactionId) => rollbackYouTubeCookiesImport(transactionId));
    (0, data_operation_gate_1.handleDataIpc)('youtube-cookies:removeManaged', removeManagedYouTubeCookiesFile);
}
