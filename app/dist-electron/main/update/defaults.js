"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.winDeps = exports.windowsFeeds = exports.updateSources = void 0;
exports.updateFeedOverride = updateFeedOverride;
exports.downloadInto = downloadInto;
exports.stageAndDiscardZip = stageAndDiscardZip;
exports.macDeps = macDeps;
exports.getUpdateController = getUpdateController;
exports.updateControllerIfCreated = updateControllerIfCreated;
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const semver_1 = __importDefault(require("semver"));
const build_info_1 = require("../build-info");
const update_manifest_1 = require("../update-manifest");
const controller_1 = require("./controller");
const download_1 = require("./download");
const mac_install_1 = require("./mac-install");
const mirror_preference_1 = require("./mirror-preference");
const sources_1 = require("./sources");
const win_install_1 = require("./win-install");
// 控制器的默认依赖与懒创建单例。控制器本身不碰 electron，便于测试。
const METADATA_LIMIT = 64 * 1024;
const PERCENT = 100;
// 有多个来源时每个请求的上限：.sig 要等各来源都回来（或超时）才能比版本；后面还有备用来源的下载，这么久没数据就换
const METADATA_TIMEOUT_MS = 10_000;
const DOWNLOAD_IDLE_TIMEOUT_MS = 30_000;
let controller = null;
let winErrorListenerAttached = false;
// mac 安装包沿用最近一次检查用的来源：下载总在检查之后，开关在检查时现读
let checkedSources = null;
/**
 * Ruling R2：非 release 构建（dev / diagnostic）认 DOUZY_UPDATE_FEED_BASE，指向本地测试 feed；
 * release 一律忽略。按 BUILD_KIND 判定，不用 app.isPackaged。覆盖生效时清单与 mac 安装包从这里取，
 * Windows 安装包仍由 electron-updater 按 app-update.yml 的 GitHub 源下载（受 R24 一致性校验约束）；
 * 下载额外放行 http://127.0.0.1；清单仍须发布签名，mac 安装包仍须同一 designated requirement。
 */
