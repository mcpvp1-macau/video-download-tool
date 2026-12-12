"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.rememberDataTarget = rememberDataTarget;
exports.installDataRequestGate = installDataRequestGate;
exports.registerDataLocationIpc = registerDataLocationIpc;
const electron_1 = require("electron");
const node_path_1 = __importDefault(require("node:path"));
const node_crypto_1 = require("node:crypto");
const batch_quit_guard_1 = require("./batch-quit-guard");
const auto_update_1 = require("./auto-update");
const sidecar_1 = require("./sidecar");
const defaults_1 = require("./update/defaults");
const data_location_1 = require("./data-location");
const data_operation_gate_1 = require("./data-operation-gate");
const selectedTargets = new Map();
function rememberDataTarget(senderId, target) {
    if (target)
        selectedTargets.set(senderId, target);
    else
        selectedTargets.delete(senderId);
}
// Renderer API calls go directly to the sidecar, not through invoke. Track
// mutations as well and close their admission before the final idle probe.
function installDataRequestGate(current) {
    const pending = new Map();
    const filter = { urls: ['http://127.0.0.1/*'] };
    current.webRequest.onBeforeRequest(filter, (details, callback) => {
        let isSidecarRequest = false;
        try {
            const url = new URL(details.url);
            isSidecarRequest = Number(url.port) === (0, sidecar_1.getSidecarInfo)().port && url.pathname.startsWith('/api/');
        }
        catch { /* a sidecar that is not ready cannot admit work */ }
        if (!isSidecarRequest)
            return callback({});
        if ((0, data_operation_gate_1.dataOperationsFrozen)())
            return callback({ cancel: true });
        if (!['GET', 'HEAD', 'OPTIONS'].includes(details.method)) {
            const finish = (0, data_operation_gate_1.beginDataOperation)();
            if (!finish)
                return callback({ cancel: true });
            pending.set(details.id, finish);
        }
        callback({});
    });
    const finish = (details) => {
        pending.get(details.id)?.();
        pending.delete(details.id);
    };
    current.webRequest.onCompleted(filter, finish);
    current.webRequest.onErrorOccurred(filter, finish);
}
function assertIdle(host) {
    const phase = (0, defaults_1.updateControllerIfCreated)()?.status().phase;
    if (!host.isReady() || host.isQuitting() || (0, batch_quit_guard_1.getBatchActive)() || (0, sidecar_1.isSidecarTransitioning)() ||
        (0, auto_update_1.isAutoUpdateBusy)() || phase === 'downloading' || phase === 'installing') {
        throw new data_location_1.DataLocationFailure('busy');
    }
}
function relocationAdmission() {
    let info;
    try {
        info = (0, sidecar_1.getSidecarInfo)();
    }
    catch {
        throw new data_location_1.DataLocationFailure('activity-check-failed');
    }
    const { port, bearer } = info;
    const operationId = (0, node_crypto_1.randomUUID)();
    let needsRelease = false;
    const post = (action) => fetch(`http://127.0.0.1:${port}/internal/data-relocation/${action}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${bearer}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ operation_id: operationId }),
        signal: AbortSignal.timeout(2500),
    });
    const assertCurrent = () => {
        try {
            const current = (0, sidecar_1.getSidecarInfo)();
            if (current.port === port && current.bearer === bearer)
                return;
        }
        catch { /* a replaced/unavailable runtime is not the one we froze */ }
        throw new data_location_1.DataLocationFailure('busy');
    };
    return {
        assertCurrent,
        async freezeAndReadMediaRoot() {
            try {
                // A lost response may still have frozen the backend. Release using the
                // same ID even after a timeout; backend tombstones reject late freezes.
                needsRelease = true;
                const frozen = await post('freeze');
                if (!frozen.ok) {
                    // Admission rejections are definitive; 5xx may follow an accepted
                    // freeze and still need owner-specific cleanup.
                    if (frozen.status >= 400 && frozen.status < 500)
                        needsRelease = false;
                    if (frozen.status === 409)
                        throw new data_location_1.DataLocationFailure('busy');
                    throw new Error('download admission check failed');
                }
                const result = await frozen.json();
                if (result?.frozen !== true)
                    throw new Error('invalid admission acknowledgement');
                const response = await fetch(`http://127.0.0.1:${port}/api/v1/settings`, {
                    headers: { Authorization: `Bearer ${bearer}` },
                    signal: AbortSignal.timeout(2500),
                });
                if (!response.ok)
                    throw new Error('settings check failed');
                const settings = await response.json();
                // Relative media paths still belong to the unchanged backend cwd.
                if (typeof settings?.path !== 'string' || !settings.path.trim() || settings.path.includes('\0')) {
                    throw new Error('invalid media directory');
                }
                assertCurrent();
                return node_path_1.default.isAbsolute(settings.path) ? settings.path : node_path_1.default.resolve((0, sidecar_1.getSidecarWorkingDirectory)(), settings.path);
            }
            catch (error) {
                if (error instanceof data_location_1.DataLocationFailure)
                    throw error;
                throw new data_location_1.DataLocationFailure('activity-check-failed');
            }
        },
        async release() {
            if (!needsRelease)
                return;
            // A replaced runtime cannot own this lease. Never release a newer one.
            try {
                const current = (0, sidecar_1.getSidecarInfo)();
                if (current.port !== port || current.bearer !== bearer) {
                    needsRelease = false;
                    return;
                }
            }
            catch { /* still attempt cleanup against the captured runtime */ }
            for (let attempt = 0; attempt < 2; attempt++) {
                try {
                    const response = await post('release');
                    if (!response.ok)
                        throw new Error('download admission release failed');
                    const result = await response.json();
                    if (result?.released !== true)
                        throw new Error('invalid release acknowledgement');
                    needsRelease = false;
                    return;
                }
                catch { /* owner-specific release is idempotent and safe to retry */ }
            }
            throw new data_location_1.DataLocationFailure('activity-release-failed');
        },
    };
}
function registerDataLocationIpc(context, host) {
    let unreleasedAdmission;
    installDataRequestGate(electron_1.session.defaultSession);
    electron_1.ipcMain.handle('app:getDataLocation', () => ({
        currentDir: electron_1.app.getPath('userData'),
        canChange: !context.environmentOverride,
        ...(context.environmentOverride ? { reason: 'environment-override' } : {}),
    }));
    // Do not count the relocation handler itself as a data operation.
    electron_1.ipcMain.handle('app:relocateData', async (event, target) => {
        if (context.environmentOverride)
            return { ok: false, error: 'environment-override' };
        if (typeof target !== 'string' || target !== selectedTargets.get(event.sender.id)) {
            return { ok: false, error: 'invalid-target' };
        }
        if (!(0, data_operation_gate_1.freezeDataOperations)())
            return { ok: false, error: 'busy' };
        let prepared = false;
        let admission;
        try {
            assertIdle(host);
            if (unreleasedAdmission) {
                await unreleasedAdmission.release();
                unreleasedAdmission = undefined;
                assertIdle(host);
            }
            admission = relocationAdmission();
            const mediaRoot = await admission.freezeAndReadMediaRoot();
            assertIdle(host);
            admission.assertCurrent();
            (0, data_location_1.prepareMigration)(context.controlDir, context.defaultDir, electron_1.app.getPath('userData'), target, mediaRoot);
            prepared = true;
            selectedTargets.delete(event.sender.id);
            await host.restart();
            return { ok: true, restartRequired: true };
        }
        catch (error) {
            let failure = error;
            try {
                if (prepared)
                    (0, data_location_1.cancelMigration)(context.controlDir, context.defaultDir);
            }
            catch (cancelError) {
                console.error('cancel data migration failed:', cancelError);
                failure = cancelError;
            }
            try {
                await admission?.release();
            }
            catch (releaseError) {
                unreleasedAdmission = admission;
                failure = releaseError;
            }
            finally {
                (0, data_operation_gate_1.unfreezeDataOperations)();
            }
            return { ok: false, error: (0, data_location_1.dataLocationError)(failure) };
        }
    });
}
