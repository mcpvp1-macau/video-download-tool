"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromoFetchError = void 0;
exports.fetchPromoFile = fetchPromoFile;
const electron_1 = require("electron");
const electron_fetch_1 = require("../update/electron-fetch");
const source_1 = require("./source");
class PromoFetchError extends Error {
}
exports.PromoFetchError = PromoFetchError;
const HTTP_OK = 200;
function defaultFetch() {
    if (typeof electron_1.net?.request === 'function')
        return electron_fetch_1.electronFetch;
    return fetch;
}
async function fetchPromoFile(url, opts) {
    if (!(0, source_1.isAllowedPromoUrl)(url, opts.allowLoopbackHttp))
        throw new PromoFetchError('promo url not allowed');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), opts.timeoutMs);
    const onAbort = () => controller.abort();
    opts.signal?.addEventListener('abort', onAbort, { once: true });
    if (opts.signal?.aborted)
        controller.abort();
    try {
        const fetchFn = opts.fetchFn ?? defaultFetch();
        const response = await fetchFn(url, { redirect: 'manual', signal: controller.signal });
        if (response.status !== HTTP_OK) {
            await response.body?.cancel().catch(() => undefined);
            throw new PromoFetchError(`promo fetch failed: HTTP ${response.status}`);
        }
        return await readLimited(response, opts.maxBytes);
    }
    finally {
        clearTimeout(timer);
        opts.signal?.removeEventListener('abort', onAbort);
    }
}
async function readLimited(response, maxBytes) {
    if (!response.body)
        return new Uint8Array(0);
    const reader = response.body.getReader();
    const parts = [];
    let total = 0;
    try {
        for (;;) {
            const { done, value } = await reader.read();
            if (done)
                break;
            total += value.length;
            if (total > maxBytes)
                throw new PromoFetchError('promo file too large');
            parts.push(value);
        }
    }
    finally {
        await reader.cancel().catch(() => undefined);
    }
    return new Uint8Array(Buffer.concat(parts));
}
