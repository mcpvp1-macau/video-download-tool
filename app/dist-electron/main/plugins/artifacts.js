"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.recoverPluginArtifacts = recoverPluginArtifacts;
exports.acquireYtDlpMaterials = acquireYtDlpMaterials;
exports.importYtDlpMaterials = importYtDlpMaterials;
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const versions_1 = require("../consent/versions");
const registry_1 = require("./registry");
const access_state_1 = require("./access-state");
const staging_1 = require("./staging");
const material_download_1 = require("./material-download");
const storage_1 = require("./storage");
const archive_verification_1 = require("./archive-verification");
const transaction_1 = require("./transaction");
const ARCHIVE_NAME = 'yt-dlp-source.zip';
// 浏览器从 PyPI 镜像下到的是 .whl（本身就是 ZIP），从 GitHub 下到的是 .zip
const IMPORT_EXTENSIONS = ['.zip', '.whl'];
async function swapStaging(staging, manifest, onCommitStage) {
    const root = (0, storage_1.pluginRoot)();
    const legalIdentity = (0, storage_1.legalMajorIdentity)(versions_1.CURRENT_VERSIONS);
    const access = await (0, access_state_1.readAccess)();
    const panels = access.enabled ? access.panels : (0, access_state_1.closedPanels)(access.panels);
    await (0, transaction_1.commitDirectorySwap)({
        root,
        staging,
        onStage: onCommitStage,
        commit: () => (0, storage_1.commitPluginAccess)(manifest, legalIdentity, panels),
    });
}
async function recoverPluginArtifacts() {
    await (0, transaction_1.recoverDirectorySwap)((0, storage_1.pluginRoot)(), storage_1.hasValidInstalledPlugin);
}
async function installStaging(staging, acquisition, options) {
    const { onProgress, beforeInstall, onCommitStage, downloadDigest } = options;
    onProgress?.('verifying');
    const artifactSha256 = downloadDigest ?? await (0, archive_verification_1.verifyArchiveFile)(node_path_1.default.join(staging, ARCHIVE_NAME));
    onProgress?.('manifest');
    const manifest = (0, storage_1.buildManifest)({
        releaseTag: registry_1.YT_DLP_REGISTRY.releaseTag,
        acquisition,
        artifactSha256,
    });
    await (0, storage_1.writePluginManifest)(staging, manifest);
    await beforeInstall?.(manifest);
    await swapStaging(staging, manifest, onCommitStage);
    return (0, storage_1.readPluginSnapshot)((0, storage_1.legalMajorIdentity)(versions_1.CURRENT_VERSIONS));
}
async function acquireYtDlpMaterials(options = {}) {
    await recoverPluginArtifacts();
    const fetchFn = options.fetchFn ?? (0, material_download_1.defaultFetch)();
    const staging = await (0, staging_1.createPluginStaging)((0, storage_1.pluginRoot)());
    try {
        options.onProgress?.('connecting');
        const { body, digest } = await (0, material_download_1.downloadVerifiedArchive)(fetchFn, options);
        // 收完、校验完才写盘：写盘失败（如磁盘已满）是本机的问题，不换来源，也不会被误报成超时
        options.onProgress?.('saving');
        await promises_1.default.writeFile(node_path_1.default.join(staging, ARCHIVE_NAME), body);
        return await installStaging(staging, 'download', { ...options, downloadDigest: digest });
    }
    finally {
        await (0, staging_1.removeStagingBestEffort)(staging, options.cleanupStaging);
    }
}
async function importYtDlpMaterials(sourceArchive, options = {}) {
    if (!node_path_1.default.isAbsolute(sourceArchive))
        throw new Error('import path must be absolute');
    if (!IMPORT_EXTENSIONS.includes(node_path_1.default.extname(sourceArchive).toLowerCase())) {
        throw new Error('plugin archive must be a .zip or .whl file');
    }
    const sourceStat = await promises_1.default.stat(sourceArchive).catch(() => null);
    if (!sourceStat?.isFile())
        throw new Error('plugin archive is missing');
    if (sourceStat.size === 0)
        throw new Error('plugin archive is empty');
    if (sourceStat.size > registry_1.YT_DLP_REGISTRY.maxArchiveBytes) {
        throw new Error('plugin archive is too large');
    }
    await recoverPluginArtifacts();
    const staging = await (0, staging_1.createPluginStaging)((0, storage_1.pluginRoot)());
    try {
        options.onProgress?.('saving');
        await promises_1.default.copyFile(sourceArchive, node_path_1.default.join(staging, ARCHIVE_NAME));
        return await installStaging(staging, 'manual_import', options);
    }
    finally {
        await (0, staging_1.removeStagingBestEffort)(staging, options.cleanupStaging);
    }
}
