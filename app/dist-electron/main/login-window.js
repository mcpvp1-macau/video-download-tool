"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CAPTURE_SETTLE_MS = exports.LOGIN_PARTITION = void 0;
exports.chromeUserAgent = chromeUserAgent;
exports.mergeCookieArrays = mergeCookieArrays;
exports.hasRequiredCookies = hasRequiredCookies;
exports.hasFreshLogin = hasFreshLogin;
exports.ensureLoginSessionUserAgent = ensureLoginSessionUserAgent;
exports.readLoginCookies = readLoginCookies;
exports.clearLoginSession = clearLoginSession;
exports.openLoginWindow = openLoginWindow;
const e2e_background_1 = require("./e2e-background");
const electron_1 = require("electron");
const sidecar_1 = require("./sidecar");
const sidecarLogStore_1 = require("./stores/sidecarLogStore");
const DOUYIN_URL = 'https://www.douyin.com/';
const REQUIRED = ['sessionid_ss', 'ttwid', 'passport_csrf_token'];
// 判定"本窗口内发生了真实新登录"的会话 cookie 集:任一值相对开窗快照
// 发生变化(含从无到有)才算新鲜登录。过期会话残留的这些 cookie 名字
// 齐全但值不会自己变——只有扫码/验证通过后抖音才会重写它们。仅凭
// REQUIRED 名字齐全就捕获会把过期会话误判成登录成功,导致登录窗一闪
// 而过,用户永远来不及扫码(v0.8.0 实测事故)。
const FRESH_LOGIN_COOKIES = ['sessionid', 'sessionid_ss', 'sid_guard', 'sid_tt'];
exports.LOGIN_PARTITION = 'persist:douyin-login';
// Quiet period after the required cookie markers appear before we snapshot
// and persist the session. Long enough for Douyin's auth-cookie burst
// (sid_guard/sid_tt/uid_tt/sessionid) to finish landing, short enough to
// stay imperceptible during login. The window-close handler captures
// immediately as a fallback, so this only adds latency on the happy path.
exports.CAPTURE_SETTLE_MS = 400;
// Douyin's web frontend sniffs the User-Agent and refuses to render the
// normal homepage / login modal when it sees `Electron/...`. Spoof a
// recent macOS Chrome string so the page renders identically to a real
// browser. Also used on Windows; the OS token is platform-specific.
function chromeUserAgent() {
    const platformToken = process.platform === 'darwin'
        ? 'Macintosh; Intel Mac OS X 10_15_7'
        : process.platform === 'win32'
            ? 'Windows NT 10.0; Win64; x64'
            : 'X11; Linux x86_64';
    return (`Mozilla/5.0 (${platformToken}) AppleWebKit/537.36 ` +
        `(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36`);
}
function mergeCookieArrays(...arrs) {
    const best = new Map();
    for (const arr of arrs) {
        for (const c of arr) {
            const prev = best.get(c.name);
            if (!prev || (c.expirationDate ?? 0) >= (prev.expirationDate ?? 0)) {
                best.set(c.name, c);
            }
        }
    }
    const out = {};
    for (const [k, v] of best)
        out[k] = v.value;
    return out;
}
function hasRequiredCookies(cookies) {
    return REQUIRED.every((k) => !!cookies[k]);
}
function pickFreshLoginCookies(cookies) {
    const out = {};
    for (const name of FRESH_LOGIN_COOKIES)
        out[name] = cookies[name] ?? '';
    return out;
}
function hasFreshLogin(cookies, snapshot) {
    return FRESH_LOGIN_COOKIES.some((name) => !!cookies[name] && cookies[name] !== (snapshot[name] ?? ''));
}
/**
 * 把 Chrome UA 应用到登录分区并返回该 session。
 *
 * setUserAgent 是会话级"纯内存"状态(Electron 不落盘,app 重启即丢),
 * 而抖音前端和接口都会嗅探 `Electron/...` UA。因此任何经登录分区发请求
 * 的入口(登录窗口、self:fetch、following:fetchPage)都必须先经这里,
 * 而不能直接 session.fromPartition。幂等,可重复调用。
 */
