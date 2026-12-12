"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadPersistedEnabled = loadPersistedEnabled;
exports.persistShortcutEnabled = persistShortcutEnabled;
exports.humanReadableCombo = humanReadableCombo;
exports.initGlobalShortcut = initGlobalShortcut;
exports.setGlobalShortcutWindow = setGlobalShortcutWindow;
exports.getShortcutState = getShortcutState;
exports.setShortcutEnabled = setShortcutEnabled;
const e2e_background_1 = require("./e2e-background");
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const DEFAULT_COMBO = 'CommandOrControl+Shift+V';
const state = {
    enabled: true,
    combo: DEFAULT_COMBO,
    conflict: false,
};
let mainWinRef = null;
let willQuitRegistered = false;
/**
 * Persisted shortcut configuration lives at `<userData>/shortcut.json` so
 * user toggles survive app restarts (Task 3.5 / R15.6). The shape mirrors
 * `onboarding.ts` — a tiny JSON object that degrades safely when missing
 * or malformed.
 */
function shortcutFile() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), 'shortcut.json');
}
/**
 * Read the persisted `enabled` flag. Any failure (missing file, invalid
 * JSON, unexpected shape) falls back to `true` so a corrupt file never
 * strands the user with a permanently-off shortcut.
 */
async function loadPersistedEnabled() {
    try {
        const raw = await promises_1.default.readFile(shortcutFile(), 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed !== null &&
            typeof parsed === 'object' &&
            typeof parsed.enabled === 'boolean') {
            return parsed.enabled;
        }
        return true;
    }
    catch {
        return true;
    }
}
/**
 * Write the persisted `enabled` flag. Creates the parent directory if
 * needed so a fresh userData folder on first launch still works.
 */
async function persistShortcutEnabled(enabled) {
    const filePath = shortcutFile();
    await promises_1.default.mkdir(node_path_1.default.dirname(filePath), { recursive: true });
    await promises_1.default.writeFile(filePath, JSON.stringify({ enabled }), 'utf-8');
}
/**
 * Translate an Electron accelerator string into a user-facing display
 * string (R15.6). On macOS we use the familiar ⌘⇧⌥⌃ symbols concatenated
 * with the key name; on other platforms we join with `+` and use
 * readable names. Consumed by the `shortcut:getConfig` IPC handler.
 */
function humanReadableCombo(combo) {
    const isMac = process.platform === 'darwin';
    return combo
        .split('+')
        .map((part) => {
        if (part === 'CommandOrControl')
            return isMac ? '⌘' : 'Ctrl+';
        if (part === 'Command' || part === 'Cmd')
            return '⌘';
        if (part === 'Control' || part === 'Ctrl')
            return isMac ? '⌃' : 'Ctrl+';
        if (part === 'Shift')
            return isMac ? '⇧' : 'Shift+';
        if (part === 'Alt')
            return isMac ? '⌥' : 'Alt+';
        if (part === 'Option')
            return '⌥';
        if (part === 'Super' || part === 'Meta')
            return isMac ? '⌘' : 'Win+';
        return part;
    })
        .join('')
        .replace(/\+\+/g, '+');
}
/**
 * Initialize the global shortcut subsystem. Must be invoked from
 * `desktop/src/main/index.ts` after the main BrowserWindow is created. See
 * design §13 and requirements R15.1 / R15.10.
 *
 * Async because we load the persisted `enabled` flag from disk before
 * attempting registration; that way a user who previously disabled the
 * shortcut does not see it briefly register on every launch.
 */
async function initGlobalShortcut(mainWin) {
    mainWinRef = mainWin;
    state.enabled = await loadPersistedEnabled();
    if (!willQuitRegistered) {
        electron_1.app.on('will-quit', () => {
            electron_1.globalShortcut.unregisterAll();
        });
        willQuitRegistered = true;
    }
    tryRegister();
}
/** 主窗口关掉后重开时换绑快捷键要唤起的窗口；快捷键本身已注册，不重复注册（重复注册会被当成冲突）。 */
function setGlobalShortcutWindow(mainWin) {
    mainWinRef = mainWin;
}
function tryRegister() {
    if (!state.enabled || (0, e2e_background_1.backgroundE2E)()) {
        state.conflict = false;
        return;
    }
    const ok = electron_1.globalShortcut.register(state.combo, onShortcut);
    state.conflict = !ok;
}
function onShortcut() {
    const win = mainWinRef;
    if (!win || win.isDestroyed())
        return;
    if (win.isMinimized())
        win.restore();
    win.show();
    win.focus();
    let text = '';
    try {
        text = electron_1.clipboard.readText() ?? '';
    }
    catch {
        text = '';
    }
    if (text.length > 10_000)
        text = text.slice(0, 10_000);
    win.webContents.send('shortcut:triggered', { clipboard: text });
}
/**
 * Snapshot of the current shortcut state. Used by Task 3.5's
 * `shortcut:getConfig` IPC handler.
 */
function getShortcutState() {
    return { ...state };
}
/**
 * Enable or disable the shortcut. When enabling, attempt registration and
 * update `conflict`. When disabling, unregister and clear `conflict`. Used
 * by Task 3.5's `shortcut:setEnabled` IPC handler.
 */
function setShortcutEnabled(enabled) {
    state.enabled = enabled;
    if (enabled) {
        tryRegister();
    }
    else {
        electron_1.globalShortcut.unregister(state.combo);
        state.conflict = false;
    }
    return { ...state };
}
