"use strict";
// Feature: desktop-workflow-polish
// Job_Failures_Store — cross-session persistence of Job failure aweme_id lists.
//
// File path:   app.getPath('userData')/job-failures.json
// Schema:      { version: 1, entries: JobFailuresEntry[] }
//
// Whitelist: we NEVER persist `raw_error` or any field beyond the ones
// explicitly enumerated below (R2.16, Q3 方案 A). A `sanitize*` pass runs on
// every incoming entry so even a malicious/renderer-side extra field is
// dropped before it reaches disk.
//
// LRU: at most MAX_JOBS=20 entries, at most MAX_FAILURES_PER_JOB=500 failures
// per entry. Entries beyond the cap are evicted by oldest `created_at`. An
// entry whose sanitized failures array is empty is DELETED (R2.12 semantics).
//
// Read recovery: ENOENT / JSON parse failures return the default root
// `{version: 1, entries: []}`; the next successful write overwrites the
// corrupted file.
//
// Atomic write: write to `{filePath}.tmp` then `fs.rename` over the real
// file so a crash mid-write can never leave a partially-written JSON.
//
// Validates: Requirements 2.1, 2.3, 2.4, 2.5, 2.6, 2.12, 2.14, 2.16.
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SCHEMA_VERSION = exports.MAX_FAILURES_PER_JOB = exports.MAX_JOBS = void 0;
exports.readRoot = readRoot;
exports.readEntry = readEntry;
exports.writeEntry = writeEntry;
exports.clearAll = clearAll;
const electron_1 = require("electron");
const node_fs_1 = require("node:fs");
const node_path_1 = __importDefault(require("node:path"));
exports.MAX_JOBS = 20;
exports.MAX_FAILURES_PER_JOB = 500;
exports.SCHEMA_VERSION = 1;
function filePath() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), 'job-failures.json');
}
function defaultRoot() {
    return { version: exports.SCHEMA_VERSION, entries: [] };
}
// -------------------------------------------------------------- sanitization
function sanitizeFailedItem(item) {
    if (!item || typeof item !== 'object')
        return null;
    const raw = item;
    if (typeof raw.aweme_id !== 'string' || raw.aweme_id === '')
        return null;
    if (raw.aweme_type !== 'video' && raw.aweme_type !== 'gallery')
        return null;
    const out = {
        aweme_id: raw.aweme_id,
        aweme_type: raw.aweme_type,
    };
    if (typeof raw.url === 'string' && raw.url !== '') {
        out.url = raw.url;
    }
    return out;
}
function sanitizeEntry(jobId, entry) {
    const raw = (entry && typeof entry === 'object' ? entry : {});
    const rawFailures = Array.isArray(raw.failures) ? raw.failures : [];
    const cleaned = [];
    for (const f of rawFailures) {
        const s = sanitizeFailedItem(f);
        if (s !== null)
            cleaned.push(s);
    }
    const truncated = cleaned.length > exports.MAX_FAILURES_PER_JOB;
    const failures = truncated ? cleaned.slice(0, exports.MAX_FAILURES_PER_JOB) : cleaned;
    const createdAt = typeof raw.created_at === 'string' && raw.created_at !== ''
        ? raw.created_at
        : new Date().toISOString();
    const out = {
        job_id: jobId,
        created_at: createdAt,
        source_request: raw.source_request ?? {},
        failures,
    };
    if (truncated)
        out.truncated = true;
    return out;
}
// ------------------------------------------------------------- read / write
async function readRoot() {
    let text;
    try {
        text = await node_fs_1.promises.readFile(filePath(), 'utf8');
    }
    catch {
        // ENOENT or any other read error — return default, next write will replace.
        return defaultRoot();
    }
    try {
        const parsed = JSON.parse(text);
        if (!parsed ||
            typeof parsed !== 'object' ||
            parsed.version !== exports.SCHEMA_VERSION ||
            !Array.isArray(parsed.entries)) {
            return defaultRoot();
        }
        return parsed;
    }
    catch {
        return defaultRoot();
    }
}
async function readEntry(jobId) {
    const root = await readRoot();
    return root.entries.find((e) => e.job_id === jobId) ?? null;
}
async function atomicWriteRoot(root) {
    const target = filePath();
    const tmp = target + '.tmp';
    await node_fs_1.promises.writeFile(tmp, JSON.stringify(root, null, 2), 'utf8');
    await node_fs_1.promises.rename(tmp, target);
}
async function writeEntry(jobId, entry) {
    try {
        const root = await readRoot();
        const sanitized = sanitizeEntry(jobId, entry);
        // Remove any existing entry for this job first (we either replace it or
        // delete it in the empty-failures branch below).
        const withoutJob = root.entries.filter((e) => e.job_id !== jobId);
        let nextEntries;
        if (sanitized.failures.length === 0) {
            // R2.12 — empty failures list deletes the entry.
            nextEntries = withoutJob;
        }
        else {
            // New/updated entry goes to the front; LRU pass below will enforce cap.
            nextEntries = [sanitized, ...withoutJob];
        }
        // Enforce MAX_JOBS — keep the 20 with the newest `created_at`.
        if (nextEntries.length > exports.MAX_JOBS) {
            nextEntries = [...nextEntries]
                .sort((a, b) => (a.created_at < b.created_at ? 1 : a.created_at > b.created_at ? -1 : 0))
                .slice(0, exports.MAX_JOBS);
        }
        await atomicWriteRoot({ version: exports.SCHEMA_VERSION, entries: nextEntries });
        return { ok: true };
    }
    catch (err) {
        return { error: err instanceof Error ? err.message : String(err) };
    }
}
async function clearAll() {
    await atomicWriteRoot(defaultRoot());
    return { ok: true };
}
