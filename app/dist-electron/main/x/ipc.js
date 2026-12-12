"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerXIpc = registerXIpc;
const electron_1 = require("electron");
const data_operation_gate_1 = require("../data-operation-gate");
const xRuntime_1 = require("../../shared/xRuntime");
const versions_1 = require("../consent/versions");
const recorder_1 = require("../consent/recorder");
const access_state_1 = require("./access-state");
const cookies_1 = require("./cookies");
const settings_1 = require("./settings");
const browsers_1 = require("./browsers");
let mutationTail = Promise.resolve();
function serialize(operation) {
    const result = mutationTail.then(operation, operation);
    mutationTail = result.then(() => undefined, () => undefined);
    return result;
}
function legalIdentity() {
    return (0, access_state_1.xLegalMajorIdentity)(versions_1.CURRENT_VERSIONS);
}
async function refreshed() {
    return (0, access_state_1.readXPanelSnapshot)(legalIdentity());
}
function broadcast(snapshot) {
    for (const window of electron_1.BrowserWindow.getAllWindows()) {
        if (!window.isDestroyed())
            window.webContents.send('x:changed', snapshot);
    }
}
async function selectCookies(event) {
    const parent = electron_1.BrowserWindow.fromWebContents(event.sender) ?? undefined;
    const options = {
        title: '选择 X cookies.txt',
        properties: ['openFile'],
        filters: [{ name: 'cookies.txt', extensions: ['txt'] }],
    };
    const selected = parent
        ? await electron_1.dialog.showOpenDialog(parent, options)
        : await electron_1.dialog.showOpenDialog(options);
    if (selected.canceled || selected.filePaths.length === 0)
        return { canceled: true };
    return { canceled: false, ...await (0, cookies_1.beginXCookiesImport)(selected.filePaths[0]) };
}
async function recordOpenConsent(snapshot) {
    const result = await (0, recorder_1.recordFeatureGate)({
        feature: 'platform_panel',
        target: `x:${snapshot.runtime.dependencyIdentity}`,
        action: 'accepted',
    });
    if (!result.ok)
        throw new Error(result.error ?? 'consent record failed');
}
function registerXIpc() {
    (0, data_operation_gate_1.handleDataIpc)('x:getSnapshot', () => serialize(refreshed));
    (0, data_operation_gate_1.handleDataIpc)('x:assertAccess', () => serialize(async () => {
        const snapshot = await refreshed();
        if (snapshot.panel.status !== 'open') {
            broadcast(snapshot);
            throw new Error(`${xRuntime_1.X_ACCESS_ERROR_PREFIX}x`);
        }
        return snapshot;
    }));
    (0, data_operation_gate_1.handleDataIpc)('x:setPanelOpen', (_event, open) => {
        if (typeof open !== 'boolean')
            throw new Error('invalid open state');
        return serialize(async () => {
            if (open)
                await recordOpenConsent(await refreshed());
            await (0, access_state_1.setXPanelOpen)(open, legalIdentity());
            const snapshot = await refreshed();
            broadcast(snapshot);
            return snapshot;
        });
    });
    (0, data_operation_gate_1.handleDataIpc)('x:getSettings', settings_1.readXSettings);
    (0, data_operation_gate_1.handleDataIpc)('x:listBrowserCandidates', () => (0, browsers_1.xBrowserCandidates)());
    (0, data_operation_gate_1.handleDataIpc)('x:updateSettings', (_event, patch) => {
        if (!patch || typeof patch !== 'object' || Array.isArray(patch)) {
            throw new Error('invalid X settings patch');
        }
        return (0, settings_1.updateXSettings)(patch);
    });
    (0, data_operation_gate_1.handleDataIpc)('x-cookies:import', selectCookies);
    (0, data_operation_gate_1.handleDataIpc)('x-cookies:commitImport', (_event, id) => (0, cookies_1.commitXCookiesImport)(id));
    (0, data_operation_gate_1.handleDataIpc)('x-cookies:rollbackImport', (_event, id) => (0, cookies_1.rollbackXCookiesImport)(id));
    (0, data_operation_gate_1.handleDataIpc)('x-cookies:removeManaged', cookies_1.removeManagedXCookiesFile);
}
