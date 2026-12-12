"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.waitForPendingConsentUploads = waitForPendingConsentUploads;
exports.getSnapshot = getSnapshot;
exports.recordInitial = recordInitial;
exports.recordFeatureGate = recordFeatureGate;
exports.retryPendingOnStartup = retryPendingOnStartup;
const electron_1 = require("electron");
const node_os_1 = __importDefault(require("node:os"));
const node_crypto_1 = require("node:crypto");
const sha256_1 = require("@noble/hashes/sha256");
const fingerprint_1 = require("../license/fingerprint");
const keys_1 = require("../license/keys");
const storage_1 = require("./storage");
const versions_1 = require("./versions");
function bytesToHex(bytes) {
    return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}
/**
 * Promise chain that forces every consent-storage operation to run
 * sequentially. Without this, two near-simultaneous calls (e.g. the
 * initial EulaGate accept landing at the same millisecond as the
 * watermark feature-gate accept) can both `readState` an empty pending
 * queue, then both `writeState` with only their own payload appended,
 * silently dropping one of the records.
 *
 * The chain swallows errors before chaining so a thrown call doesn't
 * poison every subsequent call.
 */
let consentChain = Promise.resolve();
function serialize(fn) {
    const next = consentChain.then(fn, fn);
    // Keep the chain alive even if `fn` throws — every caller still gets
    // its own rejection via the returned promise.
    consentChain = next.catch(() => { });
    return next;
}
async function deviceFpHash() {
    const fp = await (0, fingerprint_1.generateDeviceId)();
    return bytesToHex((0, sha256_1.sha256)(new TextEncoder().encode(fp.rawFingerprint)));
}
function osVersionString() {
    // e.g. "darwin 24.6.0" or "win32 10.0.22631"
    return `${process.platform} ${node_os_1.default.release()}`;
}
function appVersionString() {
    try {
        return electron_1.app.getVersion();
    }
    catch {
        return process.env.npm_package_version ?? '0.0.0';
    }
}
function appLocale() {
    // BCP 47 allows tags up to 70 chars (e.g.
    // `de-DE-1996-u-co-phonebk-nu-latn`). The license backend caps `locale` at
    // 16 chars, and a longer value would silently 400 the consent post. We only need the
    // language + region for forensic purposes, so collapse to the first
    // two BCP 47 subtags.
    try {
        const raw = electron_1.app.getLocale();
        if (!raw)
            return undefined;
        const parts = raw.split('-').slice(0, 2);
        const trimmed = parts.join('-');
        return trimmed.slice(0, 16) || undefined;
    }
    catch {
        return undefined;
    }
}
/**
 * Best-effort upload to the worker. Failures don't throw; the caller
 * decides whether to keep the payload in the pending queue.
 */
async function uploadOnce(payload) {
    try {
        const url = `${(0, keys_1.getApiBaseUrl)()}/v1/consent`;
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 10_000);
        let resp;
        try {
            resp = await fetch(url, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(payload),
                signal: ctrl.signal,
            });
        }
        finally {
            clearTimeout(timer);
        }
        return resp.ok;
    }
    catch {
        return false;
    }
}
async function uploadQueuedPayload(payload) {
    const uploaded = await uploadOnce(payload);
    if (!uploaded)
        return;
    await serialize(async () => {
        const after = await (0, storage_1.readState)();
        await (0, storage_1.writeState)({
            ...after,
            pending: after.pending.filter((p) => p.consentId !== payload.consentId),
        });
    });
}
const pendingConsentUploads = new Set();
function queueConsentUpload(payload) {
    const task = uploadQueuedPayload(payload).catch(() => { });
    pendingConsentUploads.add(task);
    void task.finally(() => pendingConsentUploads.delete(task));
}
/** Lets shutdown paths and tests wait for already-started best-effort uploads. */
async function waitForPendingConsentUploads() {
    await Promise.allSettled([...pendingConsentUploads]);
}
function isVersionMismatch(current, target) {
    if (!current)
        return true;
    return (current.versions.eula !== target.eula ||
        current.versions.privacy !== target.privacy ||
        current.versions.disclaimer !== target.disclaimer);
}
async function getSnapshot() {
    const state = await (0, storage_1.readState)();
    const needsInitial = state.initialAccepted === null;
    const needsMajorUpdate = state.initialAccepted !== null && isVersionMismatch(state.initialAccepted, versions_1.CURRENT_VERSIONS);
    return {
        needsInitial,
        needsMajorUpdate,
        current: state.initialAccepted,
        currentVersions: versions_1.CURRENT_VERSIONS,
    };
}
/**
 * Record the first-launch (or post-MAJOR-bump) consent. When accepted, the
 * renderer is unblocked. Network failure during upload is non-fatal — the
 * acceptance is still considered locally valid, and the payload sits in
 * the pending queue until a future flush succeeds.
 *
 * All state-mutating work runs inside `serialize()` so concurrent calls
 * can't lose pending entries via read-modify-write races.
 */
