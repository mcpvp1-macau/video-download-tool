"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.youtubeChromeProfile = youtubeChromeProfile;
exports.chromeInstallations = chromeInstallations;
exports.openYouTubeChrome = openYouTubeChrome;
const node_child_process_1 = __importDefault(require("node:child_process"));
const node_fs_1 = require("node:fs");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_os_1 = __importDefault(require("node:os"));
const node_path_1 = __importDefault(require("node:path"));
const youtubeCookies_1 = require("../shared/youtubeCookies");
const user_data_dir_1 = require("./user-data-dir");
// Chrome 是独立进程。固定目录避免应用迁移数据时复制正在使用的浏览器配置。
function youtubeChromeProfile(appData) {
    return node_path_1.default.join((0, user_data_dir_1.dataControlDirectory)(appData, process.env.ELECTRON_USER_DATA_DIR_OVERRIDE), 'youtube-chrome', 'Default');
}
function chromeInstallations(platform, env) {
    if (platform === 'win32') {
        const roots = [env.ProgramW6432, env.ProgramFiles, env['ProgramFiles(x86)'], env.LOCALAPPDATA];
        return [...new Set(roots)].filter((root) => !!root && node_path_1.default.win32.isAbsolute(root))
            .map(root => node_path_1.default.win32.join(root, 'Google', 'Chrome', 'Application', 'chrome.exe'));
    }
    if (platform === 'darwin') {
        const binary = 'Google Chrome.app/Contents/MacOS/Google Chrome';
        return [node_path_1.default.join('/Applications', binary), node_path_1.default.join(node_os_1.default.homedir(), 'Applications', binary)];
    }
    return ['/opt/google/chrome/chrome', '/usr/bin/google-chrome-stable', '/usr/bin/google-chrome'];
}
async function openYouTubeChrome(appData) {
    const profile = youtubeChromeProfile(appData);
    for (const binary of chromeInstallations(process.platform, process.env)) {
        try {
            await promises_1.default.access(binary, node_fs_1.constants.X_OK);
        }
        catch {
            continue;
        }
        await promises_1.default.mkdir(node_path_1.default.dirname(profile), { recursive: true, mode: 0o700 });
        const args = [
            '--user-data-dir=' + node_path_1.default.dirname(profile), '--profile-directory=' + node_path_1.default.basename(profile),
            '--disable-background-mode', '--no-first-run', '--no-default-browser-check', '--new-window',
            youtubeCookies_1.YOUTUBE_LOGIN_URL,
        ];
        await new Promise((resolve, reject) => {
            const child = node_child_process_1.default.spawn(binary, args, { detached: true, stdio: 'ignore', shell: false });
            child.once('error', () => reject(new Error('无法启动 Chrome 专用登录窗口，请确认 Chrome 可以正常打开。')));
            child.once('spawn', () => { child.unref(); resolve(); });
        });
        return;
    }
    throw new Error('未找到 Google Chrome。请安装 Chrome 后重试，或在 YouTube 账号设置中选择其他登录来源。');
}
