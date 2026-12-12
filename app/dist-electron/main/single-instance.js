"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showMainWindow = showMainWindow;
exports.configureSingleInstance = configureSingleInstance;
const e2e_background_1 = require("./e2e-background");
function showMainWindow(win) {
    if (!win || win.isDestroyed() || (0, e2e_background_1.backgroundE2E)())
        return;
    if (win.isMinimized())
        win.restore();
    win.show();
    win.focus();
}
function configureSingleInstance(app, getMainWindow, lockDir) {
    // A relocated profile must not acquire an independent application lock.
    const previous = lockDir ? app.getPath?.('userData') : undefined;
    if (lockDir)
        app.setPath?.('userData', lockDir);
    let acquired;
    try {
        acquired = app.requestSingleInstanceLock();
    }
    finally {
        if (previous)
            app.setPath?.('userData', previous);
    }
    if (!acquired) {
        app.quit();
        return false;
    }
    app.on('second-instance', () => showMainWindow(getMainWindow()));
    return true;
}
