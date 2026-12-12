"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showMigrationWarning = showMigrationWarning;
exports.showRestartFailure = showRestartFailure;
const electron_1 = require("electron");
// 应用数据迁移相关的系统提示框，从 application.ts 抽出。
function chinese() {
    return electron_1.app.getLocale().toLowerCase().startsWith('zh');
}
/** 启动时发现上次迁移没完成：继续用原始数据。 */
function showMigrationWarning() {
    electron_1.dialog.showMessageBoxSync({
        type: 'warning',
        title: chinese() ? '应用数据迁移失败' : 'Application data migration failed',
        message: chinese()
            ? '应用数据迁移未完成，原始数据已保留。应用将继续使用原始数据。'
            : 'Application data migration failed. The original data was retained and will continue to be used.',
        buttons: [chinese() ? '确定' : 'OK'],
    });
}
/** 迁移前无法安全停止应用：迁移已取消，应用将退出且不自动重启。 */
function showRestartFailure() {
    electron_1.dialog.showMessageBoxSync({
        type: 'error',
        title: chinese() ? '应用数据迁移失败' : 'Application data migration failed',
        message: chinese()
            ? '无法安全停止应用，迁移已取消。原始数据已保留。'
            : 'The application could not stop safely. Migration was cancelled and the original data was retained.',
        detail: chinese()
            ? '应用将退出且不会自动重启。请手动重新打开应用。'
            : 'The application will exit without restarting. Please open it again manually.',
        buttons: [chinese() ? '确定' : 'OK'],
    });
}
