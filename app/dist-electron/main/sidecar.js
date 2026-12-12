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
exports.sidecarStartupTimeoutMs = sidecarStartupTimeoutMs;
exports.getCurrentBearerToken = getCurrentBearerToken;
exports.setLicenseTimeFloorProvider = setLicenseTimeFloorProvider;
exports.isSidecarTransitioning = isSidecarTransitioning;
exports.runSidecarLifecycleTransition = runSidecarLifecycleTransition;
exports.preventSidecarRestarts = preventSidecarRestarts;
exports.markSidecarStartupSkipped = markSidecarStartupSkipped;
exports.awaitSidecarReady = awaitSidecarReady;
exports.parseReadyMarker = parseReadyMarker;
exports.parseInitialReadyLine = parseInitialReadyLine;
exports.defaultPythonCommand = defaultPythonCommand;
exports.shouldUsePythonFallback = shouldUsePythonFallback;
exports.configureTelegramLibraryEnvironment = configureTelegramLibraryEnvironment;
exports.verifySidecarChecksum = verifySidecarChecksum;
exports.startSidecar = startSidecar;
exports.stopSidecar = stopSidecar;
exports.forceStopSidecarOnExit = forceStopSidecarOnExit;
exports.getSidecarWorkingDirectory = getSidecarWorkingDirectory;
exports.getSidecarInfo = getSidecarInfo;
exports.pushRefreshedToken = pushRefreshedToken;
exports.getSidecarStatusRow = getSidecarStatusRow;
exports.getStderrTail = getStderrTail;
exports.getPersistedSidecarLogTail = getPersistedSidecarLogTail;
exports.getSidecarLogDirectory = getSidecarLogDirectory;
exports.broadcastSidecarStatus = broadcastSidecarStatus;
exports.restartSidecar = restartSidecar;
const live_recording_events_1 = require("./live-recording-events");
const electron_1 = require("electron");
const node_child_process_1 = require("node:child_process");
const node_crypto_1 = __importDefault(require("node:crypto"));
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const node_string_decoder_1 = require("node:string_decoder");
const sidecar_shutdown_1 = require("./sidecar-shutdown");
const sidecarLogStore_1 = require("./stores/sidecarLogStore");
const douyin_page_bridge_server_1 = require("./douyin-page-bridge-server");
const bootstrap_1 = require("./telegram/bootstrap");
const runtime_transition_1 = require("./runtime-transition");
const build_info_1 = require("./build-info");
const sidecar_integrity_1 = require("./sidecar-integrity");
const sidecar_manifest_signature_1 = require("./sidecar-manifest-signature");
const sidecar_integrity_notice_1 = require("./sidecar-integrity-notice");
const sidecar_failure_1 = require("./sidecar-failure");
const startup_timing_1 = require("./startup-timing");
const youtube_chrome_1 = require("./youtube-chrome");
const sidecar_data_dir_1 = require("./sidecar-data-dir");
let child = null;
let info = null;
let workingDirectory = null;
const SIDECAR_LOG_TAIL_LINES = 5_000;
const READY_RE = /^DOUYIN_SIDECAR_READY port=(\d+) pid=(\d+)$/;
const HOMEPAGE_SCREENSHOT_PREFIX = 'DOUYIN_HOMEPAGE_SCREENSHOT_REQUEST ';
// 首次升级大数据库需要建索引，Windows 还会经过解包和安全软件扫描。
const DEFAULT_STARTUP_TIMEOUT_MS = 60_000;
const WINDOWS_STARTUP_TIMEOUT_MS = 180_000;
function handleSidecarProtocolLine(line) {
    if ((0, live_recording_events_1.acceptLiveCountLine)(line))
        return true;
    if (!line.startsWith(HOMEPAGE_SCREENSHOT_PREFIX))
        return false;
    void Promise.resolve().then(() => __importStar(require('./homepage-screenshot'))).then(({ enqueueHomepageScreenshot }) => {
        if (!enqueueHomepageScreenshot(line)) {
            sidecarLogStore_1.sidecarLogStore.recordMain('homepage screenshot warning: invalid request');
        }
    })
        .catch((error) => {
        sidecarLogStore_1.sidecarLogStore.recordMain(`homepage screenshot warning: bridge unavailable: ${String(error)}`);
    });
    return true;
}
function sidecarStartupTimeoutMs(platform = process.platform) {
    return platform === 'win32'
        ? WINDOWS_STARTUP_TIMEOUT_MS
        : DEFAULT_STARTUP_TIMEOUT_MS;
}
let bearerToken = null;
function getCurrentBearerToken() {
    return bearerToken;
}
// 启动 Pro sidecar 时传入的授权时间下限 F（SPEC §4）：取 Electron 当前会话时间。
// 未签名，但 sidecar 只用它抬高会话时钟，不会让授权变长。
const LICENSE_TIME_FLOOR_ENV = 'DOUYIN_SIDECAR_LICENSE_TIME_FLOOR';
let licenseTimeFloorProvider = null;
function setLicenseTimeFloorProvider(fn) {
    licenseTimeFloorProvider = fn;
}
function licenseTimeFloor() {
    const value = licenseTimeFloorProvider?.();
    return typeof value === 'number' && Number.isFinite(value) && value > 0
        ? String(Math.floor(value))
        : null;
}
// Module-level state mirroring the last successful `startSidecar` call so
// `restartSidecar` can re-launch with the same config without the caller
// re-supplying it.
let startedAt = null;
let currentMode = null;
let currentLicenseToken = undefined;
let stopPromise = null;
let generation = 0;
let startFlight = null;
let shutdownRequested = false;
const lifecycleTransitions = new runtime_transition_1.RuntimeTransitionLock();
function isSidecarTransitioning() {
    return lifecycleTransitions.isActive || stopPromise !== null || startFlight !== null;
}
function runSidecarLifecycleTransition(work) {
    return lifecycleTransitions.run(work);
}
function preventSidecarRestarts() {
    shutdownRequested = true;
    startFlight?.controller.abort(new Error('sidecar runtime is shutting down'));
}
// Readiness gate: callers (IPC handlers, etc.) can `await awaitSidecarReady()`
// to block until the sidecar is up. Resolved when `info` is set in
// startSidecar; rejected if startSidecar throws; reset by stopSidecar.
let readyResolve = null;
let readyReject = null;
function createReadyPromise() {
    const promise = new Promise((resolve, reject) => {
        readyResolve = resolve;
        readyReject = reject;
    });
    // Startup can fail before any caller reaches awaitSidecarReady(). Keep the
    // original promise rejectable for future awaiters without surfacing an
    // unhandled rejection in Electron's main process.
    void promise.catch(() => undefined);
    return promise;
}
let readyPromise = createReadyPromise();
let startSkipped = null;
function resetReadyPromise() {
    readyPromise = createReadyPromise();
}
/**
 * Signal that the sidecar will not be started (e.g. license is not active).
 * `awaitSidecarReady` then rejects immediately rather than waiting for the
 * timeout. Cleared automatically when `startSidecar` is later called (after
 * activation) so the same process can recover.
 */
