"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSafeMediaRoot = getSafeMediaRoot;
exports.isWithinSafeRoot = isWithinSafeRoot;
exports.isSafePath = isSafePath;
const node_path_1 = __importDefault(require("node:path"));
const sidecar_1 = require("../sidecar");
/**
 * Read the current save path from the sidecar's settings endpoint and
 * normalize it to an absolute path. Returns null on any failure or when
 * the path is empty/invalid.
 *
 * We re-read every call rather than caching because the user may change
 * the save directory mid-session; R6.8 requires the check to reflect
 * current config.
 */
async function getSafeMediaRoot() {
    try {
        const info = (0, sidecar_1.getSidecarInfo)();
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 2000);
        try {
            const r = await fetch(`http://127.0.0.1:${info.port}/api/v1/settings`, {
                headers: { Authorization: `Bearer ${info.bearer}` },
                signal: controller.signal,
            });
            if (!r.ok)
                return null;
            const body = (await r.json());
            const raw = typeof body.path === 'string' ? body.path : '';
            if (!raw)
                return null;
            if (raw.includes('\0'))
                return null; // reject null bytes
            return node_path_1.default.resolve(raw);
        }
        finally {
            clearTimeout(timer);
        }
    }
    catch {
        return null;
    }
}
/**
 * True iff `filePath` normalized is either equal to `root` or a descendant.
 * Guards against `..`, cross-drive paths (Windows), and null-byte injection.
 */
function isWithinSafeRoot(filePath, root) {
    if (typeof filePath !== 'string' || filePath.length === 0)
        return false;
    if (filePath.includes('\0'))
        return false;
    if (typeof root !== 'string' || root.length === 0)
        return false;
    const absFile = node_path_1.default.resolve(filePath);
    const absRoot = node_path_1.default.resolve(root);
    const rel = node_path_1.default.relative(absRoot, absFile);
    if (rel === '')
        return true; // equal to root
    if (rel.startsWith('..'))
        return false; // escape
    if (node_path_1.default.isAbsolute(rel))
        return false; // cross-drive on Windows
    return true;
}
/**
 * Coarse pre-check on path shape — reject obviously unsafe values before
 * any IPC or filesystem call. Used by shell:* IPC handlers.
 */
function isSafePath(p) {
    return typeof p === 'string' && p.length > 0 && !p.includes('\0');
}
