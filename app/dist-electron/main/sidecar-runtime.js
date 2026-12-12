"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidecarRuntime = void 0;
const sidecar_1 = require("./sidecar");
const sidecar_health_poller_1 = require("./sidecar-health-poller");
const runtime_transition_1 = require("./runtime-transition");
const storage_1 = require("./license/storage");
const activator_1 = require("./license/activator");
const pro_runtime_status_1 = require("./pro-runtime-status");
const service_runtime_status_1 = require("./service-runtime-status");
const sidecar_jobs_probe_1 = require("./sidecar-jobs-probe");
const sidecar_integrity_notice_1 = require("./sidecar-integrity-notice");
const sidecar_failure_1 = require("./sidecar-failure");
// sidecar 档位切换（free / pro）、健康恢复与 Pro token 推送，从 index.ts 抽出以便单测。
const TOKEN_PUSH_INTERVAL_MS = 10 * 60 * 1000; // every 10 minutes is plenty
/**
 * 取可启动授权；抛错（license.bin 写不进去等，FX-14）按「没有」处理：调用方据此退回标准版，
 * 不能让异常把启动 / 恢复路径整个打断、留下一个 sidecar 都没有的会话（GC3）。
 */
async function launchableLicenseOrNull() {
    try {
        return await (0, activator_1.getLaunchableStoredLicense)();
    }
    catch (err) {
        console.error('[runtime] read launchable license failed:', err);
        return null;
    }
}
class SidecarRuntime {
    host;
    mode = null;
    lastPushedTokenSig = null;
    tokenPusher = null;
    retrying = null;
    transitions = new runtime_transition_1.RuntimeTransitionLock();
    health = new sidecar_health_poller_1.SidecarHealthPoller({
        isQuitting: () => this.host.isQuitting(),
        isTransitioning: () => this.transitions.isActive || (0, sidecar_1.isSidecarTransitioning)(),
        recover: () => this.recoverUnhealthySidecar(),
        // 自动重启也没救回来：不弹系统错误框退出，交给界面提示和重试
        onUnrecoverable: () => this.reportServiceUnavailable({ cause: 'stopped_responding' }),
        onRecoveryError: (error) => {
            console.error('[health] restart failed:', error);
            if ((0, sidecar_integrity_notice_1.isSidecarIntegrityError)(error))
                void this.quitAfterIntegrityRecoveryFailure(error);
        },
    });
    constructor(host) {
        this.host = host;
    }
    isPro() {
        return this.mode === 'pro';
    }
    markTokenPushed(signature) {
        this.lastPushedTokenSig = signature;
    }
    launchFreeSidecar() {
        return this.runTransition(() => this.launchFreeUnlocked());
    }
    launchAfterLicense(trigger = 'background') {
        // 故障提示中：心跳等后台推送不在提示背后反复拉起（每次最长要等 180 秒）；
        // 用户激活 / 刷新授权按「重试」处理，先清掉可能残留的进程
        if (this.autoLaunchSuppressed()) {
            return trigger === 'user' ? this.retryService(() => this.launchAfterLicense('user')) : Promise.resolve();
        }
        return this.runTransition(() => this.launchProUnlocked(trigger));
    }
    /**
     * 冷启动选档：本地判定 active 直接起 Pro；否则先问一次服务端（revive，关机期间短 token 过期
     * 的常态）。revive 抛错按「未恢复」处理，任何情况下都要起一个 sidecar（FX-14，GC3）。
     */
    async launchAtStartup(locallyActive, revive) {
        const active = locallyActive ||
            (await revive().catch((err) => {
                console.error('[license] revive failed', err);
                return false;
            }));
        return active ? this.launchAfterLicense() : this.launchFreeSidecar();
    }
    /**
     * 界面「重试」：服务没起来或停止响应后再启动一次，先清掉残留进程，再由 launch 按当前授权选档位；
     * 仍失败时各启动路径会重新广播原因。服务正常时什么都不做（免得打断任务），连点只跑一次。
     */
    retryService(launch) {
        if (this.retrying)
            return this.retrying;
        if (!(0, service_runtime_status_1.getServiceUnavailable)() || this.host.isQuitting())
            return Promise.resolve();
        this.retrying = this.retryServiceOnce(launch).finally(() => {
            this.retrying = null;
        });
        return this.retrying;
    }
    teardownAfterLicenseInactive() {
        return this.runTransition(async () => {
            this.stopProRuntimeTimers();
            // 授权已失效：横幅改由授权面板说明，不再提示「内测暂时不可用」
            (0, pro_runtime_status_1.setProUnavailable)(null);
            if (this.mode === 'pro') {
                this.mode = null;
                await (0, sidecar_1.stopSidecar)();
            }
            if (this.autoLaunchSuppressed())
                return;
            await this.launchFreeUnlocked();
        });
    }
    recoverUnhealthySidecar() {
        return this.runTransition(async () => {
            console.warn('[health] restarting sidecar after failed recovery confirmation');
            const mode = this.mode;
            await (0, sidecar_1.stopSidecar)();
            this.mode = null;
            if (this.host.isQuitting())
                return;
            if (mode === 'pro')
                return this.restartProOrFree();
            await (0, sidecar_1.startSidecar)({ mode: 'free' });
            this.mode = 'free';
        });
    }
    async stopAll() {
        (0, sidecar_1.preventSidecarRestarts)();
        this.mode = null;
        this.stopProRuntimeTimers();
        this.health.stop();
        await (0, sidecar_1.stopSidecar)();
    }
    // 故障提示中、且不在「重试」里：服务只由用户「重试」拉起（重试会先清掉残留进程、按授权选档位）
    autoLaunchSuppressed() {
        return (0, service_runtime_status_1.getServiceUnavailable)() !== null && this.retrying === null;
    }
    async retryServiceOnce(launch) {
        await this.runTransition(async () => {
            this.health.stop();
            this.mode = null;
            await (0, sidecar_1.stopSidecar)();
        });
        await launch();
        // 服务没起来期间渲染层的能力探测、授权档位同步都失败了：恢复后通知它们重新同步
        if (!(0, service_runtime_status_1.getServiceUnavailable)())
            (0, sidecar_1.broadcastSidecarStatus)();
    }
    runTransition(work) {
        return this.transitions.run(() => (0, sidecar_1.runSidecarLifecycleTransition)(work));
    }
    async launchFreeUnlocked() {
        if (this.mode !== null)
            return; // 已在跑就不动：购买到账先切到的 Pro 不能被冷启动选档记成标准版
        if (this.host.isQuitting())
            return;
        try {
            await (0, sidecar_1.startSidecar)({ mode: 'free' });
        }
        catch (err) {
            if (this.host.isQuitting())
                return;
            // 完整性失败（多半是安全软件拦截了安装文件）仍给出可操作的提示并退出；其余交给界面提示和重试
            if ((0, sidecar_integrity_notice_1.isSidecarIntegrityError)(err))
                return (0, sidecar_integrity_notice_1.quitWithIntegrityNotice)(err);
            console.error('[runtime] free sidecar failed to start:', err);
            this.reportServiceUnavailable((0, sidecar_failure_1.sidecarFailure)(err));
            return;
        }
        this.mode = 'free';
        (0, service_runtime_status_1.setServiceUnavailable)(null);
        this.health.start();
    }
    // Pro 起不来只拒绝 Pro：退回标准版并广播原因（SPEC C1）；标准版也起不来时由界面提示并重试
    async launchProUnlocked(trigger) {
        if (this.mode === 'pro' || this.host.isQuitting())
            return;
        if (await this.keepDegradedFree(trigger))
            return;
        const stored = await launchableLicenseOrNull();
        if (!stored)
            return this.fallBackToFree({ reason: 'no_launchable_license' });
        try {
            if (this.mode === 'free') {
                await (0, sidecar_1.stopSidecar)();
                this.mode = null;
            }
            if (this.host.isQuitting())
                return;
            await (0, sidecar_1.startSidecar)({ mode: 'pro', licenseShortToken: stored.shortToken });
        }
        catch (err) {
            if (this.host.isQuitting())
                return;
            return this.fallBackToFree({ reason: 'pro_sidecar_failed', ...(0, sidecar_failure_1.sidecarFailure)(err) });
        }
        this.markProRunning(stored);
        this.health.start();
        (0, activator_1.scheduleHeartbeat)();
        this.watchAndPushNewShortToken();
    }
    // 已因 Pro 起不来退回标准版时，再试 Pro 要先停掉标准版，进行中的下载 / 订阅 / 批量都会被取消。
    // 后台推送（每次心跳成功都会来一次）不再试：这类失败多半是确定性的，自动重试只会周期性打断任务。
    // 只有用户点「重试」/ 输入激活码才再试，且标准版还有任务在跑时先不动它，由横幅说明。
    // no_launchable_license 不在此列：授权恢复可启动时照常自动拉起 Pro。
    async keepDegradedFree(trigger) {
        const status = (0, pro_runtime_status_1.getProUnavailable)();
        if (this.mode !== 'free' || status?.reason !== 'pro_sidecar_failed')
            return false;
        if (trigger === 'background')
            return true;
        if (!(await (0, sidecar_jobs_probe_1.hasRunningJobs)()))
            return false;
        console.warn('[runtime] pro retry deferred: free sidecar has running jobs');
        (0, pro_runtime_status_1.setProUnavailable)({ ...status, retryBlocked: 'jobs_running' });
        return true;
    }
    async fallBackToFree(status) {
        console.warn(`[runtime] pro unavailable reason=${status.reason}; falling back to free sidecar`);
        await this.launchFreeUnlocked();
        if (this.mode === 'free')
            (0, pro_runtime_status_1.setProUnavailable)(status);
    }
    // 健康恢复里标准版起不来照常抛给监督器：那才是真正的进程故障
    async restartProOrFree() {
        const stored = await launchableLicenseOrNull();
        let status = { reason: 'no_launchable_license' };
        if (stored) {
            try {
                await (0, sidecar_1.startSidecar)({ mode: 'pro', licenseShortToken: stored.shortToken });
                return this.markProRunning(stored);
            }
            catch (err) {
                if (this.host.isQuitting())
                    throw err;
                status = { reason: 'pro_sidecar_failed', ...(0, sidecar_failure_1.sidecarFailure)(err) };
            }
        }
        console.warn(`[health] pro unavailable reason=${status.reason}; restarting free sidecar`);
        await (0, sidecar_1.startSidecar)({ mode: 'free' });
        this.mode = 'free';
        (0, pro_runtime_status_1.setProUnavailable)(status);
    }
    markProRunning(stored) {
        this.mode = 'pro';
        this.lastPushedTokenSig = stored.shortToken.signature;
        (0, pro_runtime_status_1.setProUnavailable)(null);
        (0, service_runtime_status_1.setServiceUnavailable)(null);
    }
    // 整个服务都没在跑：停掉轮询（免得它在后台自行拉起、绕过提示和「重试」），清空档位，
    // 故障提示取代「已切换到标准版」的说明
    reportServiceUnavailable(status) {
        this.health.stop();
        this.mode = null;
        (0, pro_runtime_status_1.setProUnavailable)(null);
        (0, service_runtime_status_1.setServiceUnavailable)(status);
    }
    // 完整性失败不会自愈，不等监督器下一轮判定「无法恢复」：在过渡锁里提示并退出，
    // 弹窗期间监督器（isTransitioning）和其他档位切换都会等它
    quitAfterIntegrityRecoveryFailure(error) {
        return this.runTransition(async () => {
            if (!this.host.isQuitting())
                await (0, sidecar_integrity_notice_1.quitWithIntegrityNotice)(error);
        });
    }
    watchAndPushNewShortToken() {
        if (this.tokenPusher)
            clearInterval(this.tokenPusher);
        this.tokenPusher = setInterval(async () => {
            if (this.mode !== 'pro')
                return;
            const stored = await (0, storage_1.read)();
            if (!stored)
                return;
            if (this.lastPushedTokenSig === stored.shortToken.signature)
                return;
            try {
                await (0, sidecar_1.pushRefreshedToken)(stored.shortToken);
                this.lastPushedTokenSig = stored.shortToken.signature;
            }
            catch (e) {
                console.warn('failed to push refreshed token to sidecar:', e);
            }
        }, TOKEN_PUSH_INTERVAL_MS);
    }
    stopProRuntimeTimers() {
        this.lastPushedTokenSig = null;
        (0, activator_1.stopHeartbeat)();
        if (this.tokenPusher) {
            clearInterval(this.tokenPusher);
            this.tokenPusher = null;
        }
    }
}
exports.SidecarRuntime = SidecarRuntime;
