"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productionMenuTemplate = productionMenuTemplate;
exports.installApplicationMenu = installApplicationMenu;
const electron_1 = require("electron");
/**
 * SPEC H2：非 dev 构建用自定义应用菜单替换 Electron 默认菜单。默认菜单的 View 角色自带
 * 「切换开发者工具」（Cmd+Alt+I / Ctrl+Shift+I）与「强制重新加载」；这里按 Electron 默认菜单
 * 逐项重建，只去掉这两项：
 * - App：macOS 的 appMenu（关于 / 隐藏 / 退出）+ fileMenu（Cmd+W 关闭窗口）；Windows 没有 App
 *   菜单，fileMenu 就是它（退出）。
 * - Edit：必须保留。macOS 输入框里的 Cmd+C/V/X/A 只靠它的加速键，删掉就粘贴不了链接（核心操作）。
 * - View：刷新、缩放（Cmd/Ctrl + = / - / 0）、全屏（macOS Ctrl+Cmd+F、Windows F11）。
 * - Window：最小化 / 缩放等窗口角色。
 * - Help：macOS 由系统补上搜索框；Windows 不能是空下拉，放「关于」（名称与版本）。
 */
// 菜单里的产品名必须显式写：about / hide / quit / appMenu 角色的默认文字取 app.name，而 app.name
// 是 package.json 的 name（douyin-downloader-desktop）。不能改 name 或加 productName：macOS 钥匙串
// 条目「<app.name> Safe Storage」会跟着换，老用户的授权、购买记录、Telegram 密钥就解不开了。
const PRODUCT_NAME = '视频下载工具';
// Electron 默认 appMenu 的条目与顺序，只把带 app.name 的三项改成产品名。
const MAC_APP_SUBMENU = [
    { role: 'about', label: `About ${PRODUCT_NAME}` },
    { type: 'separator' },
    { role: 'services' },
    { type: 'separator' },
    { role: 'hide', label: `Hide ${PRODUCT_NAME}` },
    { role: 'hideOthers' },
    { role: 'unhide' },
    { type: 'separator' },
    { role: 'quit', label: `Quit ${PRODUCT_NAME}` },
];
// Windows 内置 about 角色的消息框标题也取 app.name，所以自己弹。
function showAboutDialog() {
    void electron_1.dialog.showMessageBox({
        type: 'info',
        title: PRODUCT_NAME,
        message: PRODUCT_NAME,
        detail: `Version ${electron_1.app.getVersion()}`,
    });
}
const VIEW_SUBMENU = [
    { role: 'reload' },
    { type: 'separator' },
    { role: 'resetZoom' },
    { role: 'zoomIn' },
    { role: 'zoomOut' },
    { type: 'separator' },
    { role: 'togglefullscreen' },
];
function productionMenuTemplate(platform) {
    const appMenus = platform === 'darwin'
        ? [{ role: 'appMenu', label: PRODUCT_NAME, submenu: MAC_APP_SUBMENU }, { role: 'fileMenu' }]
        : [{ role: 'fileMenu' }];
    const help = platform === 'darwin'
        ? { role: 'help', submenu: [] }
        : { role: 'help', submenu: [{ label: `About ${PRODUCT_NAME}`, click: showAboutDialog }] };
    return [
        ...appMenus,
        { role: 'editMenu' },
        { label: 'View', submenu: VIEW_SUBMENU },
        { role: 'windowMenu' },
        help,
    ];
}
/** dev 构建保持 Electron 默认菜单（含开发者工具）；其余构建换成 productionMenuTemplate。 */
function installApplicationMenu(devBuild, platform = process.platform) {
    if (devBuild)
        return;
    electron_1.Menu.setApplicationMenu(electron_1.Menu.buildFromTemplate(productionMenuTemplate(platform)));
}