function ensureLoginSessionUserAgent() {
    const sess = electron_1.session.fromPartition(exports.LOGIN_PARTITION);
    sess.setUserAgent(chromeUserAgent());
    denyExternalProtocolLaunch(sess);
    return sess;
}
/**
 * 拒绝登录分区页面把自定义协议交给系统打开。
 *
 * 抖音 passport SDK 在每个页面加载后用隐藏 iframe 导航 `bitbrowser://cc/`
 * 探测本机有没有装比特浏览器;Electron 默认放行 `openExternal`,Windows 对
 * 未注册协议会弹「获取打开此'bitbrowser'链接的应用」。`will-navigate` 只管
 * 主框架,拦不住 iframe;权限拦截挂在 session 上,三个窗口一并覆盖。
 * 这些窗口没有任何需要拉起外部应用的场景,一律拒绝;其余权限维持默认放行。
 */
function denyExternalProtocolLaunch(sess) {
    sess.setPermissionRequestHandler((_webContents, permission, callback, details) => {
        if (permission !== 'openExternal') {
            callback(true);
            return;
        }
        sidecarLogStore_1.sidecarLogStore.recordMain(`login session: blocked external protocol launch url=${details.externalURL ?? ''}`);
        callback(false);
    });
}
async function collectCookies(sess) {
    const [a, b, c] = await Promise.all([
        sess.cookies.get({ domain: '.douyin.com' }),
        sess.cookies.get({ domain: '.iesdouyin.com' }),
        sess.cookies.get({ domain: 'www.douyin.com' }),
    ]);
    return mergeCookieArrays(a, b, c);
}
/** 读取登录分区当前 cookie(供 page bridge 判定是否有会话)。 */
async function readLoginCookies() {
    return collectCookies(ensureLoginSessionUserAgent());
}
async function clearLoginSession() {
    const sess = electron_1.session.fromPartition(exports.LOGIN_PARTITION);
    await sess.clearStorageData();
    await sess.clearCache();
}
// 会话有效性探测端点:与 ipc.ts 的 self:fetch 同一端点与参数集(此处
// 只求布尔结论,不回传资料,两处用途不同、允许独立演化)。
const SELF_PROBE_URL = (() => {
    const params = new URLSearchParams({
        device_platform: 'webapp',
        aid: '6383',
        channel: 'channel_pc_web',
        version_code: '290100',
        version_name: '29.1.0',
        cookie_enabled: 'true',
        screen_width: '1920',
        screen_height: '1080',
        browser_language: 'zh-CN',
        browser_platform: 'Win32',
        browser_name: 'Chrome',
        browser_online: 'true',
        os_name: 'Windows',
        os_version: '10',
        engine_name: 'Blink',
        pc_client_type: '1',
        platform: 'PC',
    });
    return `https://www.douyin.com/aweme/v1/web/user/profile/self/?${params.toString()}`;
})();
/**
 * 经登录分区的真实浏览器会话问一次抖音:当前分区里的 cookie 是不是
 * 一个有效登录。任何失败(网络/超时/解析/非 0 状态码)一律按"无效"
 * 保守处理——调用方绝不能据失败自动关窗。
 */
