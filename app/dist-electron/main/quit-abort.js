"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.revertQuitSideEffects = revertQuitSideEffects;
const data_location_1 = require("./data-location");
const data_operation_gate_1 = require("./data-operation-gate");
const defaults_1 = require("./update/defaults");
/** 用户在退出确认里点了取消：撤回本次退出连带的更新安装与本进程发起的数据迁移。 */
function revertQuitSideEffects(context) {
    (0, defaults_1.updateControllerIfCreated)()?.abortPendingInstall();
    try {
        const pending = (0, data_location_1.readLocationRecord)(context.controlDir, context.defaultDir).pending;
        if (pending?.sourcePid === process.pid && pending.phase === 'requested') {
            (0, data_location_1.cancelMigration)(context.controlDir, context.defaultDir);
            (0, data_operation_gate_1.unfreezeDataOperations)();
        }
    }
    catch (error) {
        console.error('cancel pending data migration failed:', error);
    }
}
