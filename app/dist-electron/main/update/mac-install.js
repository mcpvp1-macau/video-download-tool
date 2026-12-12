"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.appBundleFromExecPath = appBundleFromExecPath;
exports.checkMacInstallable = checkMacInstallable;
exports.designatedRequirement = designatedRequirement;
exports.stageMacUpdate = stageMacUpdate;
exports.launchMacSwap = launchMacSwap;
exports.readSwapResult = readSwapResult;
exports.cleanupMacLeftovers = cleanupMacLeftovers;
const node_child_process_1 = require("node:child_process");
const node_fs_1 = require("node:fs");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const node_util_1 = require("node:util");
const execFileAsync = (0, node_util_1.promisify)(node_child_process_1.execFile);
const defaultExec = async (cmd, args) => execFileAsync(cmd, args, { encoding: 'utf8' });
const BUNDLE_ID = 'com.jiji262.douyin-downloader';
const SWAP_LOG = 'mac-swap.log';
const SWAP_LAST_LOG = 'mac-swap.last.log';
// 应用旁边由暂存 / 解包 / 替换脚本留下的隐藏目录，启动时清理（Ruling R13/R20）
const LEFTOVER_PREFIXES = ['.Video Download Tool.app.staged-', '.Video Download Tool.app.unpack-', '.Video Download Tool.app.backup-', '.Video Download Tool.app.failed-'];
// 备份 / 失败副本以替换脚本自己的 $$ 结尾：脚本还活着时它们可能正要被移回原位，不能删（Ruling R21）
const SWAP_OWNED = /^\.Douzy\.app\.(?:backup|failed)-(\d+)$/;
// Electron 主进程的 fs 把 .asar 当虚拟目录：fs.rm 删 .app 会在 app.asar 处 ENOTEMPTY 失败、留下半个包（真机实测），
// 所以删 .app 目录树一律走 original-fs；普通 Node（单元测试）里没有这个模块，用 node:fs。
function bundleFs() {
    if (!process.versions.electron)
        return promises_1.default;
    return require('original-fs').promises;
}
async function removeTree(target) {
    await bundleFs().rm(target, { recursive: true, force: true });
}
function appBundleFromExecPath(execPath) {
    const match = /^(.*\.app)\/Contents\/MacOS\/[^/]+$/.exec(execPath);
    return match ? match[1] : null;
}
async function checkMacInstallable(appPath) {
    if (!appPath.endsWith('.app'))
        return 'not-bundle';
    if (appPath.includes('/AppTranslocation/'))
        return 'translocated';
    try {
        await promises_1.default.access(node_path_1.default.dirname(appPath), node_fs_1.constants.W_OK);
        await promises_1.default.access(appPath, node_fs_1.constants.W_OK);
        return null;
    }
    catch {
        return 'not-writable';
    }
}
async function designatedRequirement(appPath, exec = defaultExec) {
    const { stdout, stderr } = await exec('codesign', ['-d', '-r-', appPath]);
    const line = `${stdout}\n${stderr}`.split('\n').find((l) => l.startsWith('designated =>'));
    if (!line)
        throw new Error('code signature has no designated requirement');
    return line.slice('designated =>'.length).trim();
}
// PlistBuddy 在 macOS 10.15 上就有；`plutil -extract … raw` 要到 macOS 12 才有（Ruling R18）
async function plistValue(appPath, key, exec) {
    const { stdout } = await exec('/usr/libexec/PlistBuddy', ['-c', `Print :${key}`, node_path_1.default.join(appPath, 'Contents', 'Info.plist')]);
    return stdout.trim();
}
async function stageMacUpdate(opts) {
    const exec = opts.exec ?? defaultExec;
    const parent = node_path_1.default.dirname(opts.appPath);
    const unpackDir = node_path_1.default.join(parent, `.Video Download Tool.app.unpack-${Date.now()}`);
    const staged = node_path_1.default.join(parent, `.Video Download Tool.app.staged-${Date.now()}`);
    try {
        await exec('ditto', ['-x', '-k', opts.zipPath, unpackDir]);
        await promises_1.default.rename(node_path_1.default.join(unpackDir, 'Video Download Tool.app'), staged);
        await verifyStaged(staged, opts.appPath, opts.version, exec);
        await exec('xattr', ['-dr', 'com.apple.quarantine', staged]).catch(() => undefined);
        return staged;
    }
    catch (error) {
        // 清理失败只记日志：抛出去的必须是拒收的真实原因（身份 / 版本 / 签名），否则界面报错类型不对
        await removeTree(staged).catch((cleanup) => console.warn('update staging cleanup failed', cleanup));
        throw error;
    }
    finally {
        await removeTree(unpackDir).catch((cleanup) => console.warn('update unpack cleanup failed', cleanup));
    }
}
async function verifyStaged(staged, appPath, version, exec) {
    if ((await plistValue(staged, 'CFBundleIdentifier', exec)) !== BUNDLE_ID)
        throw new Error('update bundle id mismatch');
    if ((await plistValue(staged, 'CFBundleShortVersionString', exec)) !== version)
        throw new Error('update version mismatch');
    await exec('codesign', ['--verify', '--deep', '--strict', staged]);
    const [current, next] = await Promise.all([designatedRequirement(appPath, exec), designatedRequirement(staged, exec)]);
    if (current !== next)
        throw new Error('update signing identity differs from the running app');
}
// 退出路径上紧接着就是 app.exit(0)：spawn 之前不能有任何 await，否则子进程常常根本没起来（Ruling R11）
function launchMacSwap(opts) {
    const script = node_path_1.default.join(opts.workDir, 'mac-swap.sh');
    const log = node_path_1.default.join(opts.workDir, SWAP_LOG);
    (0, node_fs_1.mkdirSync)(opts.workDir, { recursive: true });
    (0, node_fs_1.copyFileSync)(opts.scriptSource, script);
    (0, node_fs_1.rmSync)(log, { force: true });
    const child = (opts.spawnFn ?? node_child_process_1.spawn)('/bin/bash', [script, String(opts.pid), opts.appPath, opts.stagedPath, log], {
        detached: true, stdio: 'ignore',
    });
    child.unref();
}
async function readSwapResult(workDir) {
    const logPath = node_path_1.default.join(workDir, SWAP_LOG);
    const text = await promises_1.default.readFile(logPath, 'utf8').catch(() => null);
    if (!text)
        return null;
    // 留一份 last.log 便于排查；改名失败时仍删掉原日志，免得下次启动重复上报
    await promises_1.default.rename(logPath, node_path_1.default.join(workDir, SWAP_LAST_LOG)).catch(() => promises_1.default.rm(logPath, { force: true }));
    const last = text.trim().split('\n').at(-1) ?? '';
    if (last.includes('result=ok'))
        return { ok: true };
    const reason = /reason=(\S+)/.exec(last)?.[1];
    return { ok: false, reason };
}
// EPERM 说明进程存在、只是不属于当前用户；ESRCH（或 pid 超出范围）才算已经退出
function pidAlive(pid) {
    try {
        process.kill(pid, 0);
        return true;
    }
    catch (error) {
        return error.code === 'EPERM';
    }
}
function isLeftover(name) {
    if (!LEFTOVER_PREFIXES.some((prefix) => name.startsWith(prefix)))
        return false;
    const owner = SWAP_OWNED.exec(name)?.[1];
    return owner === undefined || !pidAlive(Number(owner));
}
async function cleanupMacLeftovers(appPath) {
    const parent = node_path_1.default.dirname(appPath);
    const names = await promises_1.default.readdir(parent).catch(() => []);
    const leftovers = names.filter(isLeftover);
    await Promise.all(leftovers.map((name) => removeTree(node_path_1.default.join(parent, name)).catch(() => undefined)));
}