function markSidecarStartupSkipped(reason) {
    if (info)
        return; // already started; nothing to skip
    startSkipped = { reason };
    readyReject?.(new Error(`sidecar not started: ${reason}`));
}
async function awaitSidecarReady(timeoutMs = sidecarStartupTimeoutMs()) {
    if (info)
        return info;
    if (startSkipped)
        throw new Error(`sidecar not started: ${startSkipped.reason}`);
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`sidecar not ready within ${timeoutMs}ms`)), timeoutMs);
    });
    try {
        return await Promise.race([readyPromise, timeout]);
    }
    finally {
        if (timer)
            clearTimeout(timer);
    }
}
function serializeToken(env) {
    return `${env.payload}.${env.signature}`;
}
function generateBearer() {
    return node_crypto_1.default.randomBytes(32).toString('hex');
}
function parseReadyMarker(line) {
    const m = READY_RE.exec(line);
    if (!m)
        return null;
    const port = Number(m[1]);
    const pid = Number(m[2]);
    if (!Number.isFinite(port) || port < 1 || port > 65535)
        return null;
    return { port, pid };
}
function parseInitialReadyLine(line) {
    const parsed = parseReadyMarker(line);
    if (!parsed) {
        throw new Error(`sidecar wrote to stdout before ready marker: ${line.slice(0, 200)}`);
    }
    return parsed;
}
function sidecarBinaryPath() {
    const platform = process.platform; // 'darwin' | 'win32'
    const arch = process.arch; // 'x64' | 'arm64'
    const exe = platform === 'win32' ? 'douyin-dl-sidecar.exe' : 'douyin-dl-sidecar';
    return node_path_1.default.join(sidecarPlatformRoot(), 'douyin-dl-sidecar', exe);
}
// 非 dev 构建一律用打包资源目录，不看 app.isPackaged：可执行文件改名成 electron 就能把它
// 翻成 false，进而把 sidecar 与清单指到 asar 外的任意位置（SPEC H3）。
function sidecarResourcesRoot() {
    if ((0, build_info_1.isDevBuild)())
        return node_path_1.default.join(__dirname, '..', '..', 'resources', 'sidecar');
    return node_path_1.default.join(process.resourcesPath, 'sidecar');
}
function sidecarPlatformRoot() {
    return node_path_1.default.join(sidecarResourcesRoot(), `${process.platform}-${process.arch}`);
}
function checksumManifestPath() {
    return node_path_1.default.join(sidecarResourcesRoot(), 'checksums.json');
}
function defaultPythonCommand(platform = process.platform) {
    return platform === 'win32' ? 'python' : 'python3';
}
function shouldUsePythonFallback(options) {
    // This derivative build always uses the auditable Python entry point.
    return true;
}
function configureTelegramLibraryEnvironment(environment, options) {
    delete environment.DOUZY_TELEGRAM_TDJSON_SHA256;
    if (options.usePython) {
        environment.DOUZY_TELEGRAM_TDJSON_PATH = options.libraryPath;
        return;
    }
    delete environment.DOUZY_TELEGRAM_TDJSON_PATH;
    if (options.verifiedDigest) {
        environment.DOUZY_TELEGRAM_TDJSON_SHA256 = options.verifiedDigest;
        return;
    }
    if (!options.devBuild)
        return;
    try {
        environment.DOUZY_TELEGRAM_TDJSON_SHA256 = (0, sidecar_integrity_1.captureSidecarFileDigest)(options.libraryPath);
    }
    catch {
        // Local binary stays usable; Telegram reports tdjson_library_missing lazily.
    }
}
/**
 * Verify the sidecar binary on disk matches the SHA-256 hash recorded at
 * build time. Throws if the manifest is missing, the binary's entry is
 * missing, or the hashes diverge — which would mean someone replaced the
 * sidecar inside the app's Resources folder after signing.
 *
 * Skipped only in a dev build (`npm run build` / dev-run / vitest / E2E), where
 * the sidecar may legitimately have been rebuilt without re-running
 * `build:checksums`. Every hardened build verifies unconditionally — whether
 * `app.isPackaged` says so is irrelevant (SPEC H3). A release build also
 * requires `checksums.json.sig` to verify against the pinned release key and
 * the running app version (SPEC H4 / K11).
 */