async function isLoginSessionValid(sess) {
    try {
        const response = await sess.fetch(SELF_PROBE_URL, {
            method: 'GET',
            credentials: 'include',
            headers: {
                Accept: 'application/json, text/plain, */*',
                Referer: 'https://www.douyin.com/',
                'Accept-Language': 'zh-CN,zh;q=0.9',
            },
            signal: AbortSignal.timeout(10_000),
        });
        if (!response.ok)
            return false;
        const text = await response.text();
        if (!text)
            return false;
        const data = JSON.parse(text);
        return data?.status_code === 0 && Boolean(data?.user?.sec_uid);
    }
    catch {
        return false;
    }
}
async function postCookiesToSidecar(cookies) {
    const { port, bearer } = (0, sidecar_1.getSidecarInfo)();
    const r = await fetch(`http://127.0.0.1:${port}/api/v1/cookies`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${bearer}`,
        },
        body: JSON.stringify({ cookies }),
        // sidecar 挂起/重启时不允许捕获无限悬挂:悬挂期间关窗兜底会一直
        // 等待,login:open 的 IPC 也随之无法 resolve。
        signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok)
        throw new Error(`POST /cookies failed: ${r.status}`);
}
async function openLoginWindow(parent, onCookiesReady) {
    // The session-level UA covers all sub-resource requests Douyin fires
    // off (XHR for /aweme/v1/web/login/, image CDNs, etc.). Setting it on
    // webContents alone is not enough — those requests bypass the renderer.
    const sess = ensureLoginSessionUserAgent();
    const ua = chromeUserAgent();
    // 开窗立即快照会话 cookie 值(异步解析,不能延迟 listener 注册)。
    // 自动捕获只认"相对快照发生了值变化"的新鲜登录;快照失败按保守处理
    // (永不自动捕获,关窗兜底仍然生效)。
    const initialSessionCookies = collectCookies(sess)
        .then(pickFreshLoginCookies)
        .catch(() => null);
    const win = new electron_1.BrowserWindow({
        width: 520,
        height: 760,
        parent,
        modal: false,
        title: '登录抖音',
        autoHideMenuBar: true,
        ...(0, e2e_background_1.backgroundWindowOptions)(),
        webPreferences: {
            partition: exports.LOGIN_PARTITION,
            nodeIntegration: false,
            contextIsolation: true,
        },
    });
    win.webContents.setUserAgent(ua);
    let captured = false;
    let settled = false;
    let closing = false;
    let settleTimer = null;
    const cleanup = () => {
        if (settleTimer) {
            clearTimeout(settleTimer);
            settleTimer = null;
        }
        try {
            sess.cookies.off('changed', listener);
        }
        catch {
            /* ignore */
        }
    };
    const finish = (result) => {
        if (settled)
            return;
        settled = true;
        cleanup();
        resolveLogin(result);
    };
    let resolveLogin;
    let rejectLogin;
    const done = new Promise((resolve, reject) => {
        resolveLogin = resolve;
        rejectLogin = reject;
    });
    // Persist the FULL cookie set once the required markers are present.
    //
    // requireFresh=true(去抖自动路径):额外要求会话 cookie 值相对开窗
    // 快照发生过变化,否则跳过——磁盘分区里过期会话的 REQUIRED 名字齐
    // 全,页面加载时的无关 cookie 刷新就会触发 settle,若直接捕获会秒关
    // 窗口,用户来不及扫码。requireFresh=false(关窗兜底):维持宽松的
    // 名字门禁,保住"关窗不漏抓"与"sidecar 可重新同步"两条既有保证;
    // 登录态真伪由验证器(api.self)最终裁定。
    // 抖音页面空闲时每隔几秒就有 cookie churn,每次 settle 都会走一遍
    // skip 分支;同一原因只记一次,避免刷屏(本修复的排障依据就是这份日志)。
    let skipLogged = false;
    const logSkipOnce = (reason) => {
        if (skipLogged)
            return;
        skipLogged = true;
        sidecarLogStore_1.sidecarLogStore.recordMain(`login window: auto-capture skipped (${reason})`);
    };
    const doCapture = async (requireFresh) => {
        const cookies = await collectCookies(sess);
        if (captured || settled || !hasRequiredCookies(cookies))
            return;
        if (requireFresh) {
            const snapshot = await initialSessionCookies;
            if (settled)
                return;
            if (!snapshot) {
                logSkipOnce('open snapshot unavailable');
                probeAndHealIfValid();
                return;
            }
            if (!hasFreshLogin(cookies, snapshot)) {
                logSkipOnce('session cookies unchanged since open');
                probeAndHealIfValid();
                return;
            }
        }
        captured = true;
        try {
            await postCookiesToSidecar(cookies);
        }
        catch (err) {
            captured = false;
            console.error('post cookies failed', err);
            sidecarLogStore_1.sidecarLogStore.recordMain(`login window: cookie post failed error=${String(err)}`);
            return;
        }
        if (settled)
            return;
        sidecarLogStore_1.sidecarLogStore.recordMain(`login window: session captured cookie_count=${Object.keys(cookies).length} capture_path=${requireFresh ? 'fresh-login' : 'close-fallback'}`);
        onCookiesReady();
        finish({ completed: true });
        if (!win.isDestroyed())
            win.close();
    };
    // Single-flight:settle timer 与关窗兜底两个入口共享同一次进行中的
    // 捕获尝试,消除"双 POST/双广播"与"兜底读到 POST 未决的瞬态
    // captured=true"两类竞态;尝试结束仍未捕获成功(被门禁跳过或 POST
    // 失败)则允许下一个入口重试。
    let captureInFlight = null;
    const captureNow = (requireFresh) => {
        if (settled)
            return Promise.resolve();
        if (!captureInFlight) {
            captureInFlight = doCapture(requireFresh)
                .catch((err) => {
                console.error('capture attempt failed', err);
            })
                .finally(() => {
                if (!captured)
                    captureInFlight = null;
            });
        }
        return captureInFlight;
    };
    // 自愈探测:分区会话可能仍然有效而 sidecar 的 cookie 副本失联(上次
    // POST 失败后关窗、sidecar 数据目录被清等)。skip 分支只说明"名字齐
    // 全但值未变",本地无法区分"有效但脱同步"与"过期",交给抖音服务端
    // 裁定:每个窗口最多探测一次;确认有效才走宽松捕获并关窗;过期会话
    // 探测必然失败,窗口保持打开等用户扫码——不破坏新鲜门禁的前提。
    // 注意:必须 detached 触发(不能在 doCapture 内 await captureNow,
    // single-flight 会 join 到自身造成死锁)。
    let selfProbeStarted = false;
    const probeAndHealIfValid = () => {
        if (selfProbeStarted || captured || settled)
            return;
        selfProbeStarted = true;
        void (async () => {
            const valid = await isLoginSessionValid(sess);
            if (!valid) {
                sidecarLogStore_1.sidecarLogStore.recordMain('login window: session probe negative; awaiting fresh login');
                return;
            }
            if (captured || settled)
                return;
            sidecarLogStore_1.sidecarLogStore.recordMain('login window: session probe confirmed valid; self-healing sidecar sync');
            await captureNow(false);
            if (!captured)
                await captureNow(false);
        })();
    };
    // Douyin writes the real auth cookies (sid_guard/sid_tt/uid_tt/sessionid)
    // a beat AFTER the sessionid_ss/ttwid/passport_csrf_token markers that
    // gate capture. Capturing on the first marker event risks persisting a
    // half-written session. Debounce instead: once the markers are present,
    // wait for the cookie burst to go quiet, then capture the settled set.
    const listener = () => {
        if (captured || settled)
            return;
        void (async () => {
            const cookies = await collectCookies(sess);
            if (captured || settled || !hasRequiredCookies(cookies))
                return;
            if (settleTimer)
                clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
                settleTimer = null;
                void captureNow(true);
            }, exports.CAPTURE_SETTLE_MS);
        })();
    };
    sess.cookies.on('changed', listener);
    let closeFallbackStarted = false;
    const captureOnClose = () => {
        closing = true;
        cleanup();
        if (settled || closeFallbackStarted)
            return;
        closeFallbackStarted = true;
        // Fallback: the user may close the window after logging in but before
        // the settle timer fires. Capture on the same minimal marker gate as
        // before, so this can never miss a login the pre-debounce code caught.
        // 第一次 await 可能 join 到进行中的 fresh 门禁尝试;若其被门禁跳过
        // (captured 仍 false),再补一次宽松尝试,保住兜底语义。
        void (async () => {
            await captureNow(false);
            if (!captured)
                await captureNow(false);
            finish({ completed: captured });
        })();
    };
    // Navigation can reject during teardown, before the closed callback runs.
    win.on('close', () => {
        closing = true;
    });
    win.on('closed', captureOnClose);
    win.loadURL(DOUYIN_URL, { userAgent: ua }).catch((err) => {
        if (settled)
            return;
        if (closing || win.isDestroyed()) {
            captureOnClose();
            return;
        }
        // Mark fatal failure before destroy emits closed, so no fallback can post.
        settled = true;
        cleanup();
        if (!win.isDestroyed())
            win.destroy();
        rejectLogin(err);
    });
    return done;
}
