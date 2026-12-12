"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidecarHealthPoller = void 0;
const sidecar_1 = require("./sidecar");
const health_supervisor_1 = require("./health-supervisor");
// Short probes recover crashes quickly; the final budget absorbs transient sidecar stalls.
const HEALTH_PING_TIMEOUT_MS = 2500;
const HEALTH_RECOVERY_CONFIRM_TIMEOUT_MS = 10000;
const HEALTH_POLL_INTERVAL_MS = 5000;
async function pingHealth(timeoutMs = HEALTH_PING_TIMEOUT_MS) {
    try {
        const { port } = (0, sidecar_1.getSidecarInfo)();
        const r = await fetch(`http://127.0.0.1:${port}/api/v1/health`, {
            signal: AbortSignal.timeout(timeoutMs),
        });
        return r.ok;
    }
    catch {
        return false;
    }
}
/** 定时探活 sidecar。每次 start 都换一个新监督器：上一轮的失败 / 重启计数不带进来。 */
class SidecarHealthPoller {
    deps;
    timer = null;
    constructor(deps) {
        this.deps = deps;
    }
    start() {
        if (this.timer)
            return;
        const supervisor = new health_supervisor_1.SidecarHealthSupervisor({
            ...this.deps,
            // stop() 之后还没跑完的那次探活按「切换中」处理：不再重启，也不再判定无法恢复
            isTransitioning: () => this.timer !== timer || this.deps.isTransitioning(),
            ping: () => pingHealth(),
            confirm: () => pingHealth(HEALTH_RECOVERY_CONFIRM_TIMEOUT_MS),
        });
        const timer = setInterval(() => {
            void supervisor.tick();
        }, HEALTH_POLL_INTERVAL_MS);
        this.timer = timer;
    }
    stop() {
        if (!this.timer)
            return;
        clearInterval(this.timer);
        this.timer = null;
    }
}
exports.SidecarHealthPoller = SidecarHealthPoller;