async function verifySidecarChecksum(binPath, signal) {
    if ((0, build_info_1.isDevBuild)())
        return null;
    try {
        return await verifyOffMainThread({
            platformRoot: node_path_1.default.dirname(node_path_1.default.dirname(binPath)),
            manifestPath: checksumManifestPath(),
            platformArch: `${process.platform}-${process.arch}`,
            signature: (0, sidecar_manifest_signature_1.manifestSignaturePolicy)(build_info_1.BUILD_KIND, electron_1.app.getVersion()),
        }, signal);
    }
    catch (error) {
        // 校验途中的原始 fs 错误（运行时目录整个被删、安全软件拒绝读取）同样说明安装文件出了问题：
        // 归为完整性失败，启动失败时才会给出可操作的提示，而不是一句「Python 服务未能启动」
        if (signal?.aborted)
            throw signal.reason;
        if ((0, sidecar_integrity_notice_1.isSidecarIntegrityError)(error))
            throw error;
        const detail = error instanceof Error ? error.message : String(error);
        throw new Error(`sidecar checksum could not read runtime: ${detail}`);
    }
}
// Worker 自身起不来（模块加载失败、线程提前退出）不说明安装文件有问题：退回主线程同步校验，
// 同样验签并逐文件核对，只是这一次会卡住主线程。校验本身的报错（含读不到运行时）原样上抛。
async function verifyOffMainThread(request, signal) {
    try {
        return await (0, sidecar_integrity_1.verifySignedSidecarTreeAsync)(request, signal);
    }
    catch (error) {
        if (signal?.aborted || !(0, sidecar_integrity_1.isIntegrityWorkerFailure)(error))
            throw error;
        sidecarLogStore_1.sidecarLogStore.recordMain(`${String(error)}; retrying verification on main thread`);
        return (0, sidecar_integrity_1.verifySignedSidecarTree)(request);
    }
}
async function recheckWindowsTree(tree, signal) {
    try {
        return await (0, sidecar_integrity_1.recheckSidecarTreeAsync)(tree, signal);
    }
    catch (error) {
        if (signal.aborted)
            throw signal.reason;
        if (!(0, sidecar_integrity_1.isIntegrityWorkerFailure)(error))
            throw error;
        sidecarLogStore_1.sidecarLogStore.recordMain(`${String(error)}; retrying content recheck on main thread`);
        return (0, sidecar_integrity_1.assertSidecarTreeIdentity)(tree);
    }
}
function logMetadataRecheck(files, phase) {
    if (files > 0)
        sidecarLogStore_1.sidecarLogStore.recordMain(`content recheck passed phase=${phase} files=${files}`);
}
function runPythonFallback(env, configPath) {
    const openSourceRoot = node_path_1.default.join(process.resourcesPath, 'open-source');
    const modulesRoot = node_path_1.default.join(openSourceRoot, 'pyz');
    const internalRoot = node_path_1.default.join(sidecarPlatformRoot(), 'douyin-dl-sidecar', '_internal');
    const embeddedPython = node_path_1.default.join(sidecarPlatformRoot(), 'douyin-dl-sidecar', 'embedded-python');
    const useEmbeddedPython = !process.env.DOUYIN_PY && node_fs_1.default.existsSync(embeddedPython);
    const py = process.env.DOUYIN_PY || (useEmbeddedPython ? embeddedPython : defaultPythonCommand());
    return (0, node_child_process_1.spawn)(py, [
        node_path_1.default.join(openSourceRoot, 'open_source_sidecar.py'),
        '--serve',
        '--serve-port',
        '0',
        '--config',
        configPath,
        '--verbose',
    ], {
        cwd: openSourceRoot,
        windowsHide: true,
        env: {
            ...env,
            ...(useEmbeddedPython ? { PYTHONHOME: internalRoot } : {}),
            PYTHONPATH: [openSourceRoot, modulesRoot, internalRoot].join(node_path_1.default.delimiter),
        },
    });
}
const STDOUT_MAX_BUF = 64 * 1024;
/**
 * Resolve the path to the YAML config the sidecar should load (and the
 * settings endpoint writes back to on PATCH). Using Electron's userData
 * directory gives us a stable, per-user location that survives app
 * upgrades and reinstalls — the previous behaviour of leaving --config
 * unset made the sidecar fall back to a non-existent ./config.yml in
 * whatever directory the binary was launched from, so every save was
 * effectively thrown away on the next boot.
 */
