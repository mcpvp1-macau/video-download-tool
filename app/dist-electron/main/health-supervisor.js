"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidecarHealthSupervisor = void 0;
/** Serializes health checks and applies the two-failures/confirmation/retry policy. */
class SidecarHealthSupervisor {
    deps;
    consecutiveFailures = 0;
    restartAttempts = 0;
    inFlight = null;
    constructor(deps) {
        this.deps = deps;
    }
    tick() {
        if (this.inFlight)
            return this.inFlight;
        if (this.deps.isQuitting() || this.deps.isTransitioning()) {
            this.consecutiveFailures = 0;
            return Promise.resolve();
        }
        const work = this.runTick();
        const tracked = work.finally(() => {
            if (this.inFlight === tracked)
                this.inFlight = null;
        });
        this.inFlight = tracked;
        return tracked;
    }
    async runTick() {
        const ok = await this.deps.ping();
        if (this.deps.isQuitting() || this.deps.isTransitioning()) {
            this.consecutiveFailures = 0;
            return;
        }
        if (ok) {
            this.consecutiveFailures = 0;
            return;
        }
        this.consecutiveFailures += 1;
        if (this.consecutiveFailures < 2)
            return;
        this.consecutiveFailures = 0;
        const confirmedHealthy = await this.deps.confirm();
        if (this.deps.isQuitting() || this.deps.isTransitioning())
            return;
        if (confirmedHealthy) {
            this.restartAttempts = 0;
            return;
        }
        if (this.restartAttempts >= 1) {
            await this.deps.onUnrecoverable();
            return;
        }
        this.restartAttempts += 1;
        try {
            await this.deps.recover();
            this.restartAttempts = 0;
        }
        catch (error) {
            this.deps.onRecoveryError(error);
        }
    }
}
exports.SidecarHealthSupervisor = SidecarHealthSupervisor;
