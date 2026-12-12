"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordPromoEvent = recordPromoEvent;
const electron_1 = require("electron");
const sidecarLogStore_1 = require("../stores/sidecarLogStore");
const remote_1 = require("./remote");
/** 先写本地诊断；只有同意新隐私版本后才入上报队列。 */
function recordPromoEvent(event, slide, result) {
    const session = `promo-${new Date().toISOString().replace(/[:.]/g, '-')}-${process.pid}`;
    sidecarLogStore_1.sidecarLogStore.ensureSession(electron_1.app.getPath('userData'), session);
    sidecarLogStore_1.sidecarLogStore.recordMain(`promo_event ${JSON.stringify({
        event, slide_id: slide.id, lang: slide.lang, sponsored: slide.sponsored,
        app_version: electron_1.app.getVersion(),
        ...(result ? { result } : {}),
    })}`);
    (0, remote_1.queuePromoEvent)({ event, slideId: slide.id, lang: slide.lang, ...(result ? { result } : {}) });
}
