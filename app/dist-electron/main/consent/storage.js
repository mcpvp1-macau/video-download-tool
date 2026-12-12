"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readState = readState;
exports.writeState = writeState;
const electron_1 = require("electron");
const node_fs_1 = require("node:fs");
const node_path_1 = __importDefault(require("node:path"));
const LEGACY_ENC_FILE = 'consent.bin';
const PLAIN_FILE = 'consent.json';
const EMPTY = {
    initialAccepted: null,
    pending: [],
};
function paths() {
    const dir = electron_1.app.getPath('userData');
    return {
        legacy: node_path_1.default.join(dir, LEGACY_ENC_FILE),
        plain: node_path_1.default.join(dir, PLAIN_FILE),
    };
}
/**
 * Consent state is legal bookkeeping, not a secret, so it lives in plain JSON
 * (0600). It used to go through safeStorage, which made macOS pop a Keychain
 * password prompt on installs whose code signature no longer matches the
 * Keychain item's ACL. Installs from that era still have consent.bin — read it
 * once, rewrite it as JSON, then drop it.
 */
async function readState() {
    const { plain } = paths();
    try {
        return { ...EMPTY, ...JSON.parse(await node_fs_1.promises.readFile(plain, 'utf8')) };
    }
    catch (e) {
        if (e.code !== 'ENOENT')
            return { ...EMPTY };
    }
    return migrateLegacyState();
}
async function writeState(state) {
    const { plain } = paths();
    await node_fs_1.promises.writeFile(plain, JSON.stringify(state), { mode: 0o600 });
}
/**
 * Only reached when consent.json is absent, so a fresh install never touches
 * the Keychain. The legacy file is kept whenever decryption fails: losing it
 * would silently drop pending consent uploads, which are legal evidence.
 */
async function migrateLegacyState() {
    const { legacy } = paths();
    let state;
    try {
        const buf = await node_fs_1.promises.readFile(legacy);
        if (!electron_1.safeStorage.isEncryptionAvailable())
            return { ...EMPTY };
        state = { ...EMPTY, ...JSON.parse(electron_1.safeStorage.decryptString(buf)) };
    }
    catch {
        return { ...EMPTY };
    }
    await writeState(state);
    try {
        await node_fs_1.promises.unlink(legacy);
    }
    catch {
        // Best effort: the plain file now wins on every later read.
    }
    return state;
}
