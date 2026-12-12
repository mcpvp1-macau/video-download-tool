"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.holdDataIpcUntil = holdDataIpcUntil;
exports.isDataOperationBusy = isDataOperationBusy;
exports.dataOperationsFrozen = dataOperationsFrozen;
exports.freezeDataOperations = freezeDataOperations;
exports.unfreezeDataOperations = unfreezeDataOperations;
exports.beginDataOperation = beginDataOperation;
exports.handleDataIpc = handleDataIpc;
const electron_1 = require("electron");
let inFlight = 0;
let frozen = false;
let firstFrame = null;
/** IPC 先注册，让渲染层可以立即调用；数据操作只在首帧后执行。 */
function holdDataIpcUntil(ready) {
    firstFrame = ready;
    void ready.then(() => { if (firstFrame === ready)
        firstFrame = null; }, () => undefined);
}
function isDataOperationBusy() {
    return inFlight > 0;
}
function dataOperationsFrozen() {
    return frozen;
}
function freezeDataOperations() {
    if (frozen || isDataOperationBusy())
        return false;
    frozen = true;
    return true;
}
function unfreezeDataOperations() {
    frozen = false;
}
function beginDataOperation() {
    if (frozen)
        return null;
    inFlight += 1;
    let finished = false;
    return () => {
        if (finished)
            return;
        finished = true;
        inFlight -= 1;
    };
}
function handleDataIpc(channel, listener) {
    const invoke = (event, ...args) => {
        const finish = beginDataOperation();
        if (!finish)
            throw new Error('application data migration in progress');
        let pending = false;
        try {
            const result = listener(event, ...args);
            if (result != null && typeof result.then === 'function') {
                // Keep admission closed until the returned async work actually settles.
                const tracked = Promise.resolve(result).finally(finish);
                pending = true;
                return tracked;
            }
            return result;
        }
        finally {
            if (!pending)
                finish();
        }
    };
    electron_1.ipcMain.handle(channel, (event, ...args) => firstFrame
        ? firstFrame.then(() => invoke(event, ...args))
        : invoke(event, ...args));
}
