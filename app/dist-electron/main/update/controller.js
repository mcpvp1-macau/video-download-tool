"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorCodeFor = errorCodeFor;
exports.createUpdateController = createUpdateController;
const node_path_1 = __importDefault(require("node:path"));
const update_manifest_1 = require("../update-manifest");
const mac_install_1 = require("./mac-install");
const VERIFICATION = /signature|sha256|identity|mismatch|bundle id|version/i;
// net::ERR_* 是 Electron net.request（默认传输）的错误，如 net::ERR_INTERNET_DISCONNECTED
const CHROMIUM_NET_ERROR = /net::ERR_/;
const NETWORK = /redirect|HTTP|network|fetch|timed? ?out|ENOTFOUND|ECONN|net::/i;
const BUSY_PHASES = new Set(['downloading', 'ready', 'installing']);
const QUIET_BACKGROUND_PHASES = new Set(['idle', 'error']);
// Ruling R26：顺序有意义。清单与更新源不同步（发版途中）可重试，先于「mismatch」判定。
// 传输层错误先于校验关键字：net::ERR_SSL_VERSION_OR_CIPHER_MISMATCH 带「mismatch」，却与更新包无关。
// Ruling R27：归不了类的失败用通用的 failed；install 专指「上次替换失败、已恢复原版本」，只由 reportPreviousInstall 产生。
function errorCodeFor(error) {
    const text = String(error instanceof Error ? error.message : error);
    if (/update feed does not match/.test(text))
        return 'network';
    if (error instanceof update_manifest_1.UpdateManifestError)
        return 'verification';
    if (CHROMIUM_NET_ERROR.test(text))
        return 'network';
    if (VERIFICATION.test(text))
        return 'verification';
    if (NETWORK.test(text))
        return 'network';
    return 'failed';
}
const ready = (version) => ({ phase: 'ready', version, canInstallInApp: true });
const available = (version) => ({ phase: 'available', version, canInstallInApp: true });
// 用类而不是闭包工厂，每个方法各自短小；调用方一律 controller.method() 调用，不要把方法摘下来单独传
class Controller {
    deps;
    current = { phase: 'idle' };
    manifest = null;
    staged = null;
    pendingInstall = false;
    // 检查按发起顺序编号；committedSeq 是已落定结果对应的最新编号（download() 开始时也会抬高它），
    // 编号不高于它的检查返回时一律作废：先发起、后返回的检查不能覆盖较新的结果
    checkSeq = 0;
    committedSeq = 0;
    // 当前可取消的下载；mac 传输结束、开始暂存后置空（暂存不响应取消）
    abort = null;
    appPath;
    key;
    constructor(deps) {
        this.deps = deps;
        this.appPath = (0, mac_install_1.appBundleFromExecPath)(deps.execPath);
        this.key = (0, update_manifest_1.platformKey)(deps.platform, deps.arch);
    }
    status() {
        return this.current;
    }
    // Ruling R16：每个 await 之后都要重查——检查途中用户可能已点「立即更新」，
    // 返回时不能覆盖下载中 / 待重启 / 安装中，也不能换掉下载正在用的清单；
    // 也不能覆盖更晚发起的检查、或检查发起后才开始的下载已经落定的结果
    async check(options = {}) {
        const seq = ++this.checkSeq;
        if (this.stale(seq))
            return this.current;
        try {
            const manifest = await this.deps.loadManifest();
            if (this.stale(seq))
                return this.current;
            if (!(0, update_manifest_1.isNewerVersion)(manifest.version, this.deps.currentVersion)) {
                this.manifest = manifest;
                return this.commit(seq, { phase: 'idle' });
            }
            const canInstallInApp = await this.canInstallInApp(manifest);
            if (this.stale(seq))
                return this.current;
            this.manifest = manifest;
            return this.commit(seq, { phase: 'available', version: manifest.version, canInstallInApp });
        }
        catch (error) {
            return this.checkFailed(seq, error, options.background === true);
        }
    }
    async download() {
        const target = this.installTarget();
        if (!target)
            return;
        const { file, version } = target;
        // 下载开始前发起、尚未返回的检查都作废，不能覆盖下载留下的结果（包括下载失败的 error）
        this.committedSeq = this.checkSeq;
        const job = new AbortController();
        this.abort = job;
        this.set({ phase: 'downloading', version, percent: 0, canInstallInApp: true });
        try {
            const result = this.deps.platform === 'darwin'
                ? await this.downloadMac(file, version, job)
                : await this.deps.win.download(file, this.progressFor(version, job), version);
            // Ruling R10：取消之后才落定的结果一律忽略，状态已由 cancel() 置回 available
            if (job.signal.aborted)
                return;
            this.staged = this.deps.platform === 'darwin' ? result : null;
            this.set(ready(version));
        }
        catch (error) {
            if (!job.signal.aborted)
                this.set({ phase: 'error', version, errorCode: errorCodeFor(error) });
        }
        finally {
            if (this.abort === job)
                this.abort = null;
        }
    }
    cancel() {
        if (!this.abort || this.current.phase !== 'downloading')
            return;
        this.abort.abort();
        this.abort = null;
        this.set(available(this.current.version));
    }
    install() {
        if (this.current.phase !== 'ready')
            return;
        this.pendingInstall = true;
        this.set({ phase: 'installing', version: this.current.version, canInstallInApp: true });
        this.deps.quit();
    }
    abortPendingInstall() {
        if (!this.pendingInstall)
            return;
        this.pendingInstall = false;
        this.set(ready(this.current.version));
    }
    runPendingInstallOnExit() {
        if (!this.pendingInstall)
            return 'exit-now';
        this.pendingInstall = false;
        try {
            if (this.deps.platform === 'win32') {
                this.deps.win.install();
                return 'handled';
            }
            if (this.staged && this.appPath)
                this.deps.mac.launchSwap(this.appPath, this.staged);
        }
        catch (error) {
            // 拉不起安装器 / 替换脚本时照常退出：下次启动仍是旧版本，可以再试
            console.warn('update install on exit failed', error);
        }
        return 'exit-now';
    }
    async reportPreviousInstall() {
        if (this.deps.platform !== 'darwin' || !this.appPath)
            return false;
        const result = await this.deps.mac.readSwapResult().catch(() => null);
        const failed = Boolean(result && !result.ok);
        if (failed) {
            const reason = result?.reason;
            this.set({ phase: 'error', errorCode: 'install', ...(reason ? { message: reason } : {}), canInstallInApp: false });
        }
        await this.deps.mac.cleanupLeftovers(this.appPath).catch(() => undefined);
        return failed;
    }
    set(next) {
        this.current = next;
        this.deps.broadcast(next);
        return next;
    }
    busy() {
        return BUSY_PHASES.has(this.current.phase);
    }
    stale(seq) {
        return this.busy() || seq <= this.committedSeq;
    }
    commit(seq, next) {
        this.committedSeq = seq;
        return this.set(next);
    }
    checkFailed(seq, error, background) {
        if (this.stale(seq))
            return this.current;
        // Ruling R28：已确认的更新不因一次检查失败（多是后台 6 小时检查碰上断网）被撤掉
        const keepsOffer = this.current.phase === 'available' && this.manifest !== null;
        // Ruling R40：后台检查失败不新建错误、不广播，否则连不上 GitHub 的用户每 6 小时弹一次失败提示；
        // 启动与手动检查照常报错。不推进水位：更早发起、仍在途的检查照常落定
        const quiet = background && QUIET_BACKGROUND_PHASES.has(this.current.phase);
        if (keepsOffer || quiet) {
            console.warn('update check failed; keeping the current status', error);
            return this.current;
        }
        return this.commit(seq, { phase: 'error', errorCode: errorCodeFor(error) });
    }
    async canInstallInApp(manifest) {
        if (!this.key || !manifest.files[this.key])
            return false;
        if (this.deps.platform === 'win32')
            return true;
        if (this.deps.platform !== 'darwin' || !this.appPath)
            return false;
        return (await this.deps.mac.checkInstallable(this.appPath)) === null;
    }
    installTarget() {
        const { manifest, key, current } = this;
        if (!manifest || !key || current.phase !== 'available' || !current.canInstallInApp)
            return null;
        if (this.deps.platform === 'darwin' && !this.appPath)
            return null;
        const file = manifest.files[key];
        return file ? { file, version: manifest.version } : null;
    }
    // 每个百分比只广播一次：下载按块回调，逐块发 IPC 会刷屏
    progressFor(version, job) {
        return (percent) => {
            if (job.signal.aborted || (this.current.phase === 'downloading' && this.current.percent === percent))
                return;
            this.set({ phase: 'downloading', version, percent, canInstallInApp: true });
        };
    }
    async downloadMac(file, version, job) {
        const zip = node_path_1.default.join(this.deps.workDir, version, file.name);
        const urls = this.deps.assetUrls(version, file.name);
        await this.deps.download({ urls, dest: zip, file, signal: job.signal, onProgress: this.progressFor(version, job) });
        if (job.signal.aborted || !this.appPath)
            return null;
        // 暂存（解压 + codesign 校验）不可中断；此时再取消会和下一次下载争用同一个目录
        if (this.abort === job)
            this.abort = null;
        return this.deps.mac.stage(zip, this.appPath, version);
    }
}
function createUpdateController(deps) {
    return new Controller(deps);
}
