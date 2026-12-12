"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FIRST_FRAME_FALLBACK_MS = void 0;
exports.startApplication = startApplication;
const e2e_background_1 = require("./e2e-background");
const live_recording_guard_1 = require("./live-recording-guard");
const electron_1 = require("electron");
const node_path_1 = __importDefault(require("node:path"));
const sidecar_1 = require("./sidecar");
const douyin_page_bridge_server_1 = require("./douyin-page-bridge-server");
const sidecarLogStore_1 = require("./stores/sidecarLogStore");
const sidecar_runtime_1 = require("./sidecar-runtime");
const pro_runtime_status_1 = require("./pro-runtime-status");
const service_runtime_status_1 = require("./service-runtime-status");
const ipc_1 = require("./ipc");
const application_dialogs_1 = require("./application-dialogs");
const application_links_1 = require("./application-links");
const data_location_ipc_1 = require("./data-location-ipc");
const data_location_1 = require("./data-location");
const quit_abort_1 = require("./quit-abort");
const data_operation_gate_1 = require("./data-operation-gate");
const youtube_cookies_1 = require("./youtube-cookies");
const cookies_1 = require("./x/cookies");
const auto_update_1 = require("./auto-update");
const defaults_1 = require("./update/defaults");
const force_update_1 = require("./force-update");
const consent_1 = require("./consent");
const mirror_preference_1 = require("./update/mirror-preference");
const force_update_window_1 = require("./force-update-window");
const global_shortcut_1 = require("./global-shortcut");
const batch_quit_guard_1 = require("./batch-quit-guard");
const ipc_2 = require("./license/ipc");
const clock_store_1 = require("./license/clock-store");
const activator_1 = require("./license/activator");
const license_runtime_1 = require("./license-runtime");
const runtime_mode_1 = require("./runtime-mode");
const build_info_1 = require("./build-info");
const app_menu_1 = require("./app-menu");
const background_window_1 = require("./background-window");
const single_instance_1 = require("./single-instance");
const window_bounds_1 = require("./window-bounds");
const window_theme_1 = require("./window-theme");
const startup_timing_1 = require("./startup-timing");
const iconPath = node_path_1.default.join(__dirname, '..', '..', 'resources', 'icon-source.png');
// 导航完成后等首帧的上限：渲染进程崩溃或页面一直空白时也要露出窗口、继续启动。
exports.FIRST_FRAME_FALLBACK_MS = 5_000;
/**
 * 首帧画出后再露出窗口并放行启动；导航完成后 FIRST_FRAME_FALLBACK_MS 内仍没有首帧也照样露出、继续启动。
 * 用户已打开窗口或发出关闭请求时，保留用户选择的可见状态。
 */