function sidecarConfigPath() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), 'config.yml');
}
function assertCurrentGeneration(expected) {
    if (shutdownRequested)
        throw new Error('sidecar runtime is shutting down');
    if (generation !== expected || stopPromise)
        throw new Error('sidecar startup superseded by stop');
}
function startSidecar(options) {
    if (shutdownRequested)
        return Promise.reject(new Error('sidecar runtime is shutting down'));
    if (startFlight?.generation === generation)
        return startFlight.result;
    if (info && !stopPromise)
        return Promise.resolve(info);
    const previous = startFlight?.result;
    const expected = generation;
    let accept;
    let fail;
    const result = new Promise((resolve, reject) => { accept = resolve; fail = reject; });
    // 先认领这一代；开发态仍可同步 spawn，任何重入方都拿到同一结果。
    const controller = new AbortController();
    startFlight = { generation: expected, result, controller };
    const clearFlight = () => { if (startFlight?.result === result)
        startFlight = null; };
    void startGeneration(options, { expected, previous, signal: controller.signal }).then((value) => {
        clearFlight();
        accept(value);
    }, (error) => {
        if (generation === expected) {
            readyReject?.(error);
            resetReadyPromise();
        }
        clearFlight();
        fail(error);
    });
    return result;
}
async function startGeneration(options, { expected, previous, signal }) {
    if (previous)
        await previous.catch(() => undefined);
    if (stopPromise)
        await stopPromise;
    assertCurrentGeneration(expected);
    if (info)
        return info;
    if (child && (child.exitCode !== null || child.signalCode !== null)) {
        clearStoppedSidecar(child);
    }
    if (child) {
        throw new Error('previous sidecar process is still running after startup cleanup');
    }
    // A previous evaluateAndBroadcast may have signalled "skip" (license
    // unactivated). License-activation later flips back to start; clear the
    // skip mark and refresh the ready promise so awaiters block again.
    if (startSkipped) {
        startSkipped = null;
        resetReadyPromise();
    }
    if (options.mode === 'pro') {
        if (!options.licenseShortToken) {
            throw new Error('pro sidecar requires a license token');
        }
    }
    const bin = sidecarBinaryPath();
    const devBuild = (0, build_info_1.isDevBuild)();
    const usePython = shouldUsePythonFallback({
        devBuild,
        explicitPython: process.env.DOUYIN_USE_PY === '1',
        binaryExists: node_fs_1.default.existsSync(bin),
    });
    const userDataPath = electron_1.app.getPath('userData');
    const sessionName = `${new Date().toISOString().replace(/[:.]/g, '-')}-${process.pid}`;
    sidecarLogStore_1.sidecarLogStore.startSession(userDataPath, sessionName);
    let verifiedRuntime = null;
    if (!usePython && !devBuild) {
        try {
            verifiedRuntime = await startup_timing_1.startupTiming.measure('integrity_verify', () => verifySidecarChecksum(bin, signal));
            assertCurrentGeneration(expected);
        }
        catch (error) {
            sidecarLogStore_1.sidecarLogStore.finishSession(`verification failed: ${String(error)}`);
            throw error;
        }
        if (info)
            return info;
        if (child)
            throw new Error('previous sidecar process is still running after verification');
    }
    const childEnv = {
        ...process.env,
        // Windows pipes otherwise inherit the active ANSI code page (commonly
        // GBK/cp936).  The sidecar writes UTF-8 and Electron decodes it as UTF-8,
        // so make that contract explicit and keep diagnostics printable even when
        // they contain characters such as `✗` that GBK cannot represent.
        PYTHONIOENCODING: 'utf-8:backslashreplace',
        DOUYIN_SIDECAR_MODE: options.mode,
        DOUZY_YOUTUBE_CHROME_PROFILE: (0, youtube_chrome_1.youtubeChromeProfile)(electron_1.app.getPath('appData')),
        // The sidecar polls this pid and exits once we're gone (server/
        // parent_watchdog.py). `before-quit` already stops it on a normal quit;
        // this covers crashes and force-kills — notably the NSIS installer's
        // `taskkill /f /im Douzy.exe`, which has no `/T` and would otherwise
        // orphan a sidecar that then locks its own .exe against the upgrade.
        DOUYIN_SIDECAR_PARENT_PID: String(process.pid),
        // Reuse Electron's bundled Chromium for creator-homepage screenshots;
        // the frozen Python sidecar intentionally excludes Playwright.
        DOUYIN_HOMEPAGE_SCREENSHOT_BRIDGE: 'electron',
        DOUYIN_DEBUG_LOGS: '1',
    };
    delete childEnv.DOUZY_TELEGRAM_BOOTSTRAP_TOKEN;
    // 永远不用父进程继承的值:每次派生都换 token,服务器不可用时干脆不下发。
    delete childEnv.DOUYIN_PAGE_BRIDGE_URL;
    delete childEnv.DOUYIN_PAGE_BRIDGE_TOKEN;
    delete childEnv.DOUYIN_PAGE_BRIDGE_REQUIRED;
    childEnv.DOUYIN_PAGE_BRIDGE_REQUIRED = '1';
    // Defense in depth: never forward env vars that could subvert the sidecar's
    // license gate or hijack the dynamic linker. DOUYIN_LICENSE_TEST_PUB is a
    // dev-only public-key override (server/license/keys.py) — the sidecar already
    // ignores it in frozen builds, but stripping it here means a hostile parent
    // env can't even attempt the swap. DYLD_*/LD_* are classic code-injection
    // vectors and are not needed by the packaged sidecar (PyInstaller sets its
    // own loader paths at runtime).
    for (const key of Object.keys(childEnv)) {
        if (key === 'DOUYIN_LICENSE_TEST_PUB' || key.startsWith('DYLD_') || key.startsWith('LD_')) {
            delete childEnv[key];
        }
    }
    if (options.mode === 'pro') {
        childEnv.DOUYIN_SIDECAR_LICENSE_TOKEN = serializeToken(options.licenseShortToken);
    }
    // 时间下限只由本进程按当前会话时间下发，不继承父进程环境
    delete childEnv[LICENSE_TIME_FLOOR_ENV];
    const timeFloor = options.mode === 'pro' ? licenseTimeFloor() : null;
    if (timeFloor)
        childEnv[LICENSE_TIME_FLOOR_ENV] = timeFloor;
    const library = process.platform === 'win32' ? 'tdjson.dll' : 'libtdjson.dylib';
    const relative = `_internal/tdlib/${library}`;
    configureTelegramLibraryEnvironment(childEnv, {
        usePython,
        devBuild,
        libraryPath: node_path_1.default.join(node_path_1.default.dirname(bin), relative),
        // TDLib may be absent from a signed build (see build-sidecar.sh). Its digest
        // is looked up optionally so such a package still boots — Telegram then
        // reports `tdjson_library_missing` / `tdjson_integrity_missing` lazily
        // instead of taking Douyin / TikTok / YouTube down with it.
        verifiedDigest: verifiedRuntime
            ? (0, sidecar_integrity_1.sidecarTreeFileDigestIfPresent)(verifiedRuntime, relative)
            : undefined,
    });
    workingDirectory = (0, sidecar_data_dir_1.sidecarDataDir)();
    const configPath = sidecarConfigPath();
    const startupStarted = (0, startup_timing_1.monotonicMs)();
    sidecarLogStore_1.sidecarLogStore.recordMain(`startup context app_version=${typeof electron_1.app.getVersion === 'function' ? electron_1.app.getVersion() : 'unknown'} packaged=${electron_1.app.isPackaged} build_kind=${build_info_1.BUILD_KIND} electron=${process.versions.electron ?? 'unknown'} node=${process.versions.node} platform=${process.platform}-${process.arch} cwd=${process.cwd()}`);
    sidecarLogStore_1.sidecarLogStore.recordMain(`paths user_data=${userDataPath} config=${configPath} config_exists=${node_fs_1.default.existsSync(configPath)} binary=${bin} binary_exists=${node_fs_1.default.existsSync(bin)}`);
    sidecarLogStore_1.sidecarLogStore.recordMain(`spawning mode=${options.mode} runtime=${usePython ? 'python' : 'binary'} debug_logs=true inherited_proxy=${Boolean(process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.ALL_PROXY)}`);
    const telegramStart = (0, startup_timing_1.monotonicMs)();
    const telegramBootstrap = (0, bootstrap_1.prepareTelegramBootstrap)();
    childEnv.DOUZY_TELEGRAM_KEY_PIPE = telegramBootstrap.token;
    startup_timing_1.startupTiming.record('telegram_prepare', (0, startup_timing_1.monotonicMs)() - telegramStart);
    let identityStart;
    let spawnStart;
    let recheckedBeforeSpawn = 0;
    try {
        assertCurrentGeneration(expected);
        bearerToken = generateBearer();
        childEnv.DOUYIN_SIDECAR_TOKEN = bearerToken;
        const pageBridge = (0, douyin_page_bridge_server_1.rotatePageBridgeToken)();
        if (pageBridge) {
            childEnv.DOUYIN_PAGE_BRIDGE_URL = pageBridge.url;
            childEnv.DOUYIN_PAGE_BRIDGE_TOKEN = pageBridge.token;
        }
        else {
            sidecarLogStore_1.sidecarLogStore.recordMain('page-bridge unavailable: server not started');
        }
        identityStart = (0, startup_timing_1.monotonicMs)();
        if (verifiedRuntime) {
            recheckedBeforeSpawn = process.platform === 'win32'
                ? await recheckWindowsTree(verifiedRuntime, signal)
                : (0, sidecar_integrity_1.assertSidecarTreeIdentity)(verifiedRuntime);
            assertCurrentGeneration(expected);
        }
        spawnStart = (0, startup_timing_1.monotonicMs)();
        childEnv.DOUZY_SPAWN_EPOCH_MS = String(Date.now());
        child = usePython
            ? runPythonFallback(childEnv, configPath)
            : (0, node_child_process_1.spawn)(bin, [
                '--serve',
                '--serve-port',
                '0',
                '--config',
                configPath,
                '--verbose',
            ], {
                windowsHide: true,
                env: childEnv,
            });
    }
    catch (error) {
        logMetadataRecheck(recheckedBeforeSpawn, 'before_spawn');
        sidecarLogStore_1.sidecarLogStore.recordMain(`spawn failed error=${String(error)}`);
        sidecarLogStore_1.sidecarLogStore.finishSession('session ended before process start');
        bearerToken = null;
        (0, douyin_page_bridge_server_1.disposePageBridgeWindow)();
        (0, douyin_page_bridge_server_1.rotatePageBridgeToken)();
        throw error;
    }
    startup_timing_1.startupTiming.bindPythonSpawn(childEnv.DOUZY_SPAWN_EPOCH_MS);
    const spawnedAt = (0, startup_timing_1.monotonicMs)();
    startup_timing_1.startupTiming.record('spawn', spawnedAt - spawnStart);
    startup_timing_1.startupTiming.record('before_spawn_sync', spawnedAt - telegramStart);
    startup_timing_1.startupTiming.record('identity_before_spawn', spawnStart - identityStart);
    logMetadataRecheck(recheckedBeforeSpawn, 'before_spawn');
    const spawnedChild = child;
    sidecarLogStore_1.sidecarLogStore.recordMain(`process spawned pid=${spawnedChild.pid ?? 'pending'}`);
    const verifiedReady = readyPromise;
    spawnedChild.stdin?.on('error', () => { });
    spawnedChild.stderr?.on('data', (buf) => {
        sidecarLogStore_1.sidecarLogStore.captureStderr(buf);
    });
    let startupTimer;
    const startupTimeoutMs = sidecarStartupTimeoutMs();
    const bootstrapAbort = new AbortController();
    const cancelHandshake = () => bootstrapAbort.abort(signal.reason);
    if (signal.aborted)
        cancelHandshake();
    else
        signal.addEventListener('abort', cancelHandshake, { once: true });
    const timeout = new Promise((_, reject) => {
        startupTimer = setTimeout(() => {
            bootstrapAbort.abort();
            reject(new Error(`${sidecar_failure_1.STARTUP_TIMEOUT_PREFIX} in ${startupTimeoutMs / 1_000}s; stderr:\n${getStderrTail(10).join('\n')}`));
        }, startupTimeoutMs);
    });
    const ready = new Promise((resolve, reject) => {
        let buf = '';
        let oversizedLine = false;
        let sawFirstNonEmptyLine = false;
        const stdoutDecoder = new node_string_decoder_1.StringDecoder('utf8');
        spawnedChild.stdout?.on('data', (chunk) => {
            buf += stdoutDecoder.write(chunk);
            let idx;
            while ((idx = buf.indexOf('\n')) !== -1) {
                const line = oversizedLine || idx > STDOUT_MAX_BUF
                    ? '[oversized sidecar stdout line omitted]'
                    : buf.slice(0, idx).trim();
                oversizedLine = false;
                buf = buf.slice(idx + 1);
                if (!line)
                    continue;
                if (!sawFirstNonEmptyLine) {
                    sawFirstNonEmptyLine = true;
                    try {
                        resolve(parseInitialReadyLine(line));
                    }
                    catch (err) {
                        reject(err);
                    }
                    continue;
                }
                if (child !== spawnedChild || spawnedChild.exitCode !== null || spawnedChild.signalCode !== null)
                    continue;
                if (line.startsWith('DOUZY_TELEGRAM_KEY_REQUEST ')) {
                    if (telegramBootstrap.accept(line)) {
                        void verifiedReady.then(() => {
                            if (generation === expected && child === spawnedChild && !shutdownRequested &&
                                spawnedChild.exitCode === null && spawnedChild.signalCode === null &&
                                spawnedChild.stdin?.writable)
                                telegramBootstrap.send(spawnedChild.stdin);
                        }).catch(() => spawnedChild.stdin?.destroy());
                    }
                    continue;
                }
                if (!handleSidecarProtocolLine(line)) {
                    sidecarLogStore_1.sidecarLogStore.recordMain(`stdout: ${line}`);
                }
            }
            // 完整的协议行处理完，再限制剩余半行占用的内存。
            if (buf.length > STDOUT_MAX_BUF) {
                oversizedLine = true;
                buf = '';
            }
        });
        spawnedChild.once('error', (error) => {
            sidecarLogStore_1.sidecarLogStore.recordMain(`process error=${error.stack ?? error.message}`);
            reject(new Error(`sidecar failed to start: ${error.message}`));
        });
        spawnedChild.on('exit', (code, signal) => {
            if (child === spawnedChild)
                (0, live_recording_events_1.publishLiveCount)(0);
            const trailingStdout = stdoutDecoder.end();
            if (trailingStdout.trim()) {
                sidecarLogStore_1.sidecarLogStore.recordMain(`stdout trailing: ${trailingStdout.trim()}`);
            }
            sidecarLogStore_1.sidecarLogStore.finishSession(`process exited code=${code ?? 'null'} signal=${signal ?? 'null'}`);
            reject(new Error(`${sidecar_failure_1.EXITED_BEFORE_READY_PREFIX} (code=${code}); stderr:\n${getStderrTail(10).join('\n')}`));
        });
    });
    const handshake = ready.then(async (marker) => {
        assertCurrentGeneration(expected);
        if (child !== spawnedChild)
            throw new Error('sidecar changed before ready');
        startup_timing_1.startupTiming.record('spawn_to_marker', (0, startup_timing_1.monotonicMs)() - spawnStart);
        const before = (0, startup_timing_1.monotonicMs)();
        let rechecked = 0;
        if (verifiedRuntime) {
            rechecked = process.platform === 'win32'
                ? await recheckWindowsTree(verifiedRuntime, bootstrapAbort.signal)
                : (0, sidecar_integrity_1.assertSidecarTreeIdentity)(verifiedRuntime);
            assertCurrentGeneration(expected);
            if (bootstrapAbort.signal.aborted || child !== spawnedChild || spawnedChild.exitCode != null || spawnedChild.signalCode != null) {
                throw new Error('sidecar stopped during ready verification');
            }
        }
        startup_timing_1.startupTiming.record('identity_after_marker', (0, startup_timing_1.monotonicMs)() - before);
        logMetadataRecheck(rechecked, 'after_marker');
        return marker;
    });
    try {
        const marker = await Promise.race([handshake, timeout]);
        assertCurrentGeneration(expected);
        if (child !== spawnedChild)
            throw new Error('sidecar changed during ready handshake');
        startup_timing_1.startupTiming.record('spawn_to_ready', (0, startup_timing_1.monotonicMs)() - spawnStart);
        info = { port: marker.port, pid: marker.pid, bearer: bearerToken };
        startedAt = Date.now();
        currentMode = options.mode;
        currentLicenseToken = options.licenseShortToken;
        sidecarLogStore_1.sidecarLogStore.recordMain(`ready port=${marker.port} pid=${marker.pid} startup_ms=${Math.round((0, startup_timing_1.monotonicMs)() - startupStarted)}`);
        readyResolve?.(info);
        return info;
    }
    catch (err) {
        sidecarLogStore_1.sidecarLogStore.recordMain(`startup failed duration_ms=${Math.round((0, startup_timing_1.monotonicMs)() - startupStarted)} error=${err.stack ?? String(err)}`);
        if (child === spawnedChild && !stopPromise) {
            bearerToken = null;
            if (process.platform === 'win32' && spawnedChild.pid !== undefined) {
                try {
                    await (0, sidecar_shutdown_1.shutdownSidecarProcess)({
                        child: spawnedChild,
                        pid: spawnedChild.pid,
                    });
                    if (child === spawnedChild)
                        child = null;
                }
                catch {
                    // Keep the child reference so the process-exit fallback can retry
                    // terminating a stubborn startup process tree.
                }
            }
            else {
                child = null;
                try {
                    if (spawnedChild.exitCode === null && spawnedChild.signalCode === null) {
                        spawnedChild.kill('SIGKILL');
                    }
                }
                catch {
                    // A failed spawn may not have created an OS process to terminate.
                }
            }
        }
        throw err;
    }
    finally {
        signal.removeEventListener('abort', cancelHandshake);
        if (startupTimer)
            clearTimeout(startupTimer);
    }
}
function clearStoppedSidecar(expectedChild) {
    if (expectedChild && child !== expectedChild)
        return;
    child = null;
    info = null;
    bearerToken = null;
    startedAt = null;
    resetReadyPromise();
    // A stopped sidecar's page-bridge token must stop working immediately.
    (0, douyin_page_bridge_server_1.disposePageBridgeWindow)();
    (0, douyin_page_bridge_server_1.rotatePageBridgeToken)();
}
function stopSidecar() {
    if (stopPromise)
        return stopPromise;
    generation += 1;
    startFlight?.controller.abort(new Error('sidecar startup superseded by stop'));
    if (startFlight)
        readyReject?.(new Error('sidecar startup superseded by stop'));
    if (!child) {
        clearStoppedSidecar();
        return Promise.resolve();
    }
    const c = child;
    if (c.stdin?.writable && !c.stdin.writableEnded)
        c.stdin.end();
    const snapshot = info;
    const stopStartedAt = Date.now();
    sidecarLogStore_1.sidecarLogStore.recordMain(`stop requested port=${snapshot?.port ?? 'unknown'} pid=${snapshot?.pid ?? c.pid ?? 'unknown'}`);
    const work = (0, sidecar_shutdown_1.shutdownSidecarProcess)({
        child: c,
        port: snapshot?.port,
        pid: snapshot?.pid,
        bearer: snapshot?.bearer,
    }).then(() => {
        sidecarLogStore_1.sidecarLogStore.finishSession(`stop completed duration_ms=${Date.now() - stopStartedAt}`);
        clearStoppedSidecar(c);
    }).catch((error) => {
        sidecarLogStore_1.sidecarLogStore.recordMain(`stop failed duration_ms=${Date.now() - stopStartedAt} error=${error instanceof Error ? error.stack ?? error.message : String(error)}`);
        throw error;
    });
    const stopping = work.finally(() => {
        if (stopPromise === stopping)
            stopPromise = null;
    });
    stopPromise = stopping;
    return stopping;
}
function forceStopSidecarOnExit() {
    if (!child)
        return;
    sidecarLogStore_1.sidecarLogStore.recordMain(`force stop requested pid=${info?.pid ?? child.pid ?? 'unknown'}`);
    (0, sidecar_shutdown_1.forceStopSidecarProcessOnExit)({ child, pid: info?.pid ?? child.pid });
}
function getSidecarWorkingDirectory() {
    if (!info || !workingDirectory)
        throw new Error('sidecar not started');
    return workingDirectory;
}
function getSidecarInfo() {
    if (!info)
        throw new Error('sidecar not started');
    return info;
}
/**
 * 把刷新后的 short token 推给运行中的 sidecar。非 2xx 时抛出，调用方据此不标记为已推送。
 * 送达后记为 restartSidecar 使用的 token；sidecar 以 stale 忽略的推送（它手里的更新）除外。
 */
