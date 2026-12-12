"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HOMEPAGE_SCREENSHOT_PREFIX = void 0;
exports.inspectHomepageProfileContent = inspectHomepageProfileContent;
exports.buildHomepageProfileSampleScript = buildHomepageProfileSampleScript;
exports.parseHomepageScreenshotRequest = parseHomepageScreenshotRequest;
exports.captureHomepageScreenshot = captureHomepageScreenshot;
exports.enqueueHomepageScreenshot = enqueueHomepageScreenshot;
exports.waitForHomepageScreenshotQueue = waitForHomepageScreenshotQueue;
const e2e_background_1 = require("./e2e-background");
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const login_window_1 = require("./login-window");
const sidecarLogStore_1 = require("./stores/sidecarLogStore");
const safeMediaRoot_1 = require("./stores/safeMediaRoot");
exports.HOMEPAGE_SCREENSHOT_PREFIX = 'DOUYIN_HOMEPAGE_SCREENSHOT_REQUEST ';
// 与 core/homepage_screenshot.py 生成的名字一致：主页截图_YYYY-MM-DD_HHMM.png，捕获组是日期。
const SCREENSHOT_FILENAME_RE = /^主页截图_(\d{4}-\d{2}-\d{2})_\d{4}\.png$/;
const SEC_UID_RE = /^[A-Za-z0-9_-]+$/;
const VIEWPORT = { width: 1600, height: 900 };
const LOAD_TIMEOUT_MS = 30_000;
// The readiness gate now covers the lazily filled work grid, which needs more
// than the old 20s on a cold cache before it stops growing.
const PROFILE_READY_TIMEOUT_MS = 45_000;
const PROFILE_POLL_MS = 250;
const PROFILE_STABLE_SAMPLES = 3;
const VISUAL_ASSET_TIMEOUT_MS = 5_000;
const OFFSCREEN_POSITION = { x: -20_000, y: -20_000 };
// Two frames: the first callback runs before the pending paint is submitted,
// the second after it, so the DOM state we validated is known to be rasterized.
const FRAME_SETTLE_SCRIPT = 'new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))';
/**
 * This function is serialized into the Douyin renderer. Keep it self-contained.
 */