function revealAfterFirstPaint(window, navigation, isQuitting) {
    return new Promise((resolve, reject) => {
        let settled = false;
        let autoShow = !(0, e2e_background_1.backgroundE2E)();
        const respectUserVisibility = () => { autoShow = false; };
        let fallback;
        const settle = () => {
            if (settled)
                return false;
            settled = true;
            clearTimeout(fallback);
            window.removeListener('show', respectUserVisibility);
            window.removeListener('close', respectUserVisibility);
            return true;
        };
        const reveal = (stage) => {
            if (!settle())
                return;
            if (autoShow && !isQuitting() && !window.isDestroyed())
                window.show();
            startup_timing_1.startupTiming.record(stage, (0, startup_timing_1.monotonicMs)());
            resolve();
        };
        window.once('show', respectUserVisibility);
        // macOS 的遮挡与启动时隐藏都可能没有 show/hide 事件；关闭到后台一定经过 close。
        window.once('close', respectUserVisibility);
        window.once('ready-to-show', () => reveal('first_frame'));
        window.once('closed', () => {
            if (settle())
                reject(new Error('main window closed before first paint'));
        });
        void navigation().then(() => {
            if (!settled)
                fallback = setTimeout(() => reveal('first_frame_fallback'), exports.FIRST_FRAME_FALLBACK_MS);
        }, (error) => {
            if (settle())
                reject(error);
        });
    });
}
function startApplication(context) {
    startup_timing_1.startupTiming.begin(electron_1.app.getPath('userData'));
    const finishLagSample = startup_timing_1.startupTiming.sampleStartupLag();
    const useViteDevServer = (0, runtime_mode_1.shouldUseViteDevServer)({
        devBuild: (0, build_info_1.isDevBuild)(),
        nodeEnv: process.env.NODE_ENV,
    });
    const enableProductionServices = (0, runtime_mode_1.shouldEnableProductionServices)({ devBuild: (0, build_info_1.isDevBuild)() });
    let mainWindow = null;
    let quitting = false;
    let checkingQuit = false;
    let quitCleanupFinished = false;
    const liveGuard = new live_recording_guard_1.LiveRecordingGuard();
    let applicationReady = false;
    let disposeLicenseHooks;
    const INSTALLER_EXIT_FALLBACK_MS = 3000;
    const sidecarRuntime = new sidecar_runtime_1.SidecarRuntime({ isQuitting: () => quitting });
    function beginShutdown() {
        quitting = true;
        (0, sidecar_1.preventSidecarRestarts)();
        return (0, force_update_1.finishForceUpdateCacheWrites)();
    }
    async function createMainWindow(waitForPaint = false) {
        if (quitting)
            return;
        const isMac = process.platform === 'darwin';
        const bounds = (0, window_bounds_1.resolveMainWindowBounds)(electron_1.screen.getPrimaryDisplay().workAreaSize);
        const chrome = window_theme_1.WINDOW_THEME_CHROME[await (0, window_theme_1.readLaunchWindowTheme)()];
        // Theme lookup yields: a restart may have begun while it was reading disk.
        if (quitting)
            return;
        const window = new electron_1.BrowserWindow({
            ...bounds,
            title: '视频下载工具',
            show: !waitForPaint,
            backgroundColor: chrome.background,
            icon: iconPath,
            titleBarStyle: isMac ? 'hiddenInset' : 'hidden',
            ...(isMac
                ? { trafficLightPosition: { x: 16, y: 16 } }
                : {
                    titleBarOverlay: {
                        color: chrome.background,
                        symbolColor: chrome.symbol,
                        height: 32,
                    },
                }),
            ...(0, e2e_background_1.backgroundWindowOptions)(),
            webPreferences: {
                preload: node_path_1.default.join(__dirname, '..', 'preload', 'index.js'),
                contextIsolation: true,
                nodeIntegration: false,
                sandbox: true,
                backgroundThrottling: !(0, e2e_background_1.backgroundE2E)(),
                devTools: (0, build_info_1.isDevBuild)(),
            },
        });
        mainWindow = window;
        (0, application_links_1.registerApplicationLinks)(window);
        window.on('closed', () => {
            if (mainWindow === window)
                mainWindow = null;
        });
        (0, background_window_1.keepMainWindowInBackground)(window, { iconPath, isQuitting: () => quitting });
        const navigation = () => useViteDevServer
            ? window.loadURL('http://127.0.0.1:5173').then(() => {
                if (!(0, e2e_background_1.backgroundE2E)() && !quitting && !window.isDestroyed())
                    window.webContents.openDevTools({ mode: 'detach' });
            })
            : window.loadFile(node_path_1.default.join(__dirname, '..', '..', 'dist', 'index.html'));
        if (!waitForPaint)
            return navigation();
        await revealAfterFirstPaint(window, navigation, () => quitting);
    }
    async function restart() {
        if (quitting || (0, batch_quit_guard_1.getBatchActive)())
            throw new Error('application is busy');
        const phase = (0, defaults_1.updateControllerIfCreated)()?.status().phase;
        if (phase === 'downloading' || phase === 'installing')
            throw new Error('update is busy');
        const cacheWrites = beginShutdown();
        try {
            // Capture sessions before stopping the bridge, which owns a hidden window.
            const sessions = new Set([
                electron_1.session.defaultSession,
                electron_1.session.fromPartition('persist:douyin-login'),
                ...electron_1.BrowserWindow.getAllWindows().map((window) => window.webContents.session),
            ]);
            disposeLicenseHooks?.();
            await (0, auto_update_1.stopAutoUpdate)();
            if (disposeLicenseHooks)
                await (0, activator_1.quiesceLicenseForExit)();
            await sidecarRuntime.stopAll();
            await (0, douyin_page_bridge_server_1.stopPageBridge)();
            for (const window of electron_1.BrowserWindow.getAllWindows()) {
                sessions.add(window.webContents.session);
                window.destroy();
            }
            for (const current of sessions) {
                await current.closeAllConnections();
                current.flushStorageData();
                await current.cookies.flushStore();
            }
            await sidecarLogStore_1.sidecarLogStore.flush();
            await cacheWrites;
            // This is only a durable stop acknowledgement; the next process copies
            // after verifying that this process (and its Chromium writers) is gone.
            (0, data_location_1.markMigrationStopped)(context.controlDir, context.defaultDir);
            electron_1.app.relaunch();
            electron_1.app.exit(0);
        }
        catch (error) {
            try {
                (0, data_location_1.cancelMigration)(context.controlDir, context.defaultDir);
            }
            catch (cancelError) {
                console.error('cancel data migration failed:', cancelError);
            }
            (0, data_operation_gate_1.unfreezeDataOperations)();
            try {
                (0, application_dialogs_1.showRestartFailure)();
            }
            finally {
                await cacheWrites;
                electron_1.app.exit(1);
            }
            // Useful to the IPC caller when app.exit is mocked or does not terminate.
            throw error;
        }
    }
    electron_1.app.whenReady().then(async () => {
        if (quitting)
            return;
        if (context.warning)
            (0, application_dialogs_1.showMigrationWarning)();
        (0, app_menu_1.installApplicationMenu)((0, build_info_1.isDevBuild)());
        if (enableProductionServices) {
            const result = await startup_timing_1.startupTiming.measure('force_update_gate', () => (0, force_update_1.forceUpdateGate)({
                currentVersion: electron_1.app.getVersion(),
                cacheDir: electron_1.app.getPath('userData'),
                fetchImpl: (url, init) => electron_1.net.fetch(url, init),
                urls: async () => (0, force_update_1.policyUrls)(await (0, mirror_preference_1.readMirrorEnabled)()),
            })).catch((err) => {
                console.error('forceUpdateGate threw:', err);
                return { kind: 'pass' };
            });
            if (quitting)
                return;
            if (result.kind === 'force') {
                await (0, force_update_window_1.openForceUpdateWindow)(result.manifest);
                finishLagSample();
                startup_timing_1.startupTiming.record('startup_complete', (0, startup_timing_1.monotonicMs)());
                return;
            }
        }
        if (quitting)
            return;
        (0, ipc_1.registerIpc)();
        (0, data_location_ipc_1.registerDataLocationIpc)(context, { restart, isQuitting: () => quitting, isReady: () => applicationReady });
        (0, pro_runtime_status_1.registerProRuntimeStatusIpc)();
        (0, service_runtime_status_1.registerServiceStatusIpc)(() => sidecarRuntime.retryService(launchForCurrentLicense));
        const prepared = prepareAfterPaint();
        (0, data_operation_gate_1.holdDataIpcUntil)(prepared.then(() => {
            if (quitting)
                throw new Error('application is quitting');
        }));
        await prepared;
        if (quitting)
            return;
        void (0, consent_1.retryPendingOnStartup)().catch((error) => console.warn('consent retry failed:', error));
        if (mainWindow)
            await (0, global_shortcut_1.initGlobalShortcut)(mainWindow);
        if (quitting)
            return;
        if (enableProductionServices)
            (0, auto_update_1.initAutoUpdate)();
        await launchForCurrentLicense();
        if (quitting)
            return;
        applicationReady = true;
        liveGuard.start();
        finishLagSample();
        startup_timing_1.startupTiming.record('startup_complete', (0, startup_timing_1.monotonicMs)());
    }).catch((error) => {
        finishLagSample();
        startup_timing_1.startupTiming.record('startup_failed', (0, startup_timing_1.monotonicMs)());
        console.error('application startup failed:', error);
        if (!quitting)
            electron_1.app.quit();
    });
    async function prepareAfterPaint() {
        await createMainWindow(true);
        if (quitting)
            return;
        try {
            await (0, youtube_cookies_1.recoverYouTubeCookiesImport)();
        }
        catch (error) {
            console.error('YouTube cookies import recovery failed:', error);
        }
        if (quitting)
            return;
        try {
            await (0, cookies_1.recoverXCookiesImport)();
        }
        catch (error) {
            console.error('X cookies import recovery failed:', error);
        }
        if (quitting)
            return;
        // The bridge must listen before IPC and license callbacks can spawn a sidecar.
        await (0, douyin_page_bridge_server_1.startPageBridge)().catch((error) => {
            sidecarLogStore_1.sidecarLogStore.recordMain(`page-bridge start failed error=${String(error)}`);
        });
        if (quitting)
            return;
        await (0, clock_store_1.loadClockHwm)().catch((err) => console.warn('load license clock failed:', err));
        if (quitting)
            return;
        disposeLicenseHooks = (0, license_runtime_1.registerLicenseRuntimeHooks)({
            isProSidecar: () => !quitting && sidecarRuntime.isPro(),
            markTokenPushed: (signature) => {
                if (!quitting)
                    sidecarRuntime.markTokenPushed(signature);
            },
        });
        (0, ipc_2.setOnLicenseActive)((trigger) => {
            if (quitting)
                return Promise.resolve();
            return sidecarRuntime.launchAfterLicense(trigger);
        });
        (0, ipc_2.setOnLicenseInactive)(() => {
            if (quitting)
                return Promise.resolve();
            return sidecarRuntime.teardownAfterLicenseInactive();
        });
    }
    // 冷启动与「后台服务没起来」后的界面重试共用：按当前授权选档位
    async function launchForCurrentLicense() {
        const initial = await startup_timing_1.startupTiming.measure('license_evaluate', ipc_2.evaluateAndBroadcast);
        if (quitting)
            return;
        await sidecarRuntime.launchAtStartup(initial.kind === 'active', () => startup_timing_1.startupTiming.measure('license_revive', activator_1.reviveStoredLicense));
    }
    electron_1.app.on('window-all-closed', () => {
        if (!quitting && process.platform !== 'darwin')
            electron_1.app.quit();
    });
    electron_1.app.on('activate', () => {
        if (quitting)
            return;
        if (!mainWindow || mainWindow.isDestroyed())
            return reopenMainWindowIfClosed();
        if (!mainWindow.isVisible() || mainWindow.isMinimized())
            (0, single_instance_1.showMainWindow)(mainWindow);
    });
    // 主窗口已销毁时，连续点击 Dock 或再次启动也只重建一个窗口。
    let reopening = false;
    function reopenMainWindowIfClosed() {
        if (quitting || !applicationReady || reopening || (mainWindow && !mainWindow.isDestroyed()))
            return;
        reopening = true;
        void createMainWindow()
            .then(() => {
            if (mainWindow)
                (0, global_shortcut_1.setGlobalShortcutWindow)(mainWindow);
        })
            .catch((error) => console.error('reopen main window failed:', error))
            .finally(() => {
            reopening = false;
        });
    }
    electron_1.app.on('second-instance', reopenMainWindowIfClosed);
    function abortQuit() {
        checkingQuit = false;
        (0, quit_abort_1.revertQuitSideEffects)(context);
        if (process.platform !== 'darwin')
            reopenMainWindowIfClosed();
    }
    electron_1.app.on('before-quit', async (event) => {
        if (quitCleanupFinished)
            return;
        event.preventDefault();
        if (quitting || checkingQuit)
            return;
        checkingQuit = true;
        const confirmStart = (0, startup_timing_1.monotonicMs)();
        const recordingConfirmed = await liveGuard.confirmExit();
        if (quitting)
            return; // 等待确认期间，迁移可能已接管退出流程。
        if (!recordingConfirmed || !(0, batch_quit_guard_1.confirmExitIfBatchActive)())
            return abortQuit();
        const cacheWrites = beginShutdown();
        const exitStarted = (0, startup_timing_1.monotonicMs)();
        startup_timing_1.startupTiming.recordExit('quit_confirm', exitStarted - confirmStart);
        liveGuard.dispose();
        const measureExit = (stage, work) => startup_timing_1.startupTiming.measure(stage, work, true);
        Promise.allSettled([
            measureExit('quit_license', () => disposeLicenseHooks ? (0, license_runtime_1.persistLicenseClockBeforeQuit)() : Promise.resolve()),
        ])
            .then(() => measureExit('quit_sidecar', () => sidecarRuntime.stopAll()))
            .catch((err) => console.error('stopSidecar error on quit:', err))
            .then(() => measureExit('quit_page_bridge', douyin_page_bridge_server_1.stopPageBridge))
            .catch((err) => console.error('page-bridge stop error on quit:', err))
            .then(() => measureExit('quit_logs', () => Promise.all([sidecarLogStore_1.sidecarLogStore.flush(), startup_timing_1.startupTiming.flush()])))
            .catch((err) => console.error('log flush error on quit:', err))
            .finally(async () => {
            await cacheWrites;
            quitCleanupFinished = true;
            startup_timing_1.startupTiming.recordExit('quit_complete', (0, startup_timing_1.monotonicMs)() - exitStarted);
            if ((0, defaults_1.updateControllerIfCreated)()?.runPendingInstallOnExit() === 'handled') {
                setTimeout(() => electron_1.app.exit(0), INSTALLER_EXIT_FALLBACK_MS).unref?.();
                return;
            }
            electron_1.app.exit(0);
        });
    });
    process.on('exit', () => {
        const start = (0, startup_timing_1.monotonicMs)();
        try {
            (0, sidecar_1.forceStopSidecarOnExit)();
        }
        catch {
            /* 退出时仍记录强制回收耗时。 */
        }
        finally {
            startup_timing_1.startupTiming.recordExit('process_exit', (0, startup_timing_1.monotonicMs)() - start);
        }
    });
    return { getMainWindow: () => quitting ? null : mainWindow };
}
