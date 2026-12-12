"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerIpc = registerIpc;
const electron_1 = require("electron");
const file_status_1 = require("./file-status");
const data_operation_gate_1 = require("./data-operation-gate");
const service_runtime_status_1 = require("./service-runtime-status");
const data_location_ipc_1 = require("./data-location-ipc");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_os_1 = __importDefault(require("node:os"));
const node_path_1 = __importDefault(require("node:path"));
const sidecar_1 = require("./sidecar");
const login_window_1 = require("./login-window");
const douyin_page_bridge_server_1 = require("./douyin-page-bridge-server");
const sidecarLogStore_1 = require("./stores/sidecarLogStore");
const ipc_1 = require("./license/ipc");
const consent_1 = require("./consent");
const auto_update_1 = require("./auto-update");
const defaults_1 = require("./update/defaults");
const mirror_preference_1 = require("./update/mirror-preference");
const onboarding_1 = require("./onboarding");
const window_theme_1 = require("./window-theme");
const global_shortcut_1 = require("./global-shortcut");
const batch_quit_guard_1 = require("./batch-quit-guard");
const ipc_2 = require("./plugins/ipc");
const youtube_cookies_1 = require("./youtube-cookies");
const ipc_4 = require("./browser-popup/ipc");
const application_links_1 = require("./application-links");
const ipc_5 = require("./x/ipc");
const jobFailuresStore_1 = require("./stores/jobFailuresStore");
const hiddenAuthorsStore_1 = require("./stores/hiddenAuthorsStore");
const safeMediaRoot_1 = require("./stores/safeMediaRoot");
const sidecar_data_dir_1 = require("./sidecar-data-dir");
function broadcast(channel, ...args) {
    for (const w of electron_1.BrowserWindow.getAllWindows()) {
        if (!w.isDestroyed())
            w.webContents.send(channel, ...args);
    }
}
function isSameLocalPath(left, right) {
    const normalize = (value) => {
        const resolved = node_path_1.default.resolve(value);
        return process.platform === 'win32' ? resolved.toLowerCase() : resolved;
    };
    return normalize(left) === normalize(right);
}
function registerIpc() {
    // Block until the sidecar is up so the renderer doesn't race the activator.
    // awaitSidecarReady has its own 60s timeout; if license never activates the
    // renderer is on the activation modal and shouldn't be calling this anyway.
    (0, data_operation_gate_1.handleDataIpc)('sidecar:info', () => (0, sidecar_1.awaitSidecarReady)());
    (0, data_operation_gate_1.handleDataIpc)('login:open', async (event) => {
        const parent = electron_1.BrowserWindow.fromWebContents(event.sender) ?? undefined;
        try {
            return await (0, login_window_1.openLoginWindow)(parent, () => {
                broadcast('cookies:changed');
            });
        }
        catch (err) {
            console.error(err);
            return { completed: false };
        }
    });
    (0, data_operation_gate_1.handleDataIpc)('dialog:instagram-cookies', async (event) => {
        const parent = electron_1.BrowserWindow.fromWebContents(event.sender);
        if (!parent)
            return null;
        const result = await electron_1.dialog.showOpenDialog(parent, {
            properties: ['openFile'], filters: [{ name: 'Cookies', extensions: ['txt'] }],
        });
        return result.canceled ? null : result.filePaths[0] ?? null;
    });
    (0, data_operation_gate_1.handleDataIpc)('dialog:choose-directory', async (event) => {
        const parent = electron_1.BrowserWindow.fromWebContents(event.sender) ?? undefined;
        const res = await electron_1.dialog.showOpenDialog(parent, {
            properties: ['openDirectory', 'createDirectory'],
        });
        const selected = !res.canceled && res.filePaths.length ? res.filePaths[0] : null;
        (0, data_location_ipc_1.rememberDataTarget)(event.sender.id, selected);
        return selected;
    });
    (0, data_operation_gate_1.handleDataIpc)('file:saveDialog', async (event, opts) => {
        if (typeof opts !== 'object' || opts === null) {
            throw new Error('saveDialog opts must be an object');
        }
        const o = opts;
        if (typeof o.defaultName !== 'string') {
            throw new Error('defaultName must be string');
        }
        if (typeof o.content !== 'string') {
            throw new Error('content must be string');
        }
        if (!Array.isArray(o.filters)) {
            throw new Error('filters must be array');
        }
        const parent = electron_1.BrowserWindow.fromWebContents(event.sender) ?? undefined;
        const r = await electron_1.dialog.showSaveDialog(parent, {
            defaultPath: o.defaultName,
            filters: o.filters,
        });
        if (r.canceled || !r.filePath)
            return { cancelled: true };
        await promises_1.default.writeFile(r.filePath, o.content, 'utf-8');
        return { ok: true, path: r.filePath };
    });
    (0, data_operation_gate_1.handleDataIpc)('app:version', () => electron_1.app.getVersion());
    (0, data_operation_gate_1.handleDataIpc)('app:getUpdateStatus', () => (0, auto_update_1.getLatestUpdateStatus)());
    // —— Shell guards (Safe_Media_Root enforcement) ——
    // `shell:showItemInFolder` reveals a file in the OS file manager.
    // `shell:openPath` opens a file/directory with its default application.
    // Both validate the path is non-empty, that a Safe_Media_Root is
    // configured, and that the target lives inside the Safe_Media_Root.
    // Legacy preload bindings (`revealInFinder` / `openPath`) already route
    // here, so the previous `shell:reveal` name is no longer needed.
    async function guardedReveal(p) {
        if (!(0, safeMediaRoot_1.isSafePath)(p))
            return { error: 'invalid-path' };
        const root = await (0, safeMediaRoot_1.getSafeMediaRoot)();
        if (root === null)
            return { error: 'safe-root-unavailable' };
        if (!(0, safeMediaRoot_1.isWithinSafeRoot)(p, root))
            return { error: 'path-outside-safe-root' };
        electron_1.shell.showItemInFolder(p);
        return { ok: true };
    }
    async function guardedOpenPath(p) {
        if (!(0, safeMediaRoot_1.isSafePath)(p))
            return { error: 'invalid-path' };
        if (isSameLocalPath(p, electron_1.app.getPath('userData')) ||
            isSameLocalPath(p, (0, sidecar_data_dir_1.sidecarDataDir)())) {
            const shellError = await electron_1.shell.openPath(p);
            return shellError ? { ok: true, shellError } : { ok: true };
        }
        const root = await (0, safeMediaRoot_1.getSafeMediaRoot)();
        if (root === null)
            return { error: 'safe-root-unavailable' };
        if (!(0, safeMediaRoot_1.isWithinSafeRoot)(p, root))
            return { error: 'path-outside-safe-root' };
        const shellError = await electron_1.shell.openPath(p);
        return shellError ? { ok: true, shellError } : { ok: true };
    }
    (0, data_operation_gate_1.handleDataIpc)('shell:showItemInFolder', (_event, p) => guardedReveal(p));
    (0, data_operation_gate_1.handleDataIpc)('file:statMediaFiles', async (_event, paths) => {
        const root = await (0, safeMediaRoot_1.getSafeMediaRoot)();
        return root ? (0, file_status_1.inspectMediaFiles)(paths, root) : [];
    });
    (0, data_operation_gate_1.handleDataIpc)('shell:openPath', (_event, p) => guardedOpenPath(p));
    // Electron passes --config inside userData, and the backend stores both
    // .cookies.json files beside that config. Return the directory users
    // actually need when they click "打开数据目录"; the Python runtime directory
    // remains separately allow-listed above for diagnostics.
    (0, data_operation_gate_1.handleDataIpc)('app:getDataDir', () => electron_1.app.getPath('userData'));
    // Native chrome (pre-paint background, Windows title-bar overlay) can't be
    // reached by the renderer's CSS tokens, so the renderer pushes its resolved
    // theme here. Also mirrored to disk for the next launch's background colour.
    (0, data_operation_gate_1.handleDataIpc)('window:set-theme', async (event, theme, preference) => {
        if (!(0, window_theme_1.isWindowTheme)(theme))
            return { error: 'invalid theme' };
        const sender = electron_1.BrowserWindow.fromWebContents(event.sender);
        if (sender)
            (0, window_theme_1.applyWindowTheme)(sender, theme);
        await (0, window_theme_1.persistWindowTheme)(theme, preference === 'system' || (0, window_theme_1.isWindowTheme)(preference) ? preference : theme);
        return { ok: true };
    });
    (0, data_operation_gate_1.handleDataIpc)('app:checkForUpdates', async () => {
        try {
            const status = await (0, defaults_1.getUpdateController)().check();
            // 下载中 / 待重启也算「有新版本」，否则手动检查会提示「当前已是最新版本」
            const available = status.phase !== 'idle' && status.phase !== 'error';
            return { available, version: status.version, errorCode: status.errorCode };
        }
        catch (err) {
            console.warn('manual update check failed', err);
            return { available: false, errorCode: (0, auto_update_1.classifyUpdateError)(err) };
        }
    });
    // 应用内更新（spec §8）：只在用户点按钮时由渲染层触发；控制器自己校验当前阶段
    (0, data_operation_gate_1.handleDataIpc)('update:download', () => (0, defaults_1.getUpdateController)().download());
    (0, data_operation_gate_1.handleDataIpc)('update:install', () => (0, defaults_1.getUpdateController)().install());
    (0, data_operation_gate_1.handleDataIpc)('update:cancel', () => (0, defaults_1.getUpdateController)().cancel());
    (0, data_operation_gate_1.handleDataIpc)('update:getMirror', () => (0, mirror_preference_1.readMirrorEnabled)());
    (0, data_operation_gate_1.handleDataIpc)('update:setMirror', async (_event, enabled) => {
        if (typeof enabled !== 'boolean')
            throw new Error('invalid mirror setting');
        await (0, mirror_preference_1.writeMirrorEnabled)(enabled);
        return enabled;
    });
    (0, data_operation_gate_1.handleDataIpc)('clipboard:read', () => {
        try {
            return electron_1.clipboard.readText() ?? '';
        }
        catch {
            return '';
        }
    });
    (0, data_operation_gate_1.handleDataIpc)('clipboard:write', (_event, text) => {
        if (typeof text !== 'string')
            throw new Error('invalid clipboard text');
        electron_1.clipboard.writeText(text);
    });
    (0, data_operation_gate_1.handleDataIpc)('shell:openExternal', (event, url) => (0, application_links_1.openApplicationLink)(electron_1.BrowserWindow.fromWebContents(event.sender), url));
    (0, data_operation_gate_1.handleDataIpc)('cookies:logout', async () => {
        try {
            const info = (0, sidecar_1.getSidecarInfo)();
            const r = await fetch(`http://127.0.0.1:${info.port}/api/v1/cookies`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${info.bearer}`,
                },
                body: JSON.stringify({ cookies: {} }),
            });
            if (!r.ok)
                throw new Error(`logout failed: ${r.status}`);
            (0, douyin_page_bridge_server_1.disposePageBridgeWindow)();
            await (0, login_window_1.clearLoginSession)();
            broadcast('cookies:changed');
            return { ok: true };
        }
        catch (err) {
            return { ok: false, message: String(err) };
        }
    });
    (0, ipc_1.registerLicenseIpc)({
        os: process.platform,
        appVersion: electron_1.app.getVersion(),
        hostname: node_os_1.default.hostname(),
    });
    (0, consent_1.registerConsentIpc)();
    (0, ipc_2.registerPluginIpc)();
    (0, youtube_cookies_1.registerYouTubeCookiesIpc)();
    (0, ipc_5.registerXIpc)();
    (0, ipc_4.registerBrowserPopupIpc)();
    (0, data_operation_gate_1.handleDataIpc)('onboarding:get', () => (0, onboarding_1.getOnboardingState)());
    (0, data_operation_gate_1.handleDataIpc)('onboarding:setCompleted', (_event, completed) => {
        if (typeof completed !== 'boolean') {
            throw new Error('completed must be boolean');
        }
        return (0, onboarding_1.setOnboardingCompleted)(completed);
    });
    (0, data_operation_gate_1.handleDataIpc)('shortcut:getConfig', () => {
        const s = (0, global_shortcut_1.getShortcutState)();
        return {
            enabled: s.enabled,
            combo: (0, global_shortcut_1.humanReadableCombo)(s.combo),
            conflict: s.conflict,
        };
    });
    (0, data_operation_gate_1.handleDataIpc)('shortcut:setEnabled', async (_event, v) => {
        if (typeof v !== 'boolean') {
            throw new Error('enabled must be boolean');
        }
        const s = (0, global_shortcut_1.setShortcutEnabled)(v);
        await (0, global_shortcut_1.persistShortcutEnabled)(v);
        return { ok: true, conflict: s.conflict };
    });
    // Batch_Download_Page quit-confirm bridge (R8.9).
    (0, batch_quit_guard_1.registerBatchQuitGuard)();
    // Job_Failures_Store bridge — cross-session failure list persistence
    // (R2.1, R2.7, R2.14). `writeEntry` internally sanitizes the entry via
    // `sanitizeEntry`, so renderer-supplied extra fields (e.g. `raw_error`)
    // are dropped before reaching disk; no extra assert needed here.
    (0, data_operation_gate_1.handleDataIpc)('failures:persist', async (_event, jobId, entry) => {
        if (typeof jobId !== 'string' || jobId === '') {
            return { error: 'invalid jobId' };
        }
        return await (0, jobFailuresStore_1.writeEntry)(jobId, entry);
    });
    (0, data_operation_gate_1.handleDataIpc)('failures:read', async (_event, jobId) => {
        if (typeof jobId !== 'string' || jobId === '')
            return null;
        return await (0, jobFailuresStore_1.readEntry)(jobId);
    });
    (0, data_operation_gate_1.handleDataIpc)('failures:clear', async () => {
        return await (0, jobFailuresStore_1.clearAll)();
    });
    // —— Diagnostics IPC (status + logs) — Task 2.12 ——
    // R3.4 / R3.6: status must return within 1 s; on error surface
    // `{error: string}` so the renderer can show "未知" placeholders and an
    // inline error without hanging the polling loop.
    // R3.8 / R3.14 / R3.15: logs are redacted before entering the retained
    // files, so no Bearer tokens / cookies / signatures reach the renderer.
    (0, data_operation_gate_1.handleDataIpc)('diagnostics:getSidecarStatus', () => {
        try {
            const row = (0, sidecar_1.getSidecarStatusRow)();
            if (row === null)
                return { error: 'sidecar-unavailable' };
            return row;
        }
        catch (err) {
            return { error: err instanceof Error ? err.message : String(err) };
        }
    });
    (0, data_operation_gate_1.handleDataIpc)('diagnostics:getSidecarLogs', async () => {
        try {
            return { lines: await (0, sidecar_1.getPersistedSidecarLogTail)() };
        }
        catch (err) {
            return { error: err instanceof Error ? err.message : String(err) };
        }
    });
    (0, data_operation_gate_1.handleDataIpc)('diagnostics:openLogDirectory', async () => {
        try {
            const logDirectory = (0, sidecar_1.getSidecarLogDirectory)() ?? node_path_1.default.join(electron_1.app.getPath('userData'), 'logs');
            await promises_1.default.mkdir(logDirectory, { recursive: true });
            const shellError = await electron_1.shell.openPath(logDirectory);
            return shellError ? { ok: true, shellError } : { ok: true };
        }
        catch (err) {
            return { error: err instanceof Error ? err.message : String(err) };
        }
    });
    // —— Diagnostics IPC (network-check + restart) — Task 2.13 ——
    // Q1 option C: Main probes `/api/v1/health` directly (no Bearer) as the
    // `sidecar_health` step so a hung sidecar can't mask the diagnostic; if
    // that step fails, the remaining two steps are marked skipped. Otherwise
    // delegate to the sidecar's `/api/v1/diagnostics/network-check` (which
    // does the proxy + douyin probes) with a 12 s budget.
    (0, data_operation_gate_1.handleDataIpc)('diagnostics:runNetworkCheck', async () => {
        const results = [];
        // Step 1: sidecar_health — Main probes /api/v1/health directly.
        const t0 = Date.now();
        let sidecarOk = false;
        let info = null;
        try {
            info = (0, sidecar_1.getSidecarInfo)();
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 5000);
            try {
                const r = await fetch(`http://127.0.0.1:${info.port}/api/v1/health`, { signal: ctrl.signal });
                if (r.ok) {
                    const body = (await r.json());
                    // Backward-compat: accept both the new `{ok:true, version,
                    // uptime_seconds}` and the legacy `{status:"ok"}` shape so a
                    // rollout mismatch (new Renderer + old sidecar) doesn't trip
                    // a false negative.
                    sidecarOk = body.ok === true || body.status === 'ok';
                    if (!sidecarOk) {
                        results.push({
                            step: 'sidecar_health',
                            ok: false,
                            latency_ms: Date.now() - t0,
                            error: 'health response missing ok / status',
                        });
                    }
                }
                else {
                    results.push({
                        step: 'sidecar_health',
                        ok: false,
                        latency_ms: Date.now() - t0,
                        error: `HTTP ${r.status}`,
                    });
                }
            }
            finally {
                clearTimeout(timer);
            }
            if (sidecarOk) {
                results.push({
                    step: 'sidecar_health',
                    ok: true,
                    latency_ms: Date.now() - t0,
                });
            }
        }
        catch (err) {
            results.push({
                step: 'sidecar_health',
                ok: false,
                latency_ms: Date.now() - t0,
                error: err instanceof Error ? err.message : String(err),
            });
        }
        // Steps 2 & 3: delegate to sidecar, or skip both if sidecar isn't up.
        if (!sidecarOk || !info) {
            for (const step of [
                'proxy_reachable',
                'douyin_reachable',
                'yt_dlp_available',
                'tiktok_reachable',
                'youtube_reachable',
                'gallery_dl_available',
                'x_reachable',
            ]) {
                results.push({
                    step,
                    ok: false,
                    latency_ms: 0,
                    error: 'sidecar 未就绪，已跳过',
                });
            }
            return { results };
        }
        try {
            const ctrl = new AbortController();
            // 后端扩展诊断会顺序检查代理、Douyin(+CDN)、yt-dlp、TikTok
            // 与 YouTube；慢代理最坏约 23s，35s 留余量，避免 Main 先
            // abort 而丢失逐平台诊断信息。
            const timer = setTimeout(() => ctrl.abort(), 35_000);
            try {
                const r = await fetch(`http://127.0.0.1:${info.port}/api/v1/diagnostics/network-check`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${info.bearer}`,
                    },
                    body: JSON.stringify({ include_platforms: true }),
                    signal: ctrl.signal,
                });
                if (!r.ok) {
                    const text = await r.text();
                    results.push({
                        step: 'proxy_reachable',
                        ok: false,
                        latency_ms: 0,
                        error: `sidecar HTTP ${r.status}: ${text.slice(0, 200)}`,
                    });
                    results.push({
                        step: 'douyin_reachable',
                        ok: false,
                        latency_ms: 0,
                        error: `sidecar HTTP ${r.status}`,
                    });
                    for (const step of [
                        'yt_dlp_available',
                        'tiktok_reachable',
                        'youtube_reachable',
                        'gallery_dl_available',
                        'x_reachable',
                    ]) {
                        results.push({
                            step,
                            ok: false,
                            latency_ms: 0,
                            error: `sidecar HTTP ${r.status}`,
                        });
                    }
                }
                else {
                    const body = (await r.json());
                    for (const row of body.results)
                        results.push(row);
                }
            }
            finally {
                clearTimeout(timer);
            }
        }
        catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            results.push({
                step: 'proxy_reachable',
                ok: false,
                latency_ms: 0,
                error: `sidecar check failed: ${msg}`,
            });
            results.push({
                step: 'douyin_reachable',
                ok: false,
                latency_ms: 0,
                error: `sidecar check failed: ${msg}`,
            });
            for (const step of [
                'yt_dlp_available',
                'tiktok_reachable',
                'youtube_reachable',
                'gallery_dl_available',
                'x_reachable',
            ]) {
                results.push({
                    step,
                    ok: false,
                    latency_ms: 0,
                    error: `sidecar check failed: ${msg}`,
                });
            }
        }
        return { results };
    });
    // R4.11 / R4.12 / R4.17: restartSidecar carries its own 30 s outer
    // timeout and broadcasts `sidecar:changed` on success, so all we need
    // here is the success/error envelope the Renderer expects.
    (0, data_operation_gate_1.handleDataIpc)('diagnostics:restartSidecar', async () => {
        try {
            await (0, service_runtime_status_1.restartOrRetryService)(() => (0, sidecar_1.restartSidecar)('user-requested'));
            return { ok: true };
        }
        catch (err) {
            return { error: err instanceof Error ? err.message : String(err) };
        }
    });
    // —— Pinned_Authors IPC — Task 2.14 ——
    // R5.11 / R5.12 / R5.17 / R5.18: read always returns a root (corrupt
    // files heal on next write); setHidden persists a deduplicated list.
    (0, data_operation_gate_1.handleDataIpc)('pinnedAuthors:read', async () => {
        return await (0, hiddenAuthorsStore_1.read)();
    });
    (0, data_operation_gate_1.handleDataIpc)('pinnedAuthors:setHidden', async (_event, next) => {
        if (!Array.isArray(next))
            return { error: 'next must be string[]' };
        return await (0, hiddenAuthorsStore_1.writeHidden)(next);
    });
    // —— Following list fetch via Chromium net stack ——
    // When the Python sidecar's aiohttp client gets blocked by Douyin's
    // anti-bot (empty 200 responses), the renderer can fall back to this
    // IPC handler which uses Electron's `net` module. The `net` module
    // uses Chromium's real TLS fingerprint and the login partition's
    // session cookies, which passes anti-bot checks reliably.
    (0, data_operation_gate_1.handleDataIpc)('following:fetchPage', async (_event, opts) => {
        const loginSession = (0, login_window_1.ensureLoginSessionUserAgent)();
        const o = opts;
        if (!o || typeof o.secUid !== 'string' || !o.secUid) {
            return { error: 'secUid is required' };
        }
        const secUid = o.secUid;
        const maxTime = typeof o.maxTime === 'number' ? o.maxTime : 0;
        const count = typeof o.count === 'number' ? o.count : 20;
        // Build the query params matching Douyin web's following list call
        const params = new URLSearchParams({
            device_platform: 'webapp',
            aid: '6383',
            channel: 'channel_pc_web',
            user_id: secUid,
            sec_user_id: secUid,
            offset: '0',
            min_time: '0',
            max_time: String(maxTime),
            count: String(count),
            source_type: '4',
            gps_access: '0',
            address_book_access: '0',
            is_top: '1',
            version_code: '290100',
            version_name: '29.1.0',
            cookie_enabled: 'true',
            screen_width: '1920',
            screen_height: '1080',
            browser_language: 'zh-CN',
            browser_platform: 'Win32',
            browser_name: 'Chrome',
            browser_online: 'true',
            os_name: 'Windows',
            os_version: '10',
            engine_name: 'Blink',
            pc_client_type: '1',
            platform: 'PC',
        });
        const url = `https://www.douyin.com/aweme/v1/web/user/following/list/?${params.toString()}`;
        try {
            // Use the login session's fetch to ensure we use the partition's
            // cookies and the real Chromium TLS fingerprint. credentials 必须
            // 显式 include:Electron fetch 只有在请求无 Origin 时才把默认的
            // same-origin 改写成 include(未见于文档的实现细节),不显式声明
            // 等于把"是否带登录 cookie"押在上游实现不变上。
            const response = await loginSession.fetch(url, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    Accept: 'application/json, text/plain, */*',
                    Referer: 'https://www.douyin.com/',
                    'Accept-Language': 'zh-CN,zh;q=0.9',
                },
            });
            if (!response.ok) {
                return { error: `HTTP ${response.status}` };
            }
            const text = await response.text();
            if (!text) {
                return { error: 'empty-response' };
            }
            const data = JSON.parse(text);
            return { data };
        }
        catch (err) {
            return { error: err instanceof Error ? err.message : String(err) };
        }
    });
    // —— Self profile fetch via Chromium net stack ——
    // Resolve the logged-in viewer's own profile through the login
    // partition's real browser session. Douyin's server rejects the Python
    // sidecar's aiohttp probe of /aweme/v1/web/user/profile/self/ with
    // status_code 8 ("用户未登录") even for a valid, freshly-logged-in
    // session, because that endpoint validates the browser-session
    // handshake context the aiohttp client cannot reproduce. The same
    // cookies succeed here: `net`'s Chromium TLS fingerprint plus the
    // partition cookies ARE the session Douyin issued the login to.
    //
    // The endpoint identifies the user from session cookies alone (no
    // sec_uid parameter). The renderer shapes the raw `user` dict; this
    // handler only fetches and parses, mirroring `following:fetchPage`.
    (0, data_operation_gate_1.handleDataIpc)('self:fetch', async () => {
        const loginSession = (0, login_window_1.ensureLoginSessionUserAgent)();
        const params = new URLSearchParams({
            device_platform: 'webapp',
            aid: '6383',
            channel: 'channel_pc_web',
            version_code: '290100',
            version_name: '29.1.0',
            cookie_enabled: 'true',
            screen_width: '1920',
            screen_height: '1080',
            browser_language: 'zh-CN',
            browser_platform: 'Win32',
            browser_name: 'Chrome',
            browser_online: 'true',
            os_name: 'Windows',
            os_version: '10',
            engine_name: 'Blink',
            pc_client_type: '1',
            platform: 'PC',
        });
        const url = `https://www.douyin.com/aweme/v1/web/user/profile/self/?${params.toString()}`;
        try {
            // credentials 显式 include,理由同 following:fetchPage。
            const response = await loginSession.fetch(url, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    Accept: 'application/json, text/plain, */*',
                    Referer: 'https://www.douyin.com/',
                    'Accept-Language': 'zh-CN,zh;q=0.9',
                },
            });
            if (!response.ok) {
                sidecarLogStore_1.sidecarLogStore.recordMain(`self:fetch result http=${response.status}`);
                return { error: `HTTP ${response.status}` };
            }
            const text = await response.text();
            if (!text) {
                sidecarLogStore_1.sidecarLogStore.recordMain('self:fetch result http=200 empty-body');
                return { error: 'empty-response' };
            }
            const data = JSON.parse(text);
            // 浏览器路径的判定结果必须落持久日志(不记 cookie/身份值):v0.8.0
            // 排查"登录仍显示未登录"时这条链路零日志,只能靠 sidecar 回退次数反推。
            sidecarLogStore_1.sidecarLogStore.recordMain(`self:fetch result http=${response.status} status_code=${String(data?.status_code ?? '-')} has_sec_uid=${Boolean(data?.user?.sec_uid)}`);
            return { data };
        }
        catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            sidecarLogStore_1.sidecarLogStore.recordMain(`self:fetch error message=${message}`);
            return { error: message };
        }
    });
}
