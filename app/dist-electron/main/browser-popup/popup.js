"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrowserPopup = exports.POPUP_KEEP_ALIVE_MS = exports.BROWSER_POPUP_STATE_CHANNEL = void 0;
const browserPopup_1 = require("../../shared/browserPopup");
const frame_1 = require("./frame");
const guard_1 = require("./guard");
const policy_1 = require("./policy");
exports.BROWSER_POPUP_STATE_CHANNEL = 'browserPopup:state';
// 关掉弹窗后网页先留着：这段时间内再从同一个入口打开，回到原来的页面（付款到一半的订单还在）
exports.POPUP_KEEP_ALIVE_MS = 30 * 60 * 1000;
// Chromium 的 ERR_ABORTED：被新的导航打断，不算没打开
const ERR_ABORTED = -3;
/**
 * 一个应用窗口上的浏览器弹窗。网页区域的位置由渲染层报来：报到之前、出错时、关掉后网页都不挂在窗口上，
 * 渲染层画的外框和出错提示才看得见。Esc、Cmd/Ctrl+W 在网页或应用窗口里都只关弹窗。
 */
class BrowserPopup {
    host;
    deps;
    view = null;
    /** 当初打开的入口：同一入口重开时恢复原页面，「在浏览器中打开」也只开它（不带订单凭证的地址） */
    entry = '';
    retryUrl = '';
    visible = false;
    attached = false;
    loading = false;
    failed = false;
    /** 这次加载有页面落地了（入口在重定向途中被拦下时一直是 false，弹窗里只有空白） */
    committed = false;
    bounds = null;
    keepAlive = null;
    disposed = false;
    unsubscribeClosed;
    constructor(host, deps) {
        this.host = host;
        this.deps = deps;
        host.contents.on('before-input-event', this.onCloseKey);
        host.contents.on('did-start-navigation', this.onHostNavigation);
        host.contents.on('render-process-gone', this.dispose);
        this.unsubscribeClosed = host.onClosed(this.dispose);
    }
    isHost(contents) {
        return !this.disposed && contents === this.host.contents;
    }
    /** 非网页链接、窗口已关时返回 false。 */
    open(url) {
        if (this.disposed || this.host.isDestroyed())
            return false;
        if ((0, policy_1.classifyNavigation)(url, this.deps.origins) !== 'allow')
            return false;
        this.stopKeepAlive();
        if (this.view?.contents.isDestroyed())
            this.dropView();
        const resume = this.view !== null && url === this.entry && !this.failed;
        this.view ??= this.createView();
        this.visible = true;
        if (!resume) {
            this.entry = url;
            this.navigate(url);
        }
        this.publish();
        return true;
    }
    close() {
        if (!this.visible)
            return;
        this.visible = false;
        this.bounds = null;
        this.layout();
        this.publish();
        if (!this.host.contents.isDestroyed())
            this.host.contents.focus();
        this.startKeepAlive();
    }
    reload() {
        if (!this.view || !this.visible)
            return;
        if (!this.failed) {
            this.view.contents.reload();
            return;
        }
        this.navigate(this.retryUrl || this.entry);
        this.publish();
    }
    back() {
        const page = this.view?.contents;
        if (!this.visible || !page || page.isDestroyed() || !page.canGoBack())
            return;
        this.failed = false;
        this.loading = true;
        this.layout();
        page.goBack();
        this.publish();
    }
    /** 直链附件没有可显示的页面，开始下载后恢复原工作区；已有网页中的下载保持网页可见。 */
    downloadStarted(contents) {
        if (this.view?.contents === contents && !this.committed)
            this.close();
    }
    async openExternal() {
        if (!this.visible || !this.entry)
            return;
        try {
            await this.deps.openExternal(this.entry);
            this.close();
        }
        catch (error) {
            this.deps.log(`open in system browser failed: ${(0, frame_1.describeError)(error)}`);
        }
    }
    /** 渲染层报来的网页区域（CSS 像素） */
    setBounds(value) {
        const rect = (0, frame_1.toRect)(value);
        if (!rect || !this.visible)
            return;
        this.bounds = rect;
        this.layout();
    }
    state() {
        const contents = this.view?.contents;
        if (!this.visible || !contents || contents.isDestroyed())
            return browserPopup_1.CLOSED_BROWSER_POPUP;
        const url = contents.getURL() || this.entry;
        const title = (0, frame_1.readableTitle)(contents.getTitle(), url);
        return { open: true, title, ...(0, frame_1.describeUrl)(url), loading: this.loading, failed: this.failed, canGoBack: contents.canGoBack() };
    }
    dispose = () => {
        if (this.disposed)
            return;
        this.disposed = true;
        this.stopKeepAlive();
        this.unsubscribeClosed();
        const contents = this.host.contents;
        if (!contents.isDestroyed()) {
            contents.removeListener('before-input-event', this.onCloseKey);
            contents.removeListener('did-start-navigation', this.onHostNavigation);
            contents.removeListener('render-process-gone', this.dispose);
        }
        const wasVisible = this.visible;
        this.visible = false;
        this.dropView();
        if (wasVisible)
            this.publish();
        this.deps.onDisposed();
    };
    createView() {
        const view = this.deps.createView();
        const page = view.contents;
        const live = () => this.view?.contents === page;
        page.on('did-start-loading', () => live() && this.setLoading(true));
        page.on('did-stop-loading', () => live() && this.setLoading(false));
        page.on('did-fail-load', (_event, code, _description, url, isMainFrame) => {
            if (live() && isMainFrame && code !== ERR_ABORTED)
                this.fail(url);
        });
        page.on('render-process-gone', () => live() && this.fail(''));
        page.on('did-navigate', () => live() && this.onCommitted());
        page.on('did-navigate-in-page', () => live() && this.publish());
        page.on('page-title-updated', () => live() && this.publish());
        page.on('before-input-event', this.onCloseKey);
        const { origins, log } = this.deps;
        (0, guard_1.guardNavigation)(page, {
            origins, log,
            navigate: (url) => { if (live()) {
                this.navigate(url, true);
                this.publish();
            } },
            onRefused: (verdict) => live() && this.onRefused(verdict),
        });
        return view;
    }
    navigate(url, retainDocument = false) {
        const view = this.view;
        if (!view)
            return;
        this.failed = false;
        if (!retainDocument)
            this.committed = false;
        this.loading = true;
        this.retryUrl = url;
        this.layout();
        view.contents.loadURL(url).catch(() => {
            /* 没打开由 did-fail-load 处理 */
        });
    }
    layout() {
        const view = this.view;
        if (!view)
            return;
        if (!this.visible || this.failed || !this.bounds) {
            if (this.attached)
                view.detach();
            this.attached = false;
            return;
        }
        view.setBounds((0, frame_1.scaleRect)(this.bounds, this.host.contents.getZoomFactor()));
        if (this.attached)
            return;
        view.attach();
        this.attached = true;
        view.contents.focus();
    }
    setLoading(loading) {
        if (this.loading === loading)
            return;
        this.loading = loading;
        this.publish();
    }
    fail(url) {
        if (url)
            this.retryUrl = url;
        this.failed = true;
        this.loading = false;
        this.layout();
        this.publish();
    }
    onCommitted() {
        this.committed = true;
        this.publish();
    }
    // 入口尚未落地就跳到被禁止的协议，显示错误提示，避免只留下空白。
    onRefused(_verdict) {
        if (this.committed || !this.visible)
            return;
        this.failed = true;
        this.fail('');
    }
    onCloseKey = (event, input) => {
        if (!this.visible || !(0, frame_1.isCloseKey)(input))
            return;
        event.preventDefault();
        this.close();
    };
    // 应用页面整页重载（菜单的「重新加载」、渲染进程崩溃）后它不再记得弹窗：直接收掉
    onHostNavigation = (details) => {
        if (details.isMainFrame && !details.isSameDocument)
            this.dispose();
    };
    publish = () => {
        if (this.host.isDestroyed() || this.host.contents.isDestroyed())
            return;
        this.host.contents.send(exports.BROWSER_POPUP_STATE_CHANNEL, this.state());
    };
    startKeepAlive() {
        this.stopKeepAlive();
        this.keepAlive = setTimeout(() => {
            this.keepAlive = null;
            if (!this.visible)
                this.dropView();
        }, exports.POPUP_KEEP_ALIVE_MS);
        this.keepAlive.unref?.();
    }
    stopKeepAlive() {
        if (this.keepAlive)
            clearTimeout(this.keepAlive);
        this.keepAlive = null;
    }
    dropView() {
        const view = this.view;
        this.view = null;
        this.attached = false;
        this.failed = false;
        this.committed = false;
        this.loading = false;
        this.entry = '';
        this.retryUrl = '';
        view?.destroy();
    }
}
exports.BrowserPopup = BrowserPopup;
