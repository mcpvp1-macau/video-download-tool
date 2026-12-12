"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.migrateLegacyUserData = migrateLegacyUserData;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
/**
 * One-shot migration from pre-rebrand userData directories to the current one.
 *
 * Background: the app was originally shipped with
 *   `productName: DYDownloader`,
 * and later development tooling also used a repository-name-style directory.
 *
 * With the neutral application name, Electron resolves userData to
 *   - macOS:   `~/Library/Application Support/Video Download Tool`
 *   - Windows: `%APPDATA%\Video Download Tool`
 *   - Linux:   `~/.config/Video Download Tool`
 *
 * We copy legacy data from the first existing legacy directory listed below
 * into the target one. This includes the historical migration from `DYDownloader`
 * and legacy local dev directory `douyin-downloader-desktop`.
 *
 * Strategy (safe, idempotent, one-shot):
 *   1. Ask the caller for the new (current) userData path.
 *   2. Compute candidate legacy siblings in the same parent dir.
 *   3. If the new path already exists with content, do nothing.
 *   4. Otherwise, copy the first existing legacy directory and keep legacy
 *      data in place for downgrade compatibility.
 *
 * Called from `main/index.ts` BEFORE any module reads from
 * `app.getPath('userData')` (onboarding, license storage, sidecar config
 * path). Synchronous on purpose: Electron startup is sequential and the
 * userData files are tiny (<1 MB in practice).
 */
/**
 * Default legacy product-name directories used used by earlier development builds.
 */
const LEGACY_PRODUCT_NAMES = ['DYDownloader', 'douyin-downloader-desktop'];
/**
 * @returns a result describing whether a migration was performed so callers
 * can log it. Never throws for the `nothing to migrate` case.
 */
function migrateLegacyUserData(options) {
    const { newUserDataPath, legacyProductNames = LEGACY_PRODUCT_NAMES, fsImpl = node_fs_1.default, } = options;
    // Resolve candidate legacy sibling directories. On every supported platform
    // Electron places the productName-named folder directly inside the
    // platform-specific base (e.g. ~/Library/Application Support on macOS), so
    // swapping the basename is sufficient.
    const parentDir = node_path_1.default.dirname(newUserDataPath);
    const legacyPath = pickLegacyPath(newUserDataPath, parentDir, legacyProductNames, fsImpl);
    // Guard 1: already migrated (or this is a fresh install where the new
    // directory was created by Electron itself on first getPath). Either way,
    // don't touch anything.
    if (fsImpl.existsSync(newUserDataPath) &&
        !isEffectivelyEmpty(newUserDataPath, fsImpl)) {
        return { migrated: false };
    }
    // Guard 2: same directory (degenerate — shouldn't happen in practice but
    // protects against typos in tests/dev overrides).
    if (!legacyPath) {
        return { migrated: false };
    }
    // Perform the copy. `fs.cpSync` with recursive preserves nested
    // license.enc / license.json / config.yml / onboarding.json /
    // shortcut.json / version-policy.cache.json and any sidecar-side files.
    fsImpl.mkdirSync(newUserDataPath, { recursive: true });
    fsImpl.cpSync(legacyPath, newUserDataPath, {
        recursive: true,
        // errorOnExist: false lets us tolerate the edge case where Electron
        // pre-created an empty file under the new path.
        errorOnExist: false,
        force: false,
    });
    return {
        migrated: true,
        fromPath: legacyPath,
        toPath: newUserDataPath,
    };
}
function pickLegacyPath(newUserDataPath, parentDir, legacyProductNames, fsImpl) {
    for (const legacyProductName of legacyProductNames) {
        const candidate = node_path_1.default.join(parentDir, legacyProductName);
        if (node_path_1.default.resolve(candidate) === node_path_1.default.resolve(newUserDataPath)) {
            continue;
        }
        if (!fsImpl.existsSync(candidate)) {
            continue;
        }
        if (!isDirectory(candidate, fsImpl)) {
            continue;
        }
        return candidate;
    }
    return undefined;
}
function isDirectory(dir, fsImpl) {
    try {
        return fsImpl.statSync(dir).isDirectory();
    }
    catch {
        return false;
    }
}
function isEffectivelyEmpty(dir, fsImpl) {
    try {
        const entries = fsImpl.readdirSync(dir);
        return entries.length === 0;
    }
    catch {
        return true;
    }
}
