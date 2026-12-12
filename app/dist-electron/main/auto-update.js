"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAutoUpdateBusy = isAutoUpdateBusy;
exports.stopAutoUpdate = stopAutoUpdate;
exports.getLatestUpdateStatus = getLatestUpdateStatus;
exports.classifyUpdateError = classifyUpdateError;
exports.startUpdateFlow = startUpdateFlow;
exports.initAutoUpdate = initAutoUpdate;
const defaults_1 = require("./update/defaults");
// 启动后检查一次，之后每 6 小时一次（spec §6.2）；下载只在用户点「立即更新」后进行。
// 状态机与广播都在 update/controller.ts，这里只负责调度。
const CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000;
let autoUpdateInitialized = false;
let stopped = false;
let checkTimer = null;
const pendingFlows = new Set();
function trackFlow(promise) {
    pendingFlows.add(promise);
    void promise.then(() => pendingFlows.delete(promise), () => pendingFlows.delete(promise));
}
/** Includes startup cleanup as well as scheduled checks, not controller-owned downloads. */
function isAutoUpdateBusy() {
    return pendingFlows.size > 0;
}
/** Permanent scheduler shutdown; allow already-started cleanup/checks to settle. */
async function stopAutoUpdate() {
    stopped = true;
    if (checkTimer)
        clearInterval(checkTimer);
    checkTimer = null;
    while (pendingFlows.size)
        await Promise.allSettled([...pendingFlows]);
}
function getLatestUpdateStatus() {
    return (0, defaults_1.updateControllerIfCreated)()?.status() ?? { phase: 'idle' };
}
function classifyUpdateError(err) {
    const text = (err instanceof Error ? err.message : String(err)).toLowerCase();
    if (text.includes('err_proxy') ||
        text.includes('proxy connection') ||
        text.includes('tunnel connection failed')) {
        return 'proxy';
    }
    if (text.includes('latest.yml') ||
        text.includes('latest-mac.yml') ||
        text.includes('cannot parse releases feed') ||
        text.includes('cannot find channel') ||
        text.includes('yaml') ||
        text.includes('<html') ||
        text.includes('<!doctype')) {
        return 'release-feed';
    }
    if (text.includes('net::') ||
        text.includes('network') ||
        text.includes('timed out') ||
        text.includes('timeout') ||
        text.includes('enotfound') ||
        text.includes('econnrefused') ||
        text.includes('econnreset') ||
        text.includes('socket hang up')) {
        return 'network';
    }
    return 'unavailable';
}
/**
 * 启动时的更新流程，主窗口（initAutoUpdate）与强制更新窗口共用（Ruling R35）。
 * reportPreviousInstall 先报告上次 mac 替换的结果并清理残留目录；
 * Ruling R25：上次替换失败时先不检查，免得 check() 一个来回就把失败原因盖掉。
 */
function startUpdateFlow(controller) {
    if (stopped)
        return;
    trackFlow(controller
        .reportPreviousInstall()
        .then((failed) => (failed || stopped ? undefined : controller.check()))
        .catch((error) => console.warn('update startup check failed', error)));
}
function initAutoUpdate() {
    // Automatic updates are disabled so they cannot overwrite the open build.
    stopped = true;
    autoUpdateInitialized = true;
}
