"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.finishForceUpdateCacheWrites = finishForceUpdateCacheWrites;
exports.policyUrls = policyUrls;
exports.forceUpdateGate = forceUpdateGate;
const node_path_1 = __importDefault(require("node:path"));
const promises_1 = __importDefault(require("node:fs/promises"));
const startup_timing_1 = require("./startup-timing");
const semver_1 = __importDefault(require("semver"));
const releases_1 = require("../shared/releases");
const POLICY_NAME = 'version-policy.json';
const RELEASE_POLICY_URL = `${releases_1.RELEASES_LATEST_URL}/download/${POLICY_NAME}`;
const MIRROR_POLICY_URL = (0, releases_1.mirrorLatestUrl)(POLICY_NAME);
const BLOCKING_TIMEOUT_MS = 3_000;
const BACKGROUND_TIMEOUT_MS = 15_000;
const CACHE_FILENAME = 'version-policy.cache.json';
let cacheWrites = Promise.resolve();
let cacheClosed = false;
/** 退出确认后冻结写入，只等已取得的策略完成原子替换。 */
function finishForceUpdateCacheWrites() {
    cacheClosed = true;
    return cacheWrites;
}
/** 「优先使用 Douzy 下载服务器」打开时同时问它和 GitHub，关闭时只问 GitHub */
function policyUrls(mirror) {
    return mirror ? [MIRROR_POLICY_URL, RELEASE_POLICY_URL] : [RELEASE_POLICY_URL];
}
async function forceUpdateGate(deps) {
    // Do not replace this modified build with a stock release.
    return { kind: 'pass' };
}
function requiresUpdate(version, policy) {
    return !!policy && !!semver_1.default.valid(version) && semver_1.default.lt(version, policy.minSupportedVersion);
}
// 各来源同时请求并共享超时；镜像可能落后，取有效门槛最高的一份。
async function fetchStrictest(deps, timeoutMs, cached) {
    const sources = deps.urls ?? [RELEASE_POLICY_URL];
    const fetchImpl = deps.fetchImpl ?? fetch;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    const aborted = new Promise((resolve) => {
        ctrl.signal.addEventListener('abort', () => resolve(null), { once: true });
    });
    try {
        const urls = typeof sources === 'function' ? await Promise.race([sources(), aborted]) : sources;
        if (!urls || ctrl.signal.aborted)
            return null;
        const policies = await Promise.all(urls.map((url) => Promise.race([tryFetch(url, ctrl.signal, fetchImpl), aborted])));
        return selectPolicy(urls, policies, cached);
    }
    catch {
        return null;
    }
    finally {
        clearTimeout(timer);
        ctrl.abort(); // 时限内都回来了也要中止：释放还没读完的连接
    }
}
function releaseLowerBound(policy) {
    return semver_1.default.valid(policy.latestVersion) ?? policy.minSupportedVersion;
}
function newerRelease(candidate, previous) {
    return !previous || semver_1.default.gt(candidate, previous) ? candidate : previous;
}
function selectPolicy(urls, policies, cached) {
    let manifest = null;
    let observedRelease = null;
    let origin = null;
    for (const [index, policy] of policies.entries()) {
        if (!policy)
            continue;
        if (urls[index] !== MIRROR_POLICY_URL)
            origin = policy;
        if (isStricter(policy, manifest))
            manifest = policy;
        observedRelease = newerRelease(releaseLowerBound(policy), observedRelease);
    }
    if (!manifest)
        return null;
    // 旧镜像可以加严，但不能单独回滚缓存；同一发布仍可主动撤回。
    if (!origin && cached && semver_1.default.lte(manifest.minSupportedVersion, cached.manifest.minSupportedVersion)) {
        const mirrorRelease = semver_1.default.valid(manifest.latestVersion);
        if (!mirrorRelease || semver_1.default.lt(mirrorRelease, cached.observedRelease))
            return null;
    }
    // 门槛最高的清单可能来自旧镜像。单独记下见过的发布号，主源明确回退时可重置。
    if (cached && !semver_1.default.valid(origin?.latestVersion))
        observedRelease = newerRelease(cached.observedRelease, observedRelease);
    return { manifest, observedRelease: observedRelease ?? manifest.minSupportedVersion };
}
function isStricter(candidate, current) {
    if (!current)
        return true;
    const floor = semver_1.default.compare(candidate.minSupportedVersion, current.minSupportedVersion);
    if (floor !== 0)
        return floor > 0;
    const next = semver_1.default.valid(candidate.latestVersion);
    const previous = semver_1.default.valid(current.latestVersion);
    return !!next && (!previous || semver_1.default.gt(next, previous));
}
async function tryFetch(url, signal, fetchImpl) {
    try {
        const r = await fetchImpl(url, { signal });
        if (!r.ok)
            return null;
        return validate(await r.json());
    }
    catch {
        return null;
    }
}
function validate(json) {
    if (!json || typeof json !== 'object')
        return null;
    const o = json;
    if (typeof o.minSupportedVersion !== 'string' || !semver_1.default.valid(o.minSupportedVersion))
        return null;
    if (!o.message || typeof o.message !== 'object')
        return null;
    const m = o.message;
    if (typeof m.zh !== 'string' || typeof m.en !== 'string')
        return null;
    return {
        minSupportedVersion: o.minSupportedVersion,
        latestVersion: typeof o.latestVersion === 'string' ? o.latestVersion : undefined,
        message: { zh: m.zh, en: m.en },
        downloadUrl: typeof o.downloadUrl === 'string' ? (0, releases_1.currentDownloadUrl)(o.downloadUrl) : undefined,
    };
}
async function readCache(cacheDir) {
    try {
        const buf = await promises_1.default.readFile(node_path_1.default.join(cacheDir, CACHE_FILENAME), 'utf8');
        const json = JSON.parse(buf);
        const manifest = validate(json);
        if (!manifest)
            return null;
        const observedRelease = newerRelease(releaseLowerBound(manifest), semver_1.default.valid(json.observedRelease));
        return { manifest, observedRelease };
    }
    catch {
        return null;
    }
}
async function writeCache(cacheDir, { manifest, observedRelease }) {
    try {
        const final = node_path_1.default.join(cacheDir, CACHE_FILENAME);
        const tmp = `${final}.tmp`;
        await promises_1.default.mkdir(cacheDir, { recursive: true });
        const version = releaseLowerBound(manifest);
        const content = observedRelease === version ? manifest : { ...manifest, observedRelease };
        await promises_1.default.writeFile(tmp, JSON.stringify(content), 'utf8');
        await promises_1.default.rename(tmp, final);
    }
    catch {
        // best-effort; cache write failures are non-fatal
    }
}