async function recordInitial(params) {
    const fp = await deviceFpHash();
    const ts = Date.now();
    const payload = await serialize(async () => {
        const state = await (0, storage_1.readState)();
        const consentType = state.initialAccepted === null ? 'initial' : 'major_update';
        const p = {
            consentId: (0, node_crypto_1.randomUUID)(),
            deviceFpHash: fp,
            consentType,
            eulaVersion: versions_1.CURRENT_VERSIONS.eula,
            privacyVersion: versions_1.CURRENT_VERSIONS.privacy,
            disclaimerVersion: versions_1.CURRENT_VERSIONS.disclaimer,
            consentAction: params.action,
            clientTs: ts,
            appVersion: appVersionString(),
            osVersion: osVersionString(),
            locale: appLocale(),
        };
        // Persist acceptance locally BEFORE attempting upload so that a
        // network failure doesn't force the user through EulaGate again.
        if (params.action === 'accepted') {
            const accepted = {
                consentId: p.consentId,
                consentType,
                versions: versions_1.CURRENT_VERSIONS,
                acceptedAt: p.clientTs,
            };
            await (0, storage_1.writeState)({
                initialAccepted: accepted,
                pending: [...state.pending, p],
            });
        }
        else {
            // rejected: don't store as accepted, but still try to keep the
            // audit trail by enqueueing the payload.
            await (0, storage_1.writeState)({
                ...state,
                pending: [...state.pending, p],
            });
        }
        return p;
    });
    // Local acceptance is the UI gate. Remote audit upload is best-effort and
    // must not hold the user behind a network timeout after local persistence.
    queueConsentUpload(payload);
    return { ok: true, consentId: payload.consentId, uploaded: false };
}
async function recordFeatureGate(params) {
    const featureTargetHash = params.target
        ? (0, node_crypto_1.createHash)('sha256').update(params.target).digest('hex')
        : undefined;
    const fp = await deviceFpHash();
    const payload = {
        consentId: (0, node_crypto_1.randomUUID)(),
        deviceFpHash: fp,
        consentType: 'feature_gate',
        eulaVersion: versions_1.CURRENT_VERSIONS.eula,
        privacyVersion: versions_1.CURRENT_VERSIONS.privacy,
        disclaimerVersion: versions_1.CURRENT_VERSIONS.disclaimer,
        featureGate: params.feature,
        featureTargetHash,
        consentAction: params.action,
        clientTs: Date.now(),
        appVersion: appVersionString(),
        osVersion: osVersionString(),
        locale: appLocale(),
    };
    await serialize(async () => {
        const state = await (0, storage_1.readState)();
        await (0, storage_1.writeState)({ ...state, pending: [...state.pending, payload] });
    });
    // The local audit queue is the UI gate. Upload is best-effort so a black-hole
    // network cannot hold a legitimate download behind the 10-second timeout.
    queueConsentUpload(payload);
    return { ok: true, consentId: payload.consentId, uploaded: false };
}
/**
 * Called on app start to retry pending payloads from prior sessions.
 * Safe to call repeatedly — uploadOnce is idempotent on the server via
 * consent_id UNIQUE constraint. Only the short snapshot/reconcile storage
 * phases are serialized; slow network retries never block a new local
 * acceptance from being persisted.
 */
async function retryPendingOnStartup() {
    const pending = await serialize(async () => [...(await (0, storage_1.readState)()).pending]);
    if (pending.length === 0)
        return;
    const uploadedIds = new Set();
    for (const payload of pending) {
        if (await uploadOnce(payload))
            uploadedIds.add(payload.consentId);
    }
    if (uploadedIds.size === 0)
        return;
    await serialize(async () => {
        const current = await (0, storage_1.readState)();
        await (0, storage_1.writeState)({
            ...current,
            pending: current.pending.filter((payload) => !uploadedIds.has(payload.consentId)),
        });
    });
}
