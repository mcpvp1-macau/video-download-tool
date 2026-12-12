"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onLiveCount = onLiveCount;
exports.publishLiveCount = publishLiveCount;
exports.acceptLiveCountLine = acceptLiveCountLine;
const listeners = new Set();
function onLiveCount(listener) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}
function publishLiveCount(count) {
    for (const listener of listeners)
        listener(count);
}
function acceptLiveCountLine(line) {
    const match = /^DOUZY_LIVE_COUNT (\d{1,9})$/.exec(line);
    if (!match)
        return false;
    publishLiveCount(Number(match[1]));
    return true;
}
