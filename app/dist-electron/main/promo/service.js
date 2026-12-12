"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromoService = void 0;
exports.createPromoService = createPromoService;
const promo_1 = require("../../shared/promo");
const images_1 = require("./images");
const manifest_1 = require("./manifest");
const source_1 = require("./source");
// 启动先读磁盘缓存（立刻能显示），几秒后联网刷新，之后每 6 小时一次。
// 清单原文没变就不再拉签名和图片；验签失败、拉取失败都保留上一份有效清单直到它过期。
const REFRESH_INTERVAL_MS = 6 * 60 * 60 * 1000;
const FIRST_REFRESH_DELAY_MS = 3_000;
const MANIFEST_MAX_BYTES = 64 * 1024;
const SIGNATURE_MAX_BYTES = 1024;
const MANIFEST_TIMEOUT_MS = 10_000;
const IMAGE_TIMEOUT_MS = 20_000;
const EMPTY_KEY = '0:';
// setTimeout 最长只能等约 24.8 天；更远的到期时间分段等
const MAX_TIMER_DELAY_MS = 2_147_483_647;
// 停止最多等这么久：缓存读写卡住也不能拖住应用重启
const STOP_WAIT_MS = 5_000;
function describe(error) {
    return error instanceof Error ? error.message : String(error);
}
function sameBytes(a, b) {
    return Buffer.from(a.buffer, a.byteOffset, a.byteLength).equals(Buffer.from(b.buffer, b.byteOffset, b.byteLength));
}
function imageKeys(manifest) {
    const keys = new Set();
    for (const slide of manifest.slides) {
        keys.add(slide.image.sha256);
        if (slide.imageDark)
            keys.add(slide.imageDark.sha256);
    }
    return keys;
}
function settleWithin(work, ms) {
    let timer;
    const bound = new Promise((resolve) => {
        timer = setTimeout(resolve, ms);
        timer.unref?.();
    });
    return Promise.race([work, bound]).finally(() => clearTimeout(timer));
}
function toView(spec, image, imageDark, opensIn) {
    const { id, lang, audience, sponsored, hideForLifetime, title, description, focus } = spec;
    return { id, lang, audience, sponsored, hideForLifetime, title, description, image, imageDark, focus, opensIn };
}
class PromoService {
    deps;
    accepted = null;
    started = false;
    stopped = false;
    refreshing = false;
    lastPublished = EMPTY_KEY;
    timers = [];
    expiryTimer = null;
    pending = new Set();
    // 停止（例如换数据目录重启）时不等慢网络：中断进行中的下载
    abort = new AbortController();
    constructor(deps) {
        this.deps = deps;
    }
    start() {
        if (this.started || this.stopped)
            return;
        this.started = true;
        this.track(this.loadCached());
        const first = setTimeout(this.runRefresh, FIRST_REFRESH_DELAY_MS);
        const interval = setInterval(this.runRefresh, REFRESH_INTERVAL_MS);
        first.unref?.();
        interval.unref?.();
        this.timers.push(first, interval);
    }
    async stop() {
        this.stopped = true;
        this.abort.abort();
        for (const timer of this.timers)
            clearTimeout(timer);
        this.timers.length = 0;
        if (this.expiryTimer)
            clearTimeout(this.expiryTimer);
        this.expiryTimer = null;
        await settleWithin(this.drainPending(), STOP_WAIT_MS);
    }
    async drainPending() {
        while (this.pending.size)
            await Promise.allSettled([...this.pending]);
    }
    snapshot() {
        return this.accepted && this.isLive() ? { slides: this.accepted.slides } : promo_1.EMPTY_PROMO_SNAPSHOT;
    }
    findUrl(id) {
        return this.accepted && this.isLive() ? this.accepted.urls.get(id) ?? null : null;
    }
    async loadCached() {
        const cached = await this.deps.cache.readManifest().catch(() => null);
        if (!cached || this.accepted)
            return;
        try {
            await this.accept(cached.bytes, cached.signature, false);
        }
        catch (error) {
            this.deps.log(`promo cache ignored: ${describe(error)}`);
        }
    }
    async refresh() {
        const { manifestUrl } = this.deps.source;
        const bytes = await this.deps.fetchFile(manifestUrl, this.fetchOpts(MANIFEST_MAX_BYTES, MANIFEST_TIMEOUT_MS));
        if (this.accepted?.complete && sameBytes(bytes, this.accepted.manifestBytes)) {
            this.publishIfChanged();
            return;
        }
        const signatureUrl = `${manifestUrl}${source_1.PROMO_SIGNATURE_SUFFIX}`;
        const signatureBytes = await this.deps.fetchFile(signatureUrl, this.fetchOpts(SIGNATURE_MAX_BYTES, MANIFEST_TIMEOUT_MS));
        const signature = Buffer.from(signatureBytes).toString('utf8');
        const manifest = await this.accept(bytes, signature, true);
        if (!manifest)
            return;
        const log = (error) => this.deps.log(`promo cache write failed: ${describe(error)}`);
        await this.deps.cache.writeManifest(bytes, signature).catch(log);
        await this.deps.cache.pruneImages(imageKeys(manifest)).catch(log);
    }
    runRefresh = () => {
        if (this.stopped || this.refreshing)
            return;
        this.refreshing = true;
        const run = this.refresh()
            .catch((error) => this.deps.log(`promo refresh failed: ${describe(error)}`))
            .finally(() => {
            this.refreshing = false;
        });
        this.track(run);
    };
    track(promise) {
        this.pending.add(promise);
        void promise.finally(() => this.pending.delete(promise));
    }
    isLive() {
        return this.accepted !== null && this.deps.now() < this.accepted.manifest.expiresAt;
    }
    // 比手上的旧，或签发时间相同内容却不同（签名流程出了错）：都不收
    isStale(manifest, bytes) {
        const current = this.accepted;
        if (!current)
            return false;
        if (manifest.issuedAt !== current.manifest.issuedAt)
            return manifest.issuedAt < current.manifest.issuedAt;
        return !sameBytes(bytes, current.manifestBytes);
    }
    fetchOpts(maxBytes, timeoutMs) {
        return { maxBytes, timeoutMs, allowLoopbackHttp: this.deps.source.allowLoopbackHttp, signal: this.abort.signal };
    }
    // 到期那一刻主动推一次空快照：离线时刷新一直失败，也不能让过期内容留在首页
    armExpiry() {
        if (this.expiryTimer)
            clearTimeout(this.expiryTimer);
        this.expiryTimer = null;
        const expiresAt = this.accepted?.manifest.expiresAt;
        if (this.stopped || expiresAt === undefined || !this.isLive())
            return;
        const delay = Math.min(expiresAt - this.deps.now(), MAX_TIMER_DELAY_MS);
        this.expiryTimer = setTimeout(this.onExpiryTimer, delay);
        this.expiryTimer.unref?.();
    }
    onExpiryTimer = () => {
        this.expiryTimer = null;
        this.publishIfChanged();
        this.armExpiry();
    };
    publishIfChanged() {
        const current = this.snapshot();
        const ids = current.slides.map((slide) => slide.id).join(',');
        const key = `${this.accepted?.digest ?? 0}:${ids}`;
        if (key === this.lastPublished)
            return;
        this.lastPublished = key;
        this.deps.publish(current);
    }
    /** 验签 → 解析 → 建图；比当前清单旧的一律不收（防止重放旧的签名清单）。 */
    async accept(manifestBytes, signature, allowNetwork) {
        (0, manifest_1.verifyPromoSignature)(manifestBytes, signature, this.deps.source.publicKey);
        const manifest = (0, manifest_1.parsePromoManifest)(manifestBytes);
        if (this.isStale(manifest, manifestBytes)) {
            this.deps.log('promo manifest not newer than the current one ignored');
            return null;
        }
        const built = await Promise.all(manifest.slides.map((spec) => this.buildSlide(spec, allowNetwork)));
        if (this.stopped || this.isStale(manifest, manifestBytes))
            return null;
        const slides = built.filter((slide) => slide !== null);
        const kept = new Set(slides.map((slide) => slide.id));
        const urls = new Map(manifest.slides.filter((spec) => kept.has(spec.id)).map((spec) => [spec.id, spec.url]));
        const complete = slides.length === manifest.slides.length;
        this.accepted = { manifestBytes, digest: (0, images_1.sha256Hex)(manifestBytes), manifest, slides, urls, complete };
        this.publishIfChanged();
        this.armExpiry();
        return manifest;
    }
    async buildSlide(spec, allowNetwork) {
        try {
            const image = await this.loadImage(spec.image, allowNetwork);
            const imageDark = spec.imageDark ? await this.loadImage(spec.imageDark, allowNetwork) : null;
            if (!image || (spec.imageDark && !imageDark))
                return null;
            return toView(spec, image, imageDark, this.deps.opensIn?.(spec.url) ?? 'browser');
        }
        catch (error) {
            this.deps.log(`promo slide ${spec.id} skipped: ${describe(error)}`);
            return null;
        }
    }
    /** 先用缓存里哈希对得上的图；没有再从清单同源地址下载，校验通过才写缓存。 */
    async loadImage(spec, allowNetwork) {
        const cached = await this.deps.cache.readImage(spec.sha256).catch(() => null);
        const fromCache = cached ? (0, images_1.toVerifiedDataUrl)(cached, spec) : null;
        if (fromCache || !allowNetwork)
            return fromCache;
        const manifestUrl = new URL(this.deps.source.manifestUrl);
        const url = new URL(spec.path, manifestUrl);
        if (url.origin !== manifestUrl.origin)
            return null;
        const bytes = await this.deps.fetchFile(url.toString(), this.fetchOpts(spec.bytes, IMAGE_TIMEOUT_MS));
        const dataUrl = (0, images_1.toVerifiedDataUrl)(bytes, spec);
        if (!dataUrl)
            return null;
        await this.deps.cache.writeImage(spec.sha256, bytes).catch((error) => {
            this.deps.log(`promo image cache failed: ${describe(error)}`);
        });
        return dataUrl;
    }
}
exports.PromoService = PromoService;
function createPromoService(deps) {
    return new PromoService(deps);
}
