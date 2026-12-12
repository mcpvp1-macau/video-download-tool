"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isSidecarIntegrityError = isSidecarIntegrityError;
exports.quitWithIntegrityNotice = quitWithIntegrityNotice;
const electron_1 = require("electron");
const sidecar_manifest_signature_1 = require("./sidecar-manifest-signature");
const releases_1 = require("../shared/releases");
// sidecar 完整性校验失败（文件缺失 / 多余 / 被改、清单验签不过）时给用户的可操作提示。
// 最常见的原因是安全软件拦截或隔离了安装文件（360 的「关键程序DLL」防护会拦 ucrtbase.dll），
// 只弹一句「Python 服务未能启动」用户无从下手。完整性失败不会自愈，提示后一律退出。
// sidecar-integrity.ts / sidecar-manifest-signature.ts 抛出的报错前缀；改那边的文案要同步这里
// （sidecar-integrity-notice.test.ts 会逐条核对）。`sidecar runtime file was not verified` 是调用方
// 索取了未入账的文件（代码 bug，见 common-mistakes「TDLib 可选」），不能提示用户重装，故不列入。
const INTEGRITY_ERROR_PREFIXES = [
    'sidecar checksum ',
    'sidecar manifest signature',
    'sidecar runtime changed',
    'sidecar runtime file is unsafe',
    'no checksum entries for ',
];
const DOWNLOAD_BUTTON = 0;
const QUIT_BUTTON = 1;
const NOTICE_MESSAGE = '视频下载工具 的安装文件不完整或已被修改，后台服务无法启动。';
const WINDOWS_STEPS = [
    '最常见的原因是安全软件（如 360安全卫士、火绒）在安装时或安装后拦截、隔离了程序文件。请按以下步骤处理：',
    '',
    '1. 在安全软件的隔离区 / 恢复区中恢复 视频下载工具 的文件，并把 视频下载工具 的安装文件夹加入信任列表；',
    '2. 如果仍无法启动：卸载 视频下载工具，删除安装文件夹，再下载并安装最新版本（安装过程中安全软件弹出提示时请选择「允许」）。',
].join('\n');
// macOS 没有 360/火绒 与「卸载」：常见原因是程序包被会改写内容的工具复制过，或更新被中断
const MAC_STEPS = [
    '常见原因是程序包在复制或更新时被改动（例如用会改写文件的工具拷贝，或更新过程被中断）。请按以下步骤处理：',
    '',
    '1. 退出 视频下载工具，把「应用程序」文件夹里的 视频下载工具.app 移到废纸篓；',
    '2. 下载最新版本，打开安装包后把 视频下载工具 拖入「应用程序」文件夹。',
].join('\n');
function noticeSteps(platform) {
    return platform === 'darwin' ? MAC_STEPS : WINDOWS_STEPS;
}
function errorMessage(err) {
    return err instanceof Error ? err.message : String(err);
}
function isSidecarIntegrityError(err) {
    const message = errorMessage(err);
    return INTEGRITY_ERROR_PREFIXES.some((prefix) => message.startsWith(prefix));
}
/**
 * 弹出完整性失败提示，选「前往下载」时打开最新发布页；无论选什么、打开是否成功，最后都退出。
 * 用同步弹窗：与原来的 showErrorBox 一样阻塞主进程，提示不会被可点击的主窗口盖住。
 */
async function quitWithIntegrityNotice(err, platform = process.platform) {
    console.error('[runtime] sidecar integrity check failed:', err);
    try {
        if (errorMessage(err).startsWith(sidecar_manifest_signature_1.SIDECAR_FILE_UNAVAILABLE)) {
            electron_1.dialog.showMessageBoxSync({
                type: 'error',
                title: '启动失败',
                message: '无法读取 视频下载工具 的安装文件，后台服务无法完成校验。',
                detail: `请关闭可能占用文件的程序，等待安全软件扫描完成后重新启动 视频下载工具 重试。如果仍然失败，请检查当前账户对该文件的读取权限。\n\n技术信息：${String(err)}`,
                buttons: ['退出'],
                defaultId: 0,
                cancelId: 0,
                noLink: true,
            });
            return;
        }
        const response = electron_1.dialog.showMessageBoxSync({
            type: 'error',
            title: '启动失败',
            message: NOTICE_MESSAGE,
            detail: `${noticeSteps(platform)}\n\n技术信息：${String(err)}`,
            buttons: ['前往下载', '退出'],
            defaultId: DOWNLOAD_BUTTON,
            cancelId: QUIT_BUTTON,
            noLink: true,
        });
        if (response === DOWNLOAD_BUTTON)
            await electron_1.shell.openExternal(releases_1.RELEASES_LATEST_URL);
    }
    catch (error) {
        console.error('[runtime] integrity notice failed:', error);
    }
    finally {
        electron_1.app.quit();
    }
}