function inspectHomepageProfileContent(expected = {}) {
    const normalize = (value) => String(value ?? '')
        .normalize('NFKC')
        .replace(/\s+/g, '')
        .toLowerCase();
    const loading = (reason) => ({
        status: 'loading',
        signature: '',
        reason,
    });
    if (document.readyState !== 'complete' || !document.body)
        return loading('document');
    const bodyText = normalize(document.body.innerText || document.body.textContent);
    const blockedMarker = [
        '验证码',
        '安全验证',
        '验证后继续',
        '页面不存在',
        '用户不存在',
        '账号已注销',
    ].find((marker) => bodyText.includes(normalize(marker)));
    if (blockedMarker) {
        return { status: 'blocked', signature: '', reason: blockedMarker };
    }
    const isVisible = (element) => {
        const style = window.getComputedStyle(element);
        if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
            return false;
        }
        const rect = element.getBoundingClientRect();
        return (rect.width > 0 &&
            rect.height > 0 &&
            rect.bottom > 0 &&
            rect.top < Math.max(window.innerHeight || 0, 900));
    };
    const numberToken = '(\\d+(?:[.,]\\d+)?(?:万|亿|w|k|m)?\\+?)';
    const labelGroups = [['关注'], ['粉丝'], ['获赞', '点赞']];
    const readStats = (text, direction) => labelGroups.map((labels) => {
        for (const label of labels) {
            const normalizedLabel = normalize(label);
            const pattern = direction === 'before'
                ? new RegExp(`${numberToken}${normalizedLabel}`)
                : new RegExp(`${normalizedLabel}${numberToken}`);
            const match = text.match(pattern);
            if (match?.[1])
                return match[1];
        }
        return '';
    });
    const expectedNickname = normalize(expected.nickname);
    const candidates = Array.from(document.body.querySelectorAll('main, header, section, article, div'))
        .filter(isVisible)
        .map((element) => {
        const text = normalize(element.innerText || element.textContent);
        if (!text || text.length > 1_500)
            return null;
        const beforeValues = readStats(text, 'before');
        const afterValues = readStats(text, 'after');
        const beforeCount = beforeValues.filter(Boolean).length;
        const afterCount = afterValues.filter(Boolean).length;
        const [following, followers, liked] = afterCount >= beforeCount ? afterValues : beforeValues;
        const statCount = Math.max(beforeCount, afterCount);
        if (!followers || statCount < 2)
            return null;
        if (expectedNickname && !text.includes(expectedNickname))
            return null;
        return { element, text, following, followers, liked };
    })
        .filter((candidate) => candidate !== null)
        .sort((left, right) => left.text.length - right.text.length);
    const profile = candidates[0];
    if (!profile)
        return loading('profile-stats');
    // The capture is viewport-sized, so every image the viewport shows matters -
    // the work grid below the profile block included. Scoping this to the profile
    // element let a still-grey grid pass as ready.
    const viewportImages = Array.from(document.images).filter(isVisible);
    if (viewportImages.some((image) => !image.complete))
        return loading('viewport-images');
    if (document.fonts && document.fonts.status !== 'loaded')
        return loading('fonts');
    // Broken thumbnails settle as complete with no intrinsic size; counting only
    // the decoded ones keeps a filling grid unstable until it stops growing.
    const loadedImages = viewportImages.filter((image) => image.naturalWidth > 0).length;
    return {
        status: 'ready',
        signature: [profile.following, profile.followers, profile.liked, loadedImages].join('|'),
        reason: 'profile-stats',
    };
}
function buildHomepageProfileSampleScript(expected) {
    return `(${inspectHomepageProfileContent.toString()})(${JSON.stringify(expected)})`;
}
const VISUAL_ASSET_READY_SCRIPT = `(() => {
  const visible = (element) => {
    const style = window.getComputedStyle(element)
    const rect = element.getBoundingClientRect()
    return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight
  }
  const waits = []
  if (document.fonts?.ready) waits.push(document.fonts.ready)
  for (const image of Array.from(document.images).filter(visible)) {
    if (!image.complete) {
      waits.push(new Promise((resolve) => {
        image.addEventListener('load', resolve, { once: true })
        image.addEventListener('error', resolve, { once: true })
      }))
    }
  }
  return Promise.all(waits).then(() => true)
})()`;
function parseExpectedHomepageProfile(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        return undefined;
    const raw = value;
    const profile = {};
    if (typeof raw.nickname === 'string' && raw.nickname.trim()) {
        profile.nickname = raw.nickname.trim().slice(0, 200);
    }
    for (const key of ['follower_count', 'following_count', 'total_favorited']) {
        const count = raw[key];
        if (typeof count === 'number' && Number.isSafeInteger(count) && count >= 0) {
            profile[key] = count;
        }
    }
    return Object.keys(profile).length > 0 ? profile : undefined;
}
function decodeBase64Url(value) {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    return Buffer.from(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '='), 'base64').toString('utf8');
}
function parseHomepageScreenshotRequest(line) {
    if (!line.startsWith(exports.HOMEPAGE_SCREENSHOT_PREFIX))
        return null;
    try {
        const encoded = line.slice(exports.HOMEPAGE_SCREENSHOT_PREFIX.length).trim();
        if (!encoded)
            return null;
        const parsed = JSON.parse(decodeBase64Url(encoded));
        if (parsed.version !== 1)
            return null;
        if (typeof parsed.sec_uid !== 'string' || !SEC_UID_RE.test(parsed.sec_uid))
            return null;
        if (typeof parsed.save_path !== 'string' || !node_path_1.default.isAbsolute(parsed.save_path))
            return null;
        if (parsed.save_path.includes('\0'))
            return null;
        const profile = parseExpectedHomepageProfile(parsed.profile);
        return {
            version: 1,
            sec_uid: parsed.sec_uid,
            save_path: parsed.save_path,
            ...(profile ? { profile } : {}),
        };
    }
    catch {
        return null;
    }
}
async function waitForPageLoad(win, targetUrl) {
    let timer;
    try {
        await Promise.race([
            win.loadURL(targetUrl, { userAgent: (0, login_window_1.chromeUserAgent)() }),
            new Promise((_, reject) => {
                timer = setTimeout(() => reject(new Error('homepage load timed out')), LOAD_TIMEOUT_MS);
            }),
        ]);
    }
    finally {
        if (timer)
            clearTimeout(timer);
    }
}
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
async function waitForVisualAssets(win) {
    let timer;
    try {
        await Promise.race([
            win.webContents.executeJavaScript(VISUAL_ASSET_READY_SCRIPT, true),
            new Promise((resolve) => {
                timer = setTimeout(resolve, VISUAL_ASSET_TIMEOUT_MS);
            }),
        ]);
    }
    catch {
        // A late navigation or failed asset must not block a best-effort capture.
    }
    finally {
        if (timer)
            clearTimeout(timer);
    }
}
/**
 * A window that is never shown counts as occluded, and Chromium stops
 * producing compositor frames for it — capturePage() then hands back the last
 * frame it painted, which is the one from before Douyin's stats XHR resolved.
 * The DOM readiness check passes (the follower counts ARE in the DOM) while
 * the captured pixels still show empty 关注/粉丝 slots. Showing the window at
 * zero opacity, positioned off every display, keeps the compositor running
 * without putting anything on the user's screen.
 */
