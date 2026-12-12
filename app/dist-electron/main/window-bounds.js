"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveMainWindowBounds = resolveMainWindowBounds;
function resolveMainWindowBounds(workArea) {
    const width = Math.min(1440, workArea.width);
    const height = Math.min(900, workArea.height);
    return {
        width,
        height,
        minWidth: Math.min(820, width),
        minHeight: Math.min(580, height),
    };
}
