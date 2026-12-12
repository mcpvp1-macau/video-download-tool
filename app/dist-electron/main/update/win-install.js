"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.downloadWindowsUpdate = downloadWindowsUpdate;
exports.installWindowsUpdate = installWindowsUpdate;
const node_crypto_1 = require("node:crypto");
const node_fs_1 = require("node:fs");
const promises_1 = __importDefault(require("node:fs/promises"));
/* eslint-enable @typescript-eslint/no-explicit-any */
async function sha256File(file) {
    const hash = (0, node_crypto_1.createHash)('sha256');
    for await (const chunk of (0, node_fs_1.createReadStream)(file))
        hash.update(chunk);
    return hash.digest('hex');
}
// latest.yml 里的 url 可能是裸文件名，也可能是带查询串的完整地址：只比最后一段路径
function feedFileName(url) {
    const pathPart = url.split(/[?#]/, 1)[0];
    try {
        return decodeURIComponent(pathPart.slice(pathPart.lastIndexOf('/') + 1));
    }
    catch {
        return null;
    }
}
// R24：latest.yml 指向的安装包必须就是签名清单里的那个，否则（如发版途中两者不同步）不下载
function feedMatchesManifest(result, file) {
    const check = result;
    const files = check?.updateInfo?.files ?? [];
    if (!check?.isUpdateAvailable || !Array.isArray(files))
        return false;
    return files.some((entry) => typeof entry?.url === 'string' && feedFileName(entry.url) === file.name);
}
async function downloadWindowsUpdate(updater, file, onProgress, hashFile = sha256File) {
    updater.autoDownload = false;
    updater.autoInstallOnAppQuit = false;
    let downloaded = '';
    const progress = (info) => onProgress(Math.round(info.percent ?? 0));
    const done = (info) => { downloaded = info.downloadedFile ?? ''; };
    updater.on('download-progress', progress);
    updater.on('update-downloaded', done);
    try {
        // 不一致时直接报错：白下约 100 MB 再因哈希不符删掉一个正常的新版安装包，还会被当成篡改
        if (!feedMatchesManifest(await updater.checkForUpdates(), file)) {
            throw new Error('update feed does not match the signed manifest');
        }
        await updater.downloadUpdate();
    }
    finally {
        updater.off('download-progress', progress);
        updater.off('update-downloaded', done);
    }
    if (!downloaded)
        throw new Error('update installer was not downloaded');
    if ((await hashFile(downloaded)) !== file.sha256) {
        // 不删的话 electron-updater 下次重试会直接复用缓存里的坏安装包（spec §7：不符则删除并报错）。
        // 删除失败不能盖掉哈希不符这个真正的原因，坏文件反正不会被安装。
        await promises_1.default.rm(downloaded, { force: true }).catch(() => undefined);
        throw new Error('update installer sha256 mismatch');
    }
    return downloaded;
}
function installWindowsUpdate(updater) {
    updater.quitAndInstall(true, true);
}
