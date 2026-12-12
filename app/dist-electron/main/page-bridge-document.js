"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageBridgeDocument = exports.BridgeFailure = void 0;
const DEFAULT_PAGE_URL = 'https://www.douyin.com/user/self';
const DEFAULT_READY_TIMEOUT_MS = 20_000;
const DEFAULT_READY_POLL_MS = 500;
const DEFAULT_REQUEST_TIMEOUT_MS = 30_000;
const DEFAULT_IDLE_MS = 120_000;
const NET_ERR_ABORTED = -3;
const READY_SCRIPT = "typeof window.bdms === 'object' && window.bdms !== null && " +
    "typeof window.byted_acrawler === 'object' && window.byted_acrawler !== null";
class BridgeFailure extends Error {
    code;
    keepWindow;
    // 页面主动报告请求超时时，仍可复用健康窗口。
    constructor(code, message, keepWindow = false) {
        super(message);
        this.code = code;
        this.keepWindow = keepWindow;
    }
}
exports.BridgeFailure = BridgeFailure;
/** 启动导航可以经过同源入口页，只有通过 SDK 检查的最终文档能接收业务请求。 */
class PageBridgeDocument {
    win;
    deps;
    frame = null;
    lifetime = new AbortController();
    idleTimer;
    ready;
    constructor(win, deps) {
        this.win = win;
        this.deps = deps;
        win.on('closed', () => this.stop(new BridgeFailure('RENDERER_GONE', 'bridge window closed')));
        const contents = win.webContents;
        contents.on('render-process-gone', () => {
            this.stop(new BridgeFailure('RENDERER_GONE', 'Render process gone'));
        });
        this.ready = this.loadAndWait();
    }
    get active() {
        return !this.lifetime.signal.aborted && !this.win.isDestroyed();
    }
    cancelIdle() {
        clearTimeout(this.idleTimer);
        this.idleTimer = undefined;
    }
    armIdle(dispose) {
        this.cancelIdle();
        this.idleTimer = setTimeout(dispose, this.deps.idleMs ?? DEFAULT_IDLE_MS);
        this.idleTimer.unref?.();
    }
    dispose() {
        this.cancelIdle();
        this.stop(new BridgeFailure('RENDERER_GONE', 'bridge window closed'));
        if (!this.win.isDestroyed())
            this.win.destroy();
    }
    navigate(url, onStart) {
        const contents = this.win.webContents;
        let navigations = 0;
        let target = url;
        const onNavigation = (event) => {
            if (!event.isMainFrame || event.isSameDocument)
                return;
            navigations++;
            target = event.url ?? url;
            onStart();
        };
        const failed = (_event, errno, description, failedUrl, isMain) => {
            if (!isMain || navigations < 2)
                return;
            if (errno === NET_ERR_ABORTED && failedUrl !== target)
                return;
            this.stop(Object.assign(new Error(description || `navigation failed (${errno})`), { code: description }));
        };
        contents.on('did-start-navigation', onNavigation);
        contents.on('did-fail-load', failed);
        this.lifetime.signal.addEventListener('abort', () => {
            contents.off('did-start-navigation', onNavigation);
            contents.off('did-fail-load', failed);
        }, { once: true });
        this.win.loadURL(url).catch((error) => {
            // Electron 会因第二次导航而拒绝最初的 loadURL。最终页的成败由自己的主框架事件决定。
            if (navigations > 1 && (error.code === 'ERR_ABORTED' || error.errno === NET_ERR_ABORTED))
                return;
            this.stop(error);
        });
    }
    async load(url, probe) {
        const origin = new URL(url).origin;
        const contents = this.win.webContents;
        let started = false;
        let cancelProbe = () => { };
        let accept;
        const ready = new Promise(resolve => { accept = resolve; });
        const onNavigation = () => {
            started = true;
            cancelProbe();
            // 已经放行业务的文档不能换页后继续使用，也不能重发在途请求。
            if (this.frame)
                this.stop(new BridgeFailure('PAGE_LOAD_FAILED', 'bridge document replaced'));
        };
        const committed = () => {
            if (!started || this.lifetime.signal.aborted)
                return;
            cancelProbe();
            const frame = contents.mainFrame;
            if (frame.origin !== origin) {
                this.stop(new BridgeFailure('PAGE_LOAD_FAILED', 'unexpected bridge document origin'));
                return;
            }
            const attempt = new AbortController();
            const onDom = () => {
                void probe(frame, attempt.signal).then(() => {
                    if (attempt.signal.aborted)
                        return;
                    this.frame = frame;
                    accept();
                }, error => { if (!attempt.signal.aborted)
                    this.stop(error); });
            };
            cancelProbe = () => {
                frame.off('dom-ready', onDom);
                attempt.abort();
            };
            frame.once('dom-ready', onDom);
        };
        contents.on('did-navigate', committed);
        try {
            await this.whileActive(async () => {
                this.navigate(url, onNavigation);
                return ready;
            });
        }
        finally {
            contents.off('did-navigate', committed);
            cancelProbe();
        }
    }
    execute(script) {
        return this.whileActive(async () => {
            if (!this.frame || this.frame !== this.win.webContents.mainFrame) {
                throw new BridgeFailure('PAGE_LOAD_FAILED', 'bridge document missing');
            }
            // Electron 29 的 webContents.executeJavaScript 会等到 load，已提交的主框架可在 DOM 就绪时执行。
            return this.frame.executeJavaScript(script, true);
        });
    }
    async request(script) {
        await this.ready;
        const timeoutMs = this.deps.requestTimeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS;
        let timer;
        const timeout = new Promise((_, reject) => {
            timer = setTimeout(() => reject(new BridgeFailure('TIMEOUT', `page fetch exceeded ${timeoutMs}ms`)), timeoutMs);
        });
        try {
            return await Promise.race([this.execute(script), timeout]);
        }
        finally {
            if (timer)
                clearTimeout(timer);
        }
    }
    async loadAndWait() {
        const readyTimeoutMs = this.deps.readyTimeoutMs ?? DEFAULT_READY_TIMEOUT_MS;
        const pollMs = this.deps.readyPollMs ?? DEFAULT_READY_POLL_MS;
        const started = performance.now();
        const deadline = started + readyTimeoutMs;
        const notReady = new BridgeFailure('PAGE_LOAD_FAILED', `page SDK not ready within ${readyTimeoutMs}ms`);
        const timer = setTimeout(() => this.stop(notReady), readyTimeoutMs);
        let stage = 'page_navigation';
        let stageStarted = started;
        const logStage = (outcome, code = '') => {
            const duration = Math.round(performance.now() - stageStarted);
            this.deps.log(`page-bridge timing stage=${stage} outcome=${outcome} duration_ms=${duration}${code}`);
        };
        try {
            const url = this.deps.pageUrl ?? DEFAULT_PAGE_URL;
            await this.load(url, async (frame, signal) => {
                if (stage === 'page_navigation') {
                    logStage('ok');
                    stage = 'page_ready';
                    stageStarted = performance.now();
                }
                while (performance.now() < deadline) {
                    const ready = await this.whileActive(() => frame.executeJavaScript(READY_SCRIPT, true), signal);
                    if (performance.now() >= deadline)
                        break;
                    if (ready === true)
                        return;
                    await this.waitForPoll(Math.min(pollMs, deadline - performance.now()), signal);
                }
                throw notReady;
            });
            logStage('ok');
        }
        catch (error) {
            const rawCode = error?.code;
            const code = typeof rawCode === 'string' && /^ERR_[A-Z_]+$/.test(rawCode) ? ` code=${rawCode}` : '';
            logStage(error === notReady ? 'timeout' : 'error', code);
            throw error;
        }
        finally {
            clearTimeout(timer);
        }
    }
    async waitForPoll(ms, signal) {
        let timer;
        try {
            await this.whileActive(() => new Promise(resolve => { timer = setTimeout(resolve, ms); }), signal);
        }
        finally {
            clearTimeout(timer);
        }
    }
    stop(error) {
        this.lifetime.abort(error);
    }
    async whileActive(work, signal = this.lifetime.signal) {
        signal.throwIfAborted();
        if (this.win.isDestroyed())
            throw new BridgeFailure('RENDERER_GONE', 'bridge window closed');
        let onStop;
        const stopped = new Promise((_, reject) => {
            onStop = () => reject(signal.reason);
            signal.addEventListener('abort', onStop, { once: true });
        });
        try {
            return await Promise.race([stopped, work()]);
        }
        finally {
            signal.removeEventListener('abort', onStop);
        }
    }
}
exports.PageBridgeDocument = PageBridgeDocument;
