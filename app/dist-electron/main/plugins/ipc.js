"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerPluginIpc = registerPluginIpc;
const electron_1 = require("electron");
const data_operation_gate_1 = require("../data-operation-gate");
const types_1 = require("../../shared/types");
const versions_1 = require("../consent/versions");
const recorder_1 = require("../consent/recorder");
const artifacts_1 = require("./artifacts");
const registry_1 = require("./registry");
const storage_1 = require("./storage");
const types_2 = require("./types");
let mutationTail = Promise.resolve();
function serializeMutation(operation) {
    const result = mutationTail.then(operation, operation);
    mutationTail = result.then(() => undefined, () => undefined);
    return result;
}
function currentLegalIdentity() {
    return (0, storage_1.legalMajorIdentity)(versions_1.CURRENT_VERSIONS);
}
function broadcast(snapshot) {
    for (const window of electron_1.BrowserWindow.getAllWindows()) {
        if (!window.isDestroyed())
            window.webContents.send('plugins:changed', snapshot);
    }
}
function broadcastProgress(phase) {
    for (const window of electron_1.BrowserWindow.getAllWindows()) {
        if (!window.isDestroyed())
            window.webContents.send('plugins:progress', phase);
    }
}
async function recordAcquisitionConsent(manifest) {
    const result = await (0, recorder_1.recordFeatureGate)({
        feature: 'plugin_acquisition',
        target: `yt-dlp:${manifest.releaseTag}:${manifest.artifactSha256}`,
        action: 'accepted',
    });
    if (!result.ok)
        throw new Error(result.error ?? 'consent record failed');
}
async function ensurePlatformConsent(platform) {
    const snapshot = await refreshed();
    if (snapshot.pluginStatus !== 'ready' || !snapshot.manifest) {
        throw new Error('plugin materials are not ready');
    }
    if (snapshot.panels[platform].acceptedLegalMajorIdentity === currentLegalIdentity())
        return;
    const result = await (0, recorder_1.recordFeatureGate)({
        feature: 'platform_panel',
        target: `${platform}:${snapshot.manifest.manifestIdentity}`,
        action: 'accepted',
    });
    if (!result.ok)
        throw new Error(result.error ?? 'consent record failed');
}
async function refreshed() {
    await (0, artifacts_1.recoverPluginArtifacts)();
    return (0, storage_1.readPluginSnapshot)(currentLegalIdentity());
}
async function selectImportArchive(event) {
    const parent = electron_1.BrowserWindow.fromWebContents(event.sender) ?? undefined;
    const result = await electron_1.dialog.showOpenDialog(parent, {
        title: '选择 yt-dlp ZIP 包',
        properties: ['openFile'],
        filters: [{ name: 'ZIP 文件', extensions: ['zip', 'whl'] }],
    });
    if (result.canceled || result.filePaths.length === 0)
        return null;
    return result.filePaths[0];
}
async function confirmRemoval(event) {
    const parent = electron_1.BrowserWindow.fromWebContents(event.sender) ?? undefined;
    const result = await electron_1.dialog.showMessageBox(parent, {
        type: 'warning',
        buttons: ['取消', '删除插件'],
        defaultId: 0,
        cancelId: 0,
        title: '删除 yt-dlp 插件',
        message: '删除后所有平台面板将关闭，需要重新下载或导入插件才能打开。',
    });
    return result.response === 1;
}
async function mutate(action) {
    await action();
    const snapshot = await refreshed();
    broadcast(snapshot);
    return snapshot;
}
function registerPluginIpc() {
    (0, data_operation_gate_1.handleDataIpc)('plugins:getSnapshot', () => serializeMutation(refreshed));
    (0, data_operation_gate_1.handleDataIpc)('plugins:assertPlatformAccess', (_event, platform) => {
        if (!types_2.PLATFORMS.includes(platform)) {
            throw new Error('invalid platform');
        }
        return serializeMutation(async () => {
            const snapshot = await refreshed();
            const target = platform;
            if (snapshot.pluginStatus !== 'ready' ||
                snapshot.panels[target].status !== 'open') {
                broadcast(snapshot);
                throw new Error(`${types_1.PLUGIN_ACCESS_ERROR_PREFIX}${target}`);
            }
            return snapshot;
        });
    });
    (0, data_operation_gate_1.handleDataIpc)('plugins:acquire', () => serializeMutation(async () => {
        const snapshot = await (0, artifacts_1.acquireYtDlpMaterials)({
            onProgress: broadcastProgress,
            beforeInstall: recordAcquisitionConsent,
        });
        broadcast(snapshot);
        return snapshot;
    }));
    (0, data_operation_gate_1.handleDataIpc)('plugins:import', async (event) => {
        const archive = await selectImportArchive(event);
        if (!archive) {
            const snapshot = await serializeMutation(refreshed);
            return { canceled: true, snapshot };
        }
        const snapshot = await serializeMutation(async () => {
            const next = await (0, artifacts_1.importYtDlpMaterials)(archive, {
                onProgress: broadcastProgress,
                beforeInstall: recordAcquisitionConsent,
            });
            broadcast(next);
            return next;
        });
        return { canceled: false, snapshot };
    });
    electron_1.ipcMain.handle('plugins:openDownload', () => electron_1.shell.openExternal(registry_1.YT_DLP_REGISTRY.wheelUrl));
    (0, data_operation_gate_1.handleDataIpc)('plugins:setPanelOpen', (_event, platform, open) => {
        if (!types_2.PLATFORMS.includes(platform)) {
            throw new Error('invalid platform');
        }
        if (typeof open !== 'boolean')
            throw new Error('invalid open state');
        return serializeMutation(() => mutate(async () => {
            const target = platform;
            if (open)
                await ensurePlatformConsent(target);
            await (0, storage_1.setPanelOpen)(target, open, currentLegalIdentity());
        }));
    });
    (0, data_operation_gate_1.handleDataIpc)('plugins:enable', () => serializeMutation(() => mutate(() => (0, storage_1.enablePlugin)(currentLegalIdentity()))));
    (0, data_operation_gate_1.handleDataIpc)('plugins:disable', () => serializeMutation(() => mutate(storage_1.disablePlugin)));
    (0, data_operation_gate_1.handleDataIpc)('plugins:removeArtifacts', async (event) => {
        if (!(await confirmRemoval(event)))
            return serializeMutation(refreshed);
        return serializeMutation(() => mutate(storage_1.removePluginArtifacts));
    });
    (0, data_operation_gate_1.handleDataIpc)('plugins:openDirectory', async () => {
        const error = await electron_1.shell.openPath((0, storage_1.pluginRoot)());
        return error ? { ok: false, error } : { ok: true };
    });
}
