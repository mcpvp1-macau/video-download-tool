"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveRecordingGuard = void 0;
const electron_1 = require("electron");
const sidecar_1 = require("./sidecar");
const live_recording_events_1 = require("./live-recording-events");
const POLL_MS = 30_000;
const PROBE_TIMEOUT_MS = 2500;
// 后台连续这么多次探测不到（崩溃 / 已退出）就不再按旧状态挡休眠和退出；偶发一次失败仍保留上次状态。
const MAX_FAILED_PROBES = 3;
// 连接被拒 = 端口上已没有后台进程，不可能还在录；超时等其他失败可能只是一时忙。
function connectionRefused(error) {
    return error?.cause?.code === 'ECONNREFUSED';
}
class LiveRecordingGuard {
    count = 0;
    failures = 0;
    blocker = null;
    timer = null;
    disposed = false;
    pending = null;
    eventVersion = 0;
    unsubscribe = null;
    start() {
        if (this.timer || this.disposed)
            return;
        this.unsubscribe = (0, live_recording_events_1.onLiveCount)(count => {
            this.eventVersion += 1;
            this.failures = 0;
            this.apply(count);
        });
        void this.refresh();
        this.timer = setInterval(() => { void this.refresh(); }, POLL_MS);
        this.timer.unref();
    }
    async refresh() {
        if (this.pending)
            return this.pending;
        this.pending = this.probe().finally(() => { this.pending = null; });
        return this.pending;
    }
    async probe() {
        const version = this.eventVersion;
        const count = await this.fetchActiveLive();
        if (this.disposed || version !== this.eventVersion)
            return;
        if (count === null) {
            this.failures += 1;
            if (this.failures >= MAX_FAILED_PROBES)
                this.apply(0);
            return;
        }
        this.failures = 0;
        this.apply(count);
    }
    async fetchActiveLive() {
        let sidecar;
        try {
            sidecar = (0, sidecar_1.getSidecarInfo)();
        }
        catch {
            return 0; // 后台没起或已退出
        }
        try {
            const response = await fetch(`http://127.0.0.1:${sidecar.port}/api/v1/jobs/summary`, {
                headers: { Authorization: `Bearer ${sidecar.bearer}` },
                signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
            });
            if (!response.ok)
                return null;
            const body = await response.json();
            const count = body.active_live;
            return typeof count === 'number' && Number.isSafeInteger(count) && count >= 0 ? count : null;
        }
        catch (error) {
            return connectionRefused(error) ? 0 : null;
        }
    }
    apply(count) {
        this.count = count;
        if (count > 0 && this.blocker === null) {
            this.blocker = electron_1.powerSaveBlocker.start('prevent-app-suspension');
        }
        else if (count === 0)
            this.release();
    }
    async confirmExit() {
        await this.refresh();
        if (this.count === 0)
            return true;
        return electron_1.dialog.showMessageBoxSync({ type: 'warning', buttons: ['取消', '退出'],
            defaultId: 0, cancelId: 0, title: '直播仍在录制',
            message: '退出将停止直播录制', detail: '已保存的分段会保留，未完成的分段将在下次启动时恢复。',
        }) === 1;
    }
    release() {
        if (this.blocker !== null)
            electron_1.powerSaveBlocker.stop(this.blocker);
        this.blocker = null;
    }
    dispose() {
        this.disposed = true;
        this.unsubscribe?.();
        this.unsubscribe = null;
        if (this.timer)
            clearInterval(this.timer);
        this.timer = null;
        this.release();
    }
}
exports.LiveRecordingGuard = LiveRecordingGuard;
