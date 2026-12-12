"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const e2e_background_1 = require("./e2e-background");
const electron_1 = require("electron");
const single_instance_1 = require("./single-instance");
const user_data_dir_1 = require("./user-data-dir");
// Keep path-bound stores, sessions and sidecar imports behind this bootstrap.
// The fixed lock serializes both profile startup and offline migration.
let application;
try {
    (0, e2e_background_1.configureE2EActivation)(electron_1.app);
    const context = (0, user_data_dir_1.createDataBootstrapContext)(electron_1.app);
    if ((0, single_instance_1.configureSingleInstance)(electron_1.app, () => application?.getMainWindow() ?? null, context.controlDir)) {
        (0, user_data_dir_1.initializeDataDirectory)(electron_1.app, context);
        const runtime = require('./application');
        application = runtime.startApplication(context);
    }
}
catch (error) {
    console.error('[userData] bootstrap failed:', error);
    if (!(0, e2e_background_1.backgroundE2E)())
        electron_1.dialog.showErrorBox('Video Download Tool - Application data unavailable', '无法打开应用数据目录。请确认数据磁盘已连接、目录存在且可读写，然后重新启动。\n' +
            'Could not open the application data folder. Reconnect the data disk and check folder permissions, then restart.\n\n' +
            String(error));
    electron_1.app.exit(1);
}
