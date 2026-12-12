"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.keepMainWindowInBackground = keepMainWindowInBackground;
const electron_1 = require("electron");
const single_instance_1 = require("./single-instance");
const TRAY_ICON_SIZE = 32;
function createWindowsTray(iconPath, open) {
    let tray;
    try {
        const chinese = electron_1.app.getLocale().toLowerCase().startsWith('zh');
        const icon = electron_1.nativeImage.createFromPath(iconPath);
        if (icon.isEmpty())
            throw new Error('Video Download Tool tray icon is missing');
        tray = new electron_1.Tray(icon.resize({ width: TRAY_ICON_SIZE, height: TRAY_ICON_SIZE }));
        tray.setToolTip('Video Download Tool');
        tray.setContextMenu(electron_1.Menu.buildFromTemplate([
            { label: chinese ? '打开 视频下载工具' : 'Open Video Download Tool', click: open },
            { type: 'separator' },
            { label: chinese ? '退出 视频下载工具' : 'Quit Video Download Tool', click: () => electron_1.app.quit() },
        ]));
        tray.on('click', open);
        return tray;
    }
    catch (error) {
        tray?.destroy();
        console.warn('Windows tray unavailable:', error);
        return undefined;
    }
}
function minimizeOrQuit(window) {
    const chinese = electron_1.app.getLocale().toLowerCase().startsWith('zh');
    const choice = electron_1.dialog.showMessageBoxSync(window, {
        type: 'question',
        title: 'Video Download Tool',
        message: chinese ? '系统托盘不可用。最小化到任务栏可以让后台任务继续运行。'
            : 'The system tray is unavailable. Minimize to the taskbar to keep background tasks running.',
        buttons: chinese ? ['最小化', '退出 视频下载工具'] : ['Minimize', 'Quit Video Download Tool'],
        defaultId: 0,
        cancelId: 0,
    });
    if (choice === 0)
        window.minimize();
    else
        electron_1.app.quit();
}
function keepMainWindowInBackground(window, options) {
    const isWindows = process.platform === 'win32';
    if (!isWindows && process.platform !== 'darwin')
        return;
    const open = () => {
        if (!options.isQuitting())
            (0, single_instance_1.showMainWindow)(window);
    };
    const tray = isWindows ? createWindowsTray(options.iconPath, open) : undefined;
    window.on('close', event => {
        if (options.isQuitting())
            return;
        event.preventDefault();
        if (isWindows && !tray)
            minimizeOrQuit(window);
        else
            window.hide();
    });
    if (tray)
        window.on('closed', () => tray.destroy());
}
