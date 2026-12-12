"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RuntimeTransitionLock = void 0;
/** Serial queue for sidecar mode changes initiated by independent subsystems. */
class RuntimeTransitionLock {
    tail = Promise.resolve();
    pending = 0;
    get isActive() {
        return this.pending > 0;
    }
    run(work) {
        this.pending += 1;
        const result = this.tail.then(work, work);
        this.tail = result.then(() => undefined, () => undefined);
        return result.finally(() => {
            this.pending -= 1;
        });
    }
}
exports.RuntimeTransitionLock = RuntimeTransitionLock;
