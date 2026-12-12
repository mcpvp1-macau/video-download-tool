"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSources = updateSources;
exports.windowsFeeds = windowsFeeds;
const releases_1 = require("../../shared/releases");
const update_manifest_1 = require("../update-manifest");
const download_1 = require("./download");
function updateSources(feedBase, mirror) {
    if (feedBase) {
        return { signatureUrls: [`${feedBase}/${update_manifest_1.UPDATE_SIGNATURE_NAME}`], assetUrls: (_version, name) => [`${feedBase}/${name}`] };
    }
    const github = {
        signatureUrls: [(0, download_1.latestAssetUrl)(update_manifest_1.UPDATE_SIGNATURE_NAME)],
        assetUrls: (version, name) => [(0, download_1.versionAssetUrl)(version, name)],
    };
    if (!mirror)
        return github;
    return {
        signatureUrls: [(0, releases_1.mirrorLatestUrl)(update_manifest_1.UPDATE_SIGNATURE_NAME), ...github.signatureUrls],
        assetUrls: (version, name) => [(0, releases_1.mirrorVersionUrl)(version, name), ...github.assetUrls(version, name)],
    };
}
const [OWNER, REPO] = releases_1.RELEASE_REPOSITORY.split('/');
/** 与打包写进 app-update.yml 的 GitHub 源一致（GitHubProvider 只读 owner / repo / host / channel） */
const GITHUB_FEED = { provider: 'github', owner: OWNER, repo: REPO };
// Windows 安装包由 electron-updater 下载。镜像用 generic 源指向这个版本的目录：latest.yml 与安装包上传后不再改动，
// 签名清单定下的版本就是 latest.yml 写的版本（R24 校验照旧）。本地测试 feed 不管 Windows（见 updateFeedOverride 注释）
function windowsFeeds(mirror, version) {
    return mirror ? [{ provider: 'generic', url: (0, releases_1.mirrorVersionDir)(version) }, GITHUB_FEED] : [GITHUB_FEED];
}
