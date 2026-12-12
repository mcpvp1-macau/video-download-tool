"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.canSendPromoEvents = canSendPromoEvents;
exports.sendPromoEvent = sendPromoEvent;
exports.startPromoReporter = startPromoReporter;
exports.queuePromoEvent = queuePromoEvent;
exports.stopPromoReporter = stopPromoReporter;
const electron_1 = require("electron");
const node_path_1 = __importDefault(require("node:path"));
const semver_1 = __importDefault(require("semver"));
const recorder_1 = require("../consent/recorder");
const keys_1 = require("../license/keys");
const transport_1 = require("../license/transport");
const sidecarLogStore_1 = require("../stores/sidecarLogStore");
const remote_events_1 = require("./remote-events");
const PRIVACY_VERSION = '4.7.0';
const RETRY_INTERVAL_MS = 30_000;
const REQUEST_TIMEOUT_MS = 3000;
let reporter = null;
let timer;
async function canSendPromoEvents() {
    try {
        const snapshot = await (0, recorder_1.getSnapshot)();
        const version = semver_1.default.valid(snapshot.current?.versions.privacy);
        return !snapshot.needsInitial && !snapshot.needsMajorUpdate
            && version !== null && semver_1.default.gte(version, PRIVACY_VERSION);
    }
    catch {
        return false;
    }
}
async function sendPromoEvent(event) {
    const response = await (0, transport_1.requestWithFallback)(`${(0, keys_1.getApiBaseUrl)()}/v1/promo-events`, {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(event),
    }, { timeoutMs: REQUEST_TIMEOUT_MS });
    const body = response.status === 200 ? await response.json().catch(() => null) : null;
    const ack = body;
    if (response.status === 200 && (!ack || ack.ok !== true || ack.eventId !== event.eventId
        || typeof ack.clientId !== 'string' || !/^promo:[a-f0-9]{64}$/.test(ack.clientId)))
        return { status: 502 };
    const retrySeconds = Number(response.headers.get('retry-after'));
    return { status: response.status, clientId: ack?.clientId,
        retryAfterMs: Number.isFinite(retrySeconds) ? retrySeconds * 1000 : 0 };
}
function getReporter() {
    if (!reporter)
        reporter = new remote_events_1.PromoEventReporter({
            directory: node_path_1.default.join(electron_1.app.getPath('userData'), 'promo'), now: Date.now,
            appVersion: electron_1.app.getVersion(), os: process.platform, consented: canSendPromoEvents, send: sendPromoEvent,
            log: (message) => {
                sidecarLogStore_1.sidecarLogStore.ensureSession(electron_1.app.getPath('userData'), `promo-${Date.now()}-${process.pid}`);
                sidecarLogStore_1.sidecarLogStore.recordMain(message);
            },
        });
    return reporter;
}
function startPromoReporter() {
    if (timer)
        return;
    timer = setInterval(() => { void getReporter().flush(); }, RETRY_INTERVAL_MS);
    timer.unref?.();
    void getReporter().flush();
}
function queuePromoEvent(event) {
    const target = getReporter();
    void target.record(event).then(() => target.flush());
}
async function stopPromoReporter() {
    clearInterval(timer);
    timer = undefined;
    await reporter?.stop();
}
