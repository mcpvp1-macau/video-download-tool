"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromoEventReporter = void 0;
const node_crypto_1 = require("node:crypto");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const promo_1 = require("../../shared/promo");
const MAX_EVENTS = 200;
const MAX_FILE_BYTES = 128 * 1024;
const MAX_AGE_MS = 7 * 86_400_000;
const RETRY_MS = 30_000;
const MAX_RETRY_MS = 10 * 60_000;
const MAX_SEND_PER_FLUSH = 20;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const RESULT = new Set(['opened', 'invalid_id', 'not_found', 'open_failed']);
const EVENTS = new Set(['promo_impression', 'promo_click', 'promo_open_result']);
function restoreEvent(value, clientId) {
    if (!value || typeof value !== 'object')
        return null;
    const e = value;
    if (!UUID.test(e.eventId) || e.clientId !== clientId || !EVENTS.has(e.event))
        return null;
    if (!promo_1.PROMO_ID_PATTERN.test(e.slideId) || !['zh-CN', 'en-US'].includes(e.lang))
        return null;
    if (typeof e.appVersion !== 'string' || !/^[\w.+-]{1,64}$/.test(e.appVersion))
        return null;
    if (!['darwin', 'win32', 'linux'].includes(e.os) || !Number.isSafeInteger(e.at))
        return null;
    if (e.result !== undefined && !RESULT.has(e.result))
        return null;
    if ((e.event === 'promo_open_result') !== RESULT.has(e.result ?? ''))
        return null;
    return { eventId: e.eventId, clientId, event: e.event, slideId: e.slideId, lang: e.lang,
        appVersion: e.appVersion, os: e.os, at: e.at, ...(e.result ? { result: e.result } : {}) };
}
/** 有界磁盘队列；网络发送与队列写入分离，退出只等本地写入，不等网络。 */
class PromoEventReporter {
    deps;
    state = null;
    writes = Promise.resolve();
    pendingRecords = Promise.resolve();
    running = null;
    stopped = false;
    retryAt = 0;
    backoff = RETRY_MS;
    constructor(deps) {
        this.deps = deps;
    }
    record(input) {
        if (this.stopped)
            return Promise.resolve();
        // 同意状态也要按调用顺序读取，避免后一个打开结果先于点击入队。
        this.pendingRecords = this.pendingRecords.then(() => this.enqueue(input))
            .catch(() => this.deps.log('promo_upload queue_write_failed'));
        return this.pendingRecords;
    }
    async enqueue(input) {
        if (!await this.deps.consented())
            return;
        const state = await this.load();
        state.events.push({ ...input, clientId: state.clientId, eventId: (0, node_crypto_1.randomUUID)(),
            appVersion: this.deps.appVersion, os: this.deps.os, at: this.deps.now() });
        this.prune(state);
        await this.persist(state);
    }
    flush() {
        if (this.stopped || this.deps.now() < this.retryAt)
            return Promise.resolve();
        if (!this.running) {
            this.running = this.upload().catch(() => {
                this.retryAt = Math.max(this.retryAt, this.deps.now() + this.backoff);
                this.backoff = Math.min(this.backoff * 2, MAX_RETRY_MS);
                this.deps.log('promo_upload retry_pending');
            }).finally(() => { this.running = null; });
        }
        return this.running;
    }
    async stop() {
        this.stopped = true;
        await this.pendingRecords;
        await this.writes;
    }
    async upload() {
        if (!await this.deps.consented())
            return;
        const state = await this.load();
        if (this.prune(state))
            await this.persist(state);
        let remaining = MAX_SEND_PER_FLUSH;
        while (state.events.length && !this.stopped && remaining-- > 0) {
            if (!await this.deps.consented())
                return;
            const event = state.events[0];
            const response = await this.deps.send(event);
            if (this.stopped)
                return;
            if (response.status !== 200 && ![400, 413].includes(response.status)) {
                this.retryAt = this.deps.now() + Math.max(response.retryAfterMs ?? 0, this.backoff);
                throw new Error('retry');
            }
            state.events = state.events.filter((item) => item.eventId !== event.eventId);
            await this.persist(state);
            this.backoff = RETRY_MS;
            this.retryAt = 0;
            const client = /^promo:[a-f0-9]{64}$/.test(response.clientId ?? '') ? response.clientId : 'unknown';
            this.deps.log(`promo_upload status=${response.status} event=${event.event} slide_id=${event.slideId} event_id=${event.eventId} client_id=${client}`);
        }
    }
    prune(state) {
        const before = state.events.length;
        state.events = state.events.filter((event) => event.at >= this.deps.now() - MAX_AGE_MS).slice(-MAX_EVENTS);
        if (state.events.length !== before)
            this.deps.log(`promo_upload discarded=${before - state.events.length}`);
        return state.events.length !== before;
    }
    load() {
        if (!this.state)
            this.state = this.readState();
        return this.state;
    }
    async readState() {
        const file = node_path_1.default.join(this.deps.directory, 'events.json');
        try {
            if ((await promises_1.default.stat(file)).size > MAX_FILE_BYTES)
                throw new Error('oversized');
            const value = JSON.parse(await promises_1.default.readFile(file, 'utf8'));
            if (!UUID.test(value.clientId) || !Array.isArray(value.events))
                throw new Error('invalid');
            const events = value.events.map((event) => restoreEvent(event, value.clientId))
                .filter((event) => event !== null);
            return { clientId: value.clientId, events };
        }
        catch {
            return { clientId: (0, node_crypto_1.randomUUID)(), events: [] };
        }
    }
    persist(state) {
        const file = node_path_1.default.join(this.deps.directory, 'events.json');
        const write = this.writes.then(async () => {
            await promises_1.default.mkdir(this.deps.directory, { recursive: true, mode: 0o700 });
            await promises_1.default.writeFile(`${file}.tmp`, JSON.stringify(state), { mode: 0o600 });
            await promises_1.default.rename(`${file}.tmp`, file);
        });
        this.writes = write.catch(() => { });
        return write;
    }
}
exports.PromoEventReporter = PromoEventReporter;
