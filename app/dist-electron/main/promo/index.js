"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROMO_CHANGED_CHANNEL = void 0;
exports.startPromoService = startPromoService;
exports.stopPromoService = stopPromoService;
exports.getPromoSnapshot = getPromoSnapshot;
exports.findPromoUrl = findPromoUrl;
const electron_1 = require("electron");
const promo_1 = require("../../shared/promo");
const policy_1 = require("../browser-popup/policy");
const sidecarLogStore_1 = require("../stores/sidecarLogStore");
const cache_1 = require("./cache");
const fetch_1 = require("./fetch");
const service_1 = require("./service");
const source_1 = require("./source");
const remote_1 = require("./remote");
// 首页推广位的主进程入口：渲染层启动时经 `promo:getSnapshot` 取一次，之后只听 `promo:changed`。
exports.PROMO_CHANGED_CHANNEL = 'promo:changed';
let service = null;
function broadcast(snapshot) {
    for (const window of electron_1.BrowserWindow.getAllWindows()) {
        if (!window.isDestroyed())
            window.webContents.send(exports.PROMO_CHANGED_CHANNEL, snapshot);
    }
}
/** 正式包总是启用；dev 构建只有指定了本机测试清单才启用（见 resolvePromoSource）。 */
function startPromoService() {
    if (service)
        return;
    const source = (0, source_1.resolvePromoSource)();
    if (!source)
        return;
    (0, remote_1.startPromoReporter)();
    service = (0, service_1.createPromoService)({
        source,
        cache: (0, cache_1.createPromoCache)(),
        fetchFile: fetch_1.fetchPromoFile,
        now: Date.now,
        publish: broadcast,
        log: (message) => sidecarLogStore_1.sidecarLogStore.recordMain(message),
        opensIn: (url) => ((0, policy_1.isBrowserPopupUrl)(url) ? 'app' : 'browser'),
    });
    service.start();
}
// 只在应用退出 / 换数据目录重启前调用；停掉后本进程不再重建服务
async function stopPromoService() {
    await Promise.all([service?.stop(), (0, remote_1.stopPromoReporter)()]);
}
function getPromoSnapshot() {
    return service?.snapshot() ?? promo_1.EMPTY_PROMO_SNAPSHOT;
}
function findPromoUrl(id) {
    return service?.findUrl(id) ?? null;
}
