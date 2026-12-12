"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasRunningJobs = hasRunningJobs;
const sidecar_1 = require("./sidecar");
const JOBS_PROBE_TIMEOUT_MS = 2500;
/**
 * 当前 sidecar 是否还有未结束的任务（排队 / 运行 / 取消中，见 `/api/v1/jobs/summary` 的
 * `running`）。切换档位要先停掉它，`JobManager.shutdown()` 会把这些任务全部取消。
 *
 * 查不到（sidecar 未起、超时、非 2xx、格式不对）一律按没有任务处理：这只是「别打断任务」的
 * 礼貌检查，不能因为探测失败把用户的重试永久卡住。
 */
async function hasRunningJobs() {
    try {
        const { port, bearer } = (0, sidecar_1.getSidecarInfo)();
        const r = await fetch(`http://127.0.0.1:${port}/api/v1/jobs/summary`, {
            headers: { Authorization: `Bearer ${bearer}` },
            signal: AbortSignal.timeout(JOBS_PROBE_TIMEOUT_MS),
        });
        if (!r.ok)
            return false;
        const body = (await r.json());
        return typeof body?.running === 'number' && body.running > 0;
    }
    catch {
        return false;
    }
}
