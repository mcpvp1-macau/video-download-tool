"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const api = {
    getSidecarInfo: () => electron_1.ipcRenderer.invoke('sidecar:info'),
    openLoginWindow: () => electron_1.ipcRenderer.invoke('login:open'),
    onCookiesChanged: (cb) => {
        const handler = () => cb();
        electron_1.ipcRenderer.on('cookies:changed', handler);
        return () => electron_1.ipcRenderer.off('cookies:changed', handler);
    },
    chooseInstagramCookies: () => electron_1.ipcRenderer.invoke('dialog:instagram-cookies'),
    chooseDirectory: () => electron_1.ipcRenderer.invoke('dialog:choose-directory'),
    getAppVersion: () => electron_1.ipcRenderer.invoke('app:version'),
    // Backward-compat: delegate legacy `revealInFinder` to the new
    // Safe_Media_Root-guarded `shell:showItemInFolder` IPC. Old callers keep
    // their `Promise<void>` signature: resolve on {ok:true}, throw on {error}.
    revealInFinder: async (p) => {
        const res = (await electron_1.ipcRenderer.invoke('shell:showItemInFolder', p));
        if ('error' in res) {
            throw new Error(`shell:showItemInFolder: ${res.error}`);
        }
    },
    // Backward-compat: delegate legacy `openPath` to the new guarded
    // `shell:openPath` IPC. Old callers keep their `Promise<string>`
    // signature (the shell error string on success, or '' if no error);
    // guard errors are surfaced as thrown exceptions.
    openPath: async (p) => {
        const res = (await electron_1.ipcRenderer.invoke('shell:openPath', p));
        if ('error' in res) {
            throw new Error(`shell:openPath: ${res.error}`);
        }
        return res.shellError ?? '';
    },
    getDataDir: () => electron_1.ipcRenderer.invoke('app:getDataDir'),
    getDataLocation: () => electron_1.ipcRenderer.invoke('app:getDataLocation'),
    relocateData: (targetDir) => electron_1.ipcRenderer.invoke('app:relocateData', targetDir),
    checkForUpdates: () => electron_1.ipcRenderer.invoke('app:checkForUpdates'),
    getUpdateStatus: () => electron_1.ipcRenderer.invoke('app:getUpdateStatus'),
    downloadUpdate: () => electron_1.ipcRenderer.invoke('update:download'),
    installUpdate: () => electron_1.ipcRenderer.invoke('update:install'),
    cancelUpdate: () => electron_1.ipcRenderer.invoke('update:cancel'),
    getUpdateMirror: () => electron_1.ipcRenderer.invoke('update:getMirror'),
    setUpdateMirror: (enabled) => electron_1.ipcRenderer.invoke('update:setMirror', enabled),
    readClipboard: () => electron_1.ipcRenderer.invoke('clipboard:read'),
    writeClipboard: (text) => electron_1.ipcRenderer.invoke('clipboard:write', text),
    logout: () => electron_1.ipcRenderer.invoke('cookies:logout'),
    openExternal: (url) => electron_1.ipcRenderer.invoke('shell:openExternal', url),
    getOnboardingState: () => electron_1.ipcRenderer.invoke('onboarding:get'),
    setOnboardingCompleted: (completed) => electron_1.ipcRenderer.invoke('onboarding:setCompleted', completed),
    statMediaFiles: (paths) => electron_1.ipcRenderer.invoke('file:statMediaFiles', paths),
    setWindowTheme: (theme, preference) => electron_1.ipcRenderer.invoke('window:set-theme', theme, preference),
    saveDialog: (opts) => electron_1.ipcRenderer.invoke('file:saveDialog', opts),
    getShortcutConfig: () => electron_1.ipcRenderer.invoke('shortcut:getConfig'),
    setShortcutEnabled: (enabled) => electron_1.ipcRenderer.invoke('shortcut:setEnabled', enabled),
    onShortcutTriggered: (cb) => {
        const handler = (_e, payload) => cb(payload);
        electron_1.ipcRenderer.on('shortcut:triggered', handler);
        return () => electron_1.ipcRenderer.off('shortcut:triggered', handler);
    },
    onUpdateStatus: (cb) => {
        const handler = (_e, status) => cb(status);
        electron_1.ipcRenderer.on('update:status', handler);
        return () => electron_1.ipcRenderer.off('update:status', handler);
    },
    setBatchActive: (active) => {
        electron_1.ipcRenderer.send('batch:setActive', active);
    },
    license: {
        getStatus: () => electron_1.ipcRenderer.invoke('license:getStatus'),
        activate: (licenseKey) => electron_1.ipcRenderer.invoke('license:activate', licenseKey),
        deactivate: (licenseKey) => electron_1.ipcRenderer.invoke('license:deactivate', licenseKey),
        listDevices: (licenseKey) => electron_1.ipcRenderer.invoke('license:listDevices', licenseKey),
        refresh: (trigger) => (trigger === 'background' ? electron_1.ipcRenderer.invoke('license:refresh', trigger)
            : electron_1.ipcRenderer.invoke('license:refresh')),
        retryStorage: () => electron_1.ipcRenderer.invoke('license:retryStorage'),
        getServerNotice: () => electron_1.ipcRenderer.invoke('license:getServerNotice'),
        onStatus: (cb) => {
            const handler = (_e, state) => cb(state);
            electron_1.ipcRenderer.on('license:status', handler);
            return () => electron_1.ipcRenderer.removeListener('license:status', handler);
        },
        onServerNotice: (cb) => {
            const handler = (_e, notice) => cb(notice);
            electron_1.ipcRenderer.on('license:serverNotice', handler);
            return () => electron_1.ipcRenderer.removeListener('license:serverNotice', handler);
        },
    },
    runtime: {
        getProUnavailable: () => electron_1.ipcRenderer.invoke('runtime:getProUnavailable'),
        onProUnavailable: (cb) => {
            const handler = (_e, status) => cb(status);
            electron_1.ipcRenderer.on('runtime:proUnavailable', handler);
            return () => electron_1.ipcRenderer.removeListener('runtime:proUnavailable', handler);
        },
        getServiceUnavailable: () => electron_1.ipcRenderer.invoke('runtime:getServiceUnavailable'),
        onServiceUnavailable: (cb) => {
            const handler = (_e, status) => cb(status);
            electron_1.ipcRenderer.on('runtime:serviceUnavailable', handler);
            return () => electron_1.ipcRenderer.removeListener('runtime:serviceUnavailable', handler);
        },
        retryService: () => electron_1.ipcRenderer.invoke('runtime:retryService'),
    },
    browserPopup: {
        getState: () => electron_1.ipcRenderer.invoke('browserPopup:getState'),
        setBounds: (rect) => electron_1.ipcRenderer.send('browserPopup:setBounds', rect),
        close: () => electron_1.ipcRenderer.invoke('browserPopup:close'),
        back: () => electron_1.ipcRenderer.invoke('browserPopup:back'),
        reload: () => electron_1.ipcRenderer.invoke('browserPopup:reload'),
        openExternal: () => electron_1.ipcRenderer.invoke('browserPopup:openExternal'),
        onState: (cb) => {
            const handler = (_e, state) => cb(state);
            electron_1.ipcRenderer.on('browserPopup:state', handler);
            return () => electron_1.ipcRenderer.removeListener('browserPopup:state', handler);
        },
    },
    // ——————————————————————————————————————————————————————————————————
    // desktop-workflow-polish additions (R2–R6)
    // ——————————————————————————————————————————————————————————————————
    persistJobFailures: (jobId, entry) => electron_1.ipcRenderer.invoke('failures:persist', jobId, entry),
    readJobFailures: (jobId) => electron_1.ipcRenderer.invoke('failures:read', jobId),
    clearJobFailures: () => electron_1.ipcRenderer.invoke('failures:clear'),
    diagnostics: {
        getSidecarStatus: () => electron_1.ipcRenderer.invoke('diagnostics:getSidecarStatus'),
        getSidecarLogs: () => electron_1.ipcRenderer.invoke('diagnostics:getSidecarLogs'),
        openLogDirectory: () => electron_1.ipcRenderer.invoke('diagnostics:openLogDirectory'),
        runNetworkCheck: () => electron_1.ipcRenderer.invoke('diagnostics:runNetworkCheck'),
        restartSidecar: () => electron_1.ipcRenderer.invoke('diagnostics:restartSidecar'),
    },
    shell: {
        showItemInFolder: (filePath) => electron_1.ipcRenderer.invoke('shell:showItemInFolder', filePath),
        openPath: (filePath) => electron_1.ipcRenderer.invoke('shell:openPath', filePath),
    },
    pinnedAuthors: {
        readHidden: () => electron_1.ipcRenderer.invoke('pinnedAuthors:read'),
        setHidden: (next) => electron_1.ipcRenderer.invoke('pinnedAuthors:setHidden', next),
    },
    onSidecarChanged: (cb) => {
        const handler = (_e, next) => cb(next);
        electron_1.ipcRenderer.on('sidecar:changed', handler);
        return () => electron_1.ipcRenderer.off('sidecar:changed', handler);
    },
    consent: {
        getSnapshot: () => electron_1.ipcRenderer.invoke('consent:getSnapshot'),
        recordInitial: (action) => electron_1.ipcRenderer.invoke('consent:recordInitial', action),
        recordFeatureGate: (params) => electron_1.ipcRenderer.invoke('consent:recordFeatureGate', params),
    },
    plugins: {
        getSnapshot: () => electron_1.ipcRenderer.invoke('plugins:getSnapshot'),
        assertPlatformAccess: (platform) => electron_1.ipcRenderer.invoke('plugins:assertPlatformAccess', platform),
        acquireYtDlp: () => electron_1.ipcRenderer.invoke('plugins:acquire'),
        importYtDlp: () => electron_1.ipcRenderer.invoke('plugins:import'),
        openYtDlpDownload: () => electron_1.ipcRenderer.invoke('plugins:openDownload'),
        setPanelOpen: (platform, open) => electron_1.ipcRenderer.invoke('plugins:setPanelOpen', platform, open),
        enableYtDlp: () => electron_1.ipcRenderer.invoke('plugins:enable'),
        disableYtDlp: () => electron_1.ipcRenderer.invoke('plugins:disable'),
        removeYtDlpArtifacts: () => electron_1.ipcRenderer.invoke('plugins:removeArtifacts'),
        openArtifactsDirectory: () => electron_1.ipcRenderer.invoke('plugins:openDirectory'),
        onChanged: (callback) => {
            const handler = (_event, snapshot) => callback(snapshot);
            electron_1.ipcRenderer.on('plugins:changed', handler);
            return () => electron_1.ipcRenderer.off('plugins:changed', handler);
        },
        onProgress: (callback) => {
            const handler = (_event, phase) => callback(phase);
            electron_1.ipcRenderer.on('plugins:progress', handler);
            return () => electron_1.ipcRenderer.off('plugins:progress', handler);
        },
    },
    youtubeCookies: {
        openLogin: () => electron_1.ipcRenderer.invoke('youtube-cookies:openLogin'),
        openExtensionPage: () => electron_1.ipcRenderer.invoke('youtube-cookies:openExtension'),
        openRobotsPage: () => electron_1.ipcRenderer.invoke('youtube-cookies:openRobots'),
        importFile: () => electron_1.ipcRenderer.invoke('youtube-cookies:import'),
        commitImport: (transactionId) => electron_1.ipcRenderer.invoke('youtube-cookies:commitImport', transactionId),
        rollbackImport: (transactionId) => electron_1.ipcRenderer.invoke('youtube-cookies:rollbackImport', transactionId),
        removeManagedFile: () => electron_1.ipcRenderer.invoke('youtube-cookies:removeManaged'),
    },
    x: {
        getSnapshot: () => electron_1.ipcRenderer.invoke('x:getSnapshot'),
        assertAccess: () => electron_1.ipcRenderer.invoke('x:assertAccess'),
        setPanelOpen: (open) => electron_1.ipcRenderer.invoke('x:setPanelOpen', open),
        getSettings: () => electron_1.ipcRenderer.invoke('x:getSettings'),
        listBrowserCandidates: () => electron_1.ipcRenderer.invoke('x:listBrowserCandidates'),
        updateSettings: (patch) => electron_1.ipcRenderer.invoke('x:updateSettings', patch),
        importCookies: () => electron_1.ipcRenderer.invoke('x-cookies:import'),
        commitCookiesImport: (transactionId) => electron_1.ipcRenderer.invoke('x-cookies:commitImport', transactionId),
        rollbackCookiesImport: (transactionId) => electron_1.ipcRenderer.invoke('x-cookies:rollbackImport', transactionId),
        removeManagedCookies: () => electron_1.ipcRenderer.invoke('x-cookies:removeManaged'),
        onChanged: (callback) => {
            const handler = (_event, snapshot) => callback(snapshot);
            electron_1.ipcRenderer.on('x:changed', handler);
            return () => electron_1.ipcRenderer.off('x:changed', handler);
        },
    },
    // —— Following list fetch via Chromium net stack ——
    // Fallback for when the Python sidecar's aiohttp gets blocked by
    // Douyin's anti-bot (empty 200). Uses Electron's net module with the
    // login session's real browser TLS fingerprint.
    fetchFollowingPage: (opts) => electron_1.ipcRenderer.invoke('following:fetchPage', opts),
    // —— Self profile via Chromium net stack ——
    // Resolve the logged-in viewer's own profile (sec_uid + identity)
    // through the login partition's real browser session. Douyin rejects
    // the sidecar's aiohttp probe of /profile/self/ with status_code 8
    // even for a valid session; the real session passes.
    fetchSelfProfile: () => electron_1.ipcRenderer.invoke('self:fetch'),
};
electron_1.contextBridge.exposeInMainWorld('api', api);