async function pushRefreshedToken(env) {
    const i = getSidecarInfo();
    const resp = await fetch(`http://127.0.0.1:${i.port}/internal/license-refresh`, {
        method: 'POST',
        // 端点要求 sidecar bearer（仅 header）；不带则 401，loopback 单独不足以认证本机调用方。
        headers: { 'content-type': 'application/json', authorization: `Bearer ${i.bearer}` },
        body: JSON.stringify({ shortToken: serializeToken(env) }),
        signal: AbortSignal.timeout(2000),
    });
    if (!resp.ok)
        throw new Error(`license refresh rejected: HTTP ${resp.status}`);
    const body = (await resp.json().catch(() => null));
    if (body?.ignored !== 'stale')
        currentLicenseToken = env;
}
/**
 * Snapshot of the running sidecar suitable for the diagnostics UI.
 *
 * Returns `null` when the sidecar is not started or has not reached the
 * ready marker yet — in both cases we don't have a port/pid to report.
 * The Bearer token value is intentionally withheld; only `bearerTokenSet`
 * is reported (per R3.14).
 */
function getSidecarStatusRow() {
    if (!info || startedAt === null || currentMode === null)
        return null;
    return {
        port: info.port,
        pid: info.pid,
        mode: currentMode,
        startedAt,
        bearerTokenSet: bearerToken !== null,
    };
}
/**
 * Return the last `n` already-redacted lines from the in-memory log ring.
 */