function updateFeedOverride(kind, raw) {
    if (kind === 'release' || !raw)
        return null;
    return raw.replace(/\/+$/, '');
}
var sources_2 = require("./sources");
Object.defineProperty(exports, "updateSources", { enumerable: true, get: function () { return sources_2.updateSources; } });
Object.defineProperty(exports, "windowsFeeds", { enumerable: true, get: function () { return sources_2.windowsFeeds; } });
/** 开关每次现读：本地测试 feed 生效时不看开关 */
async function currentSources(feedBase) {
    return (0, sources_1.updateSources)(feedBase, feedBase === null && await (0, mirror_preference_1.readMirrorEnabled)());
}
// Ruling R42：.sig 先从 latest 别名（或测试 feed）取，清单再按 .sig 声明的版本从该 tag 的固定地址取，
// 两个文件必然来自同一次发布；各走一次 latest 别名时，发版途中可能一新一旧，验签失败被误报成「校验未通过」
async function loadManifest(sources, allowLoopbackHttp) {
    const multiple = sources.signatureUrls.length > 1;
    const opts = { maxBytes: METADATA_LIMIT, allowLoopbackHttp, ...(multiple ? { timeoutMs: METADATA_TIMEOUT_MS } : {}) };
    const { text: signature, index } = await newestSignature(sources.signatureUrls, opts);
    // 清单先从给出这份 .sig 的来源取：镜像连不上或没跟上时，不再先去它那里白等一次
    const urls = sourceFirst(sources.assetUrls(signatureVersion(signature), update_manifest_1.UPDATE_MANIFEST_NAME), index);
    return firstSuccess(urls, async (url) => (0, update_manifest_1.verifyUpdateManifest)(await (0, download_1.fetchSmall)(url, opts), signature));
}
/** 把第 index 个来源挪到最前，其余保持原顺序（signatureUrls 与 assetUrls 按来源对齐） */
function sourceFirst(list, index) {
    if (index <= 0 || index >= list.length)
        return list;
    return [list[index], ...list.filter((_, i) => i !== index)];
}
// 几个来源的 .sig 同时取，用版本最高的一份：镜像同步失败时会停在旧版本，不能因为它先回来就当成「已是最新」。
// 版本相同时用排在前面的来源。都取不到时报第一个来源的错误；取到了但都读不出版本，报校验失败（与只有 GitHub 时相同）
async function newestSignature(urls, opts) {
    const settled = await Promise.allSettled(urls.map(async (url) => new TextDecoder().decode(await (0, download_1.fetchSmall)(url, opts))));
    let best = null;
    let malformed = null;
    for (const [index, result] of settled.entries()) {
        if (result.status === 'rejected')
            continue;
        try {
            const version = signatureVersion(result.value);
            if (!best || semver_1.default.gt(version, best.version))
                best = { text: result.value, version, index };
        }
        catch (error) {
            malformed ??= error;
        }
    }
    if (best)
        return { text: best.text, index: best.index };
    if (malformed)
        throw malformed;
    throw settled[0].reason;
}
/** 按顺序试，第一个成功的为准；用户取消后不再换来源 */
async function firstSuccess(sources, attempt, signal) {
    let lastError = new Error('update download has no source');
    for (const [index, source] of sources.entries()) {
        try {
            return await attempt(source, index < sources.length - 1);
        }
        catch (error) {
            if (signal?.aborted)
                throw error;
            lastError = error;
        }
    }
    throw lastError;
}
/** 只读出 .sig 声明的版本，用来定位同一发布的清单；签名与版本一致性仍由 verifyUpdateManifest 校验 */
function signatureVersion(text) {
    let version;
    try {
        version = JSON.parse(text)?.version;
    }
    catch {
        /* 统一落到下面的错误 */
    }
    if (typeof version !== 'string' || !semver_1.default.valid(version))
        throw new update_manifest_1.UpdateManifestError('update signature malformed');
    return version;
}
// Ruling R15：没有 'error' 监听时 EventEmitter 会把 emit 的错误原样抛出（quitAndInstall 里同步抛出），挂一个只记日志的监听
async function winUpdater() {
    const { autoUpdater } = await Promise.resolve().then(() => __importStar(require('electron-updater')));
    const updater = autoUpdater;
    if (!winErrorListenerAttached) {
        winErrorListenerAttached = true;
        updater.on('error', (error) => console.warn('electron-updater error', error));
    }
    return updater;
}
// Ruling R13：每次下载前清空 <workDir>/<version>（也负责建目录，downloadVerified 不建父目录）。
// 按 urls 的顺序换来源，每换一次都从头下载
function downloadInto(feedBase) {
    return async ({ urls, dest, file, signal, onProgress }) => {
        const dir = node_path_1.default.dirname(dest);
        await firstSuccess(urls, async (url, hasFallback) => {
            await promises_1.default.rm(dir, { recursive: true, force: true });
            await promises_1.default.mkdir(dir, { recursive: true });
            await (0, download_1.downloadVerified)({
                url, dest, size: file.size, sha256: file.sha256, signal, allowLoopbackHttp: feedBase !== null,
                ...(hasFallback ? { idleTimeoutMs: DOWNLOAD_IDLE_TIMEOUT_MS } : {}),
                onProgress: (received, total) => onProgress(Math.floor((received / total) * PERCENT)),
            });
        }, signal);
    };
}
// 暂存成功与否都删掉下载的 zip 所在目录（Ruling R13）
async function stageAndDiscardZip(zipPath, appPath, version) {
    try {
        return await (0, mac_install_1.stageMacUpdate)({ zipPath, appPath, version });
    }
    finally {
        await promises_1.default.rm(node_path_1.default.dirname(zipPath), { recursive: true, force: true }).catch(() => undefined);
    }
}
function broadcast(status) {
    for (const window of electron_1.BrowserWindow.getAllWindows()) {
        if (!window.isDestroyed())
            window.webContents.send('update:status', status);
    }
}
// Ruling R38：下载中途退出时 app.exit 不走下载的 catch，<workDir>/<version>/*.part 会留下来。
// 启动时不会有进行中的下载，所以把版本子目录全删掉；普通文件（mac-swap.sh / mac-swap.log /
// mac-swap.last.log）保留，readSwapResult 读的就是它们。失败一律忽略，下次启动再试
async function removeDownloadDirs(workDir) {
    const entries = await promises_1.default.readdir(workDir, { withFileTypes: true }).catch(() => []);
    await Promise.all(entries.filter((entry) => entry.isDirectory()).map((entry) => promises_1.default.rm(node_path_1.default.join(workDir, entry.name), { recursive: true, force: true }).catch(() => undefined)));
}
function macDeps(workDir) {
    return {
        checkInstallable: mac_install_1.checkMacInstallable,
        stage: stageAndDiscardZip,
        launchSwap: (appPath, stagedPath) => (0, mac_install_1.launchMacSwap)({
            scriptSource: node_path_1.default.join(process.resourcesPath, 'update', 'mac-swap.sh'), workDir, pid: process.pid, appPath, stagedPath,
        }),
        readSwapResult: () => (0, mac_install_1.readSwapResult)(workDir),
        cleanupLeftovers: async (appPath) => {
            await (0, mac_install_1.cleanupMacLeftovers)(appPath).catch(() => undefined);
            await removeDownloadDirs(workDir);
        },
    };
}
// 每次下载前都 setFeedURL：开关可能在两次下载之间改过，updater 是单例
exports.winDeps = {
    download: async (file, onProgress, version) => {
        const updater = await winUpdater();
        return firstSuccess((0, sources_1.windowsFeeds)(await (0, mirror_preference_1.readMirrorEnabled)(), version), async (feed) => {
            updater.setFeedURL(feed);
            return (0, win_install_1.downloadWindowsUpdate)(updater, file, onProgress);
        });
    },
    install: () => {
        winUpdater().then(win_install_1.installWindowsUpdate).catch((error) => console.warn('update installer launch failed', error));
    },
};
function getUpdateController() {
    if (controller)
        return controller;
    const workDir = node_path_1.default.join(electron_1.app.getPath('userData'), 'updates');
    const feedBase = updateFeedOverride(build_info_1.BUILD_KIND, process.env.DOUZY_UPDATE_FEED_BASE);
    controller = (0, controller_1.createUpdateController)({
        platform: process.platform, arch: process.arch, currentVersion: electron_1.app.getVersion(),
        execPath: process.execPath, workDir, resourcesPath: process.resourcesPath, pid: process.pid,
        broadcast,
        quit: () => electron_1.app.quit(),
        loadManifest: async () => {
            const sources = await currentSources(feedBase);
            const manifest = await loadManifest(sources, feedBase !== null);
            checkedSources = sources;
            return manifest;
        },
        assetUrls: (version, name) => (checkedSources ?? (0, sources_1.updateSources)(feedBase, false)).assetUrls(version, name),
        download: downloadInto(feedBase),
        mac: macDeps(workDir),
        win: exports.winDeps,
    });
    return controller;
}
function updateControllerIfCreated() {
    return controller;
}