function keepCompositorRunning(win) {
    if ((0, e2e_background_1.backgroundE2E)())
        return;
    try {
        win.setOpacity(0);
        win.setPosition(OFFSCREEN_POSITION.x, OFFSCREEN_POSITION.y);
        win.showInactive();
    }
    catch {
        // A platform that refuses opacity or off-screen coordinates still gets the
        // old hidden-window behaviour rather than no screenshot at all.
    }
}
async function settleFrames(win) {
    try {
        await win.webContents.executeJavaScript(FRAME_SETTLE_SCRIPT, true);
    }
    catch {
        // A navigation while settling must not block a best-effort capture.
    }
}
async function readSample(win, script) {
    const sample = (await win.webContents.executeJavaScript(script, true));
    if (sample?.status === 'blocked') {
        throw new Error(`homepage cannot be captured: ${sample.reason || 'blocked page'}`);
    }
    return sample ?? null;
}
async function waitForProfileContent(win, expected) {
    const deadline = Date.now() + PROFILE_READY_TIMEOUT_MS;
    const script = buildHomepageProfileSampleScript(expected);
    let previousSignature = '';
    let stableSamples = 0;
    let lastReason = 'profile-stats';
    while (Date.now() < deadline) {
        if (win.isDestroyed())
            throw new Error('homepage window closed before profile data loaded');
        try {
            const sample = await readSample(win, script);
            if (sample?.status === 'ready' && sample.signature) {
                stableSamples = sample.signature === previousSignature ? stableSamples + 1 : 1;
                previousSignature = sample.signature;
                if (stableSamples >= PROFILE_STABLE_SAMPLES) {
                    await waitForVisualAssets(win);
                    await settleFrames(win);
                    // Re-read once the frame is on screen: a re-render that blanked the
                    // stats while we were settling must not reach capturePage().
                    const confirmed = await readSample(win, script);
                    if (confirmed?.status === 'ready')
                        return;
                    previousSignature = '';
                    stableSamples = 0;
                    lastReason = confirmed?.reason || 'profile-stats';
                }
            }
            else {
                previousSignature = '';
                stableSamples = 0;
                lastReason = sample?.reason || 'profile-stats';
            }
        }
        catch (error) {
            if (error instanceof Error && error.message.startsWith('homepage cannot be captured:')) {
                throw error;
            }
            lastReason = 'renderer-context';
            previousSignature = '';
            stableSamples = 0;
        }
        await sleep(PROFILE_POLL_MS);
    }
    sidecarLogStore_1.sidecarLogStore.recordMain(`homepage screenshot profile data wait timed out reason=${lastReason}; capturing latest rendered viewport`);
    await waitForVisualAssets(win);
    await settleFrames(win);
}
/**
 * Python 发完请求就返回，截图排队后才落盘，它那边的「当天已截过」检查看不到还在
 * 队列里的请求；取消重下、订阅和手动下载撞在一起时，同一天的第二个请求在这里拦下。
 */