function getStderrTail(n) {
    return sidecarLogStore_1.sidecarLogStore.getTail(n);
}
async function getPersistedSidecarLogTail() {
    const [history, tail] = await Promise.all([
        startup_timing_1.startupTiming.readHistory(), sidecarLogStore_1.sidecarLogStore.readTail(SIDECAR_LOG_TAIL_LINES),
    ]);
    const retained = new Set(tail.filter(line => line.startsWith('startup timing ')));
    return history.filter(line => !retained.has(line)).concat(tail);
}
function getSidecarLogDirectory() {
    return sidecarLogStore_1.sidecarLogStore.getDirectory();
}
function broadcastSidecarChanged(row) {
    for (const w of electron_1.BrowserWindow.getAllWindows()) {
        if (!w.isDestroyed())
            w.webContents.send('sidecar:changed', row);
    }
}
/** 后台服务从故障中恢复后广播 `sidecar:changed`，让渲染层重新探测能力、同步授权档位。 */
function broadcastSidecarStatus() {
    const row = getSidecarStatusRow();
    if (row)
        broadcastSidecarChanged(row);
}
/**
 * Stop the running sidecar and start a new one using the previously
 * recorded mode + license token. On success, broadcasts `sidecar:changed`
 * with the fresh `SidecarStatusRow` to every open `BrowserWindow`.
 *
 * Both `stopSidecar` and `startSidecar` enforce their own phase-specific
 * deadlines. Do not wrap the combined operation in a shorter race: a valid
 * graceful stop plus a valid slow startup can legitimately exceed 30 seconds,
 * and racing would leave uncancelled work mutating global state afterward.
 *
 * `reason` is captured for logs/diagnostics only — it does not alter
 * the restart behaviour.
 */
async function restartSidecar(reason) {
    return runSidecarLifecycleTransition(async () => {
        const mode = currentMode;
        const licenseShortToken = currentLicenseToken;
        if (!mode) {
            throw new Error(`cannot restart sidecar (${reason}): sidecar has not been started yet`);
        }
        sidecarLogStore_1.sidecarLogStore.recordMain(`restart requested reason=${reason}`);
        await stopSidecar();
        const next = await startSidecar({ mode, licenseShortToken });
        sidecarLogStore_1.sidecarLogStore.recordMain(`restart completed reason=${reason}`);
        const row = getSidecarStatusRow();
        if (row)
            broadcastSidecarChanged(row);
        return next;
    });
}
