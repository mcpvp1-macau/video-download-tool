"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DOWNLOAD_MIRROR_URL = exports.DOWNLOAD_MIRROR_HOST = exports.RELEASES_LATEST_URL = exports.RELEASES_URL = exports.RELEASE_REPOSITORY = void 0;
exports.currentDownloadUrl = currentDownloadUrl;
exports.mirrorLatestUrl = mirrorLatestUrl;
exports.mirrorVersionDir = mirrorVersionDir;
exports.mirrorVersionUrl = mirrorVersionUrl;
/**
 * GitHub 最新发布页。更新提示与设置页的「前往下载」、「需要更新」判决和强制更新窗口共用；
 * 与 desktop/version-policy.json 的 downloadUrl 一致（ServerVerdictPanel.test 比对）。
 */
exports.RELEASE_REPOSITORY = '0X-42/douzy';
exports.RELEASES_URL = `https://github.com/${exports.RELEASE_REPOSITORY}/releases`;
exports.RELEASES_LATEST_URL = `${exports.RELEASES_URL}/latest`;
// 已安装的授权状态和强更策略可能还存着旧仓地址；历史 tag 与站外下载镜像继续按原地址打开。
function currentDownloadUrl(value) {
    if (!value)
        return exports.RELEASES_LATEST_URL;
    let url;
    try {
        url = new URL(value);
    }
    catch {
        return exports.RELEASES_LATEST_URL;
    }
    if (url.protocol !== 'https:' || url.username || url.password)
        return exports.RELEASES_LATEST_URL;
    if (url.origin !== 'https://github.com')
        return value;
    const legacy = '/jiji262/douyin-downloader/releases';
    const pathname = url.pathname.replace(/\/$/, '');
    if (pathname === legacy || pathname === legacy + '/latest')
        return exports.RELEASES_LATEST_URL;
    if (pathname.startsWith(legacy + '/latest/download/')) {
        return exports.RELEASES_LATEST_URL + pathname.slice((legacy + '/latest').length) + url.search + url.hash;
    }
    return value;
}
/**
 * Douzy 自己的下载服务器（Cloudflare R2，发版时由 desktop-release.yml 的 mirror-r2 从 GitHub Release 同步上传）：
 * v<版本>/ 下的文件上传后不再改动；latest/ 每次发版覆盖，只放三个安装包、更新清单的 .sig 和 version-policy.json。
 * 应用内更新与强更检查在「设置 › 通用 › 更新」的开关打开时先用它，失败再回到 GitHub。
 */
exports.DOWNLOAD_MIRROR_HOST = 'dl.godouzy.com';
exports.DOWNLOAD_MIRROR_URL = `https://${exports.DOWNLOAD_MIRROR_HOST}/desktop`;
function mirrorLatestUrl(name) {
    return `${exports.DOWNLOAD_MIRROR_URL}/latest/${encodeURIComponent(name)}`;
}
/** 版本目录，以 / 结尾：electron-updater 的 generic 源按它解析 latest.yml 里的相对文件名 */
function mirrorVersionDir(version) {
    return `${exports.DOWNLOAD_MIRROR_URL}/v${encodeURIComponent(version)}/`;
}
function mirrorVersionUrl(version, name) {
    return `${mirrorVersionDir(version)}${encodeURIComponent(name)}`;
}
