"use strict";
// Feature: desktop-workflow-polish
// Hidden_Authors_Store — persists which Pinned_Authors_Section author cards
// the user has chosen to hide. Backed by a single JSON file at
// `app.getPath('userData')/pinned-authors.json`.
//
// Design note (Q2, option A): keeping this preference in Electron userData
// instead of sidecar SQLite avoids a schema migration and keeps the sidecar
// history library pure. The disk shape is:
//
//   { "version": 1, "hiddenSecUids": ["MS4wLjABAAAA…", ...] }
//
// Corruption handling: if the file is missing, unreadable, or the JSON is
// malformed / version-mismatched, `read()` returns an empty root and the
// next `writeHidden()` transparently overwrites the file with the default
// shape. See Requirements 5.13 and 5.14.
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.read = read;
exports.writeHidden = writeHidden;
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const SCHEMA_VERSION = 1;
const FILE_NAME = 'pinned-authors.json';
function filePath() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), FILE_NAME);
}
function defaultRoot() {
    return { version: SCHEMA_VERSION, hiddenSecUids: [] };
}
/**
 * Normalises a raw list of sec_uid candidates into the canonical form used
 * on disk and in memory: strings only, non-empty, duplicates removed,
 * original insertion order preserved.
 */
function normaliseSecUids(values) {
    if (!Array.isArray(values))
        return [];
    const seen = new Set();
    const out = [];
    for (const v of values) {
        if (typeof v !== 'string')
            continue;
        if (v.length === 0)
            continue;
        if (seen.has(v))
            continue;
        seen.add(v);
        out.push(v);
    }
    return out;
}
/**
 * Reads the Hidden_Authors_Store file. Returns an empty root when the file
 * is missing, unreadable, malformed, or has a mismatched schema version —
 * the caller does not need to distinguish between "never written" and
 * "corrupt" because `writeHidden()` will heal the file on the next write.
 */
async function read() {
    let raw;
    try {
        raw = await promises_1.default.readFile(filePath(), 'utf8');
    }
    catch {
        return defaultRoot();
    }
    let parsed;
    try {
        parsed = JSON.parse(raw);
    }
    catch {
        return defaultRoot();
    }
    if (typeof parsed !== 'object' ||
        parsed === null ||
        parsed.version !== SCHEMA_VERSION) {
        return defaultRoot();
    }
    const hiddenSecUids = normaliseSecUids(parsed.hiddenSecUids);
    return { version: SCHEMA_VERSION, hiddenSecUids };
}
/**
 * Atomically writes `next` as the new `hiddenSecUids` list. Input is
 * de-duplicated and stripped of non-string / empty entries so the on-disk
 * representation stays canonical. Uses a `.tmp` + rename to avoid leaving a
 * partially-written file on crash.
 */
async function writeHidden(next) {
    try {
        const hiddenSecUids = normaliseSecUids(next);
        const root = {
            version: SCHEMA_VERSION,
            hiddenSecUids,
        };
        const target = filePath();
        const tmp = `${target}.tmp`;
        await promises_1.default.mkdir(node_path_1.default.dirname(target), { recursive: true });
        await promises_1.default.writeFile(tmp, JSON.stringify(root, null, 2), 'utf8');
        await promises_1.default.rename(tmp, target);
        return { ok: true };
    }
    catch (err) {
        return { error: err.message };
    }
}