async function hasScreenshotForDay(dir, day) {
    try {
        const entries = await promises_1.default.readdir(dir, { withFileTypes: true });
        return entries.some((entry) => entry.isFile() && SCREENSHOT_FILENAME_RE.exec(entry.name)?.[1] === day);
    }
    catch {
        // 目录还没建出来就是没截过；读不了目录交给后面的写入去报错。
        return false;
    }
}
async function captureHomepageScreenshot(request) {
    const targetPath = node_path_1.default.resolve(request.save_path);
    const day = SCREENSHOT_FILENAME_RE.exec(node_path_1.default.basename(targetPath))?.[1];
    if (!day)
        throw new Error('unexpected screenshot filename');
    const safeRoot = await (0, safeMediaRoot_1.getSafeMediaRoot)();
    if (!safeRoot || !(0, safeMediaRoot_1.isWithinSafeRoot)(targetPath, safeRoot)) {
        throw new Error('screenshot path is outside the download root');
    }
    if (await hasScreenshotForDay(node_path_1.default.dirname(targetPath), day))
        return 'skipped';
    // 分区级状态(UA、openExternal 拦截)由统一入口装好,再建窗加载。
    (0, login_window_1.ensureLoginSessionUserAgent)();
    const win = new electron_1.BrowserWindow({
        // showInactive 后会进 macOS「窗口」菜单和 Windows 任务栏，页面标题出来前显示这里的标题；
        // 不写就是 app.name（旧包名 douyin-downloader-desktop）。
        title: 'Video Download Tool',
        width: VIEWPORT.width,
        height: VIEWPORT.height,
        useContentSize: true,
        show: false,
        x: OFFSCREEN_POSITION.x,
        y: OFFSCREEN_POSITION.y,
        // Covers the FIRST paint only; frames stop once the window stays hidden,
        // which is why keepCompositorRunning() below is the load-bearing part.
        paintWhenInitiallyHidden: true,
        ...(0, e2e_background_1.backgroundWindowOptions)(),
        webPreferences: {
            partition: login_window_1.LOGIN_PARTITION,
            nodeIntegration: false,
            contextIsolation: true,
            backgroundThrottling: false,
        },
    });
    win.webContents.setUserAgent((0, login_window_1.chromeUserAgent)());
    keepCompositorRunning(win);
    try {
        const targetUrl = `https://www.douyin.com/user/${request.sec_uid}`;
        await waitForPageLoad(win, targetUrl);
        await waitForProfileContent(win, request.profile ?? {});
        if (win.isDestroyed())
            throw new Error('homepage window closed before capture');
        const image = await win.webContents.capturePage();
        const png = image.toPNG();
        if (png.length === 0)
            throw new Error('homepage capture returned an empty image');
        await promises_1.default.mkdir(node_path_1.default.dirname(targetPath), { recursive: true });
        const tempPath = node_path_1.default.join(node_path_1.default.dirname(targetPath), `.${node_path_1.default.basename(targetPath)}.${process.pid}.tmp`);
        try {
            await promises_1.default.writeFile(tempPath, png);
            await promises_1.default.rm(targetPath, { force: true });
            await promises_1.default.rename(tempPath, targetPath);
        }
        catch (error) {
            await promises_1.default.rm(tempPath, { force: true }).catch(() => undefined);
            throw error;
        }
        return 'saved';
    }
    finally {
        if (!win.isDestroyed())
            win.destroy();
    }
}
let screenshotQueue = Promise.resolve();
function enqueueHomepageScreenshot(line) {
    const request = parseHomepageScreenshotRequest(line);
    if (!request)
        return false;
    screenshotQueue = screenshotQueue
        .then(() => captureHomepageScreenshot(request))
        .then((outcome) => {
        sidecarLogStore_1.sidecarLogStore.recordMain(outcome === 'skipped'
            ? `homepage screenshot skipped sec_uid=${request.sec_uid} reason=already-saved-today`
            : `homepage screenshot saved sec_uid=${request.sec_uid}`);
    })
        .catch((error) => {
        sidecarLogStore_1.sidecarLogStore.recordMain(`homepage screenshot warning sec_uid=${request.sec_uid} error=${String(error)}`);
    });
    return true;
}
async function waitForHomepageScreenshotQueue() {
    await screenshotQueue;
}
