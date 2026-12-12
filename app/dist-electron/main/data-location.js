"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataLocationFailure = void 0;
exports.pathInside = pathInside;
exports.syncDirectory = syncDirectory;
exports.saveLocationRecord = saveLocationRecord;
exports.readLocationRecord = readLocationRecord;
exports.canonicalDirectory = canonicalDirectory;
exports.assertNoPendingImports = assertNoPendingImports;
exports.validateDataTarget = validateDataTarget;
exports.prepareMigration = prepareMigration;
exports.markMigrationStopped = markMigrationStopped;
exports.cancelMigration = cancelMigration;
exports.readDataConfig = readDataConfig;
exports.rewriteInternalPaths = rewriteInternalPaths;
exports.recoverMigration = recoverMigration;
exports.dataLocationError = dataLocationError;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const node_crypto_1 = require("node:crypto");
const youtubeCookies_1 = require("../shared/youtubeCookies");
const xRuntime_1 = require("../shared/xRuntime");
const yaml = require('js-yaml');
class DataLocationFailure extends Error {
    code;
    constructor(code) {
        super(code);
        this.code = code;
    }
}
exports.DataLocationFailure = DataLocationFailure;
const RECORD_NAME = 'data-location.json';
const TRANSIENT_NAMES = new Set(['SingletonLock', 'SingletonCookie', 'SingletonSocket', 'DevToolsActivePort']);
function samePath(a, b) {
    const normalize = (p) => process.platform === 'win32' ? node_path_1.default.resolve(p).toLowerCase() : node_path_1.default.resolve(p);
    return normalize(a) === normalize(b);
}
function pathInside(candidate, root) {
    if (samePath(candidate, root))
        return true;
    const relative = node_path_1.default.relative(root, candidate);
    return !relative.startsWith(`..${node_path_1.default.sep}`) && relative !== '..' && !node_path_1.default.isAbsolute(relative);
}
function syncDirectory(directory) {
    if (process.platform === 'win32')
        return;
    const fd = node_fs_1.default.openSync(directory, 'r');
    try {
        node_fs_1.default.fsyncSync(fd);
    }
    finally {
        node_fs_1.default.closeSync(fd);
    }
}
function writeAtomic(file, data) {
    const temporary = `${file}.${(0, node_crypto_1.randomUUID)()}.tmp`;
    const fd = node_fs_1.default.openSync(temporary, 'wx', 0o600);
    try {
        node_fs_1.default.writeFileSync(fd, data, 'utf8');
        node_fs_1.default.fsyncSync(fd);
    }
    finally {
        node_fs_1.default.closeSync(fd);
    }
    try {
        node_fs_1.default.renameSync(temporary, file);
        syncDirectory(node_path_1.default.dirname(file));
    }
    finally {
        if (node_fs_1.default.existsSync(temporary))
            node_fs_1.default.unlinkSync(temporary);
    }
}
function saveLocationRecord(controlDir, record) {
    node_fs_1.default.mkdirSync(controlDir, { recursive: true, mode: 0o700 });
    writeAtomic(node_path_1.default.join(controlDir, RECORD_NAME), JSON.stringify(record));
}
function validateManifest(entries) {
    if (!Array.isArray(entries))
        throw new DataLocationFailure('migration-failed');
    const seen = new Set();
    for (const entry of entries) {
        const relative = entry?.relative;
        if (typeof relative !== 'string' || !relative || relative.includes('\0') ||
            node_path_1.default.posix.isAbsolute(relative) || node_path_1.default.win32.isAbsolute(relative) ||
            relative.includes(':') || relative.split(/[\\/]/).some((part) => !part || part === '.' || part === '..') ||
            typeof entry.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(entry.sha256) ||
            !Number.isSafeInteger(entry.size) || entry.size < 0 || seen.has(relative)) {
            throw new DataLocationFailure('migration-failed');
        }
        seen.add(relative);
    }
}
function readLocationRecord(controlDir, defaultDir) {
    let text;
    try {
        text = node_fs_1.default.readFileSync(node_path_1.default.join(controlDir, RECORD_NAME), 'utf8');
    }
    catch (error) {
        if (error.code === 'ENOENT')
            return { version: 1, activeDir: defaultDir };
        throw error;
    }
    const r = JSON.parse(text);
    const p = r?.pending;
    if (r?.version !== 1 || typeof r.activeDir !== 'string' || !node_path_1.default.isAbsolute(r.activeDir) ||
        (p && (!/^[a-f0-9-]{36}$/.test(p.id) || !Number.isInteger(p.sourcePid) || p.sourcePid <= 0 ||
            typeof p.stopped !== 'boolean' || !['requested', 'ready', 'published'].includes(p.phase) ||
            typeof p.sourceDir !== 'string' || !node_path_1.default.isAbsolute(p.sourceDir) ||
            typeof p.targetDir !== 'string' || !node_path_1.default.isAbsolute(p.targetDir) || !samePath(p.sourceDir, r.activeDir)))) {
        throw new DataLocationFailure('migration-failed');
    }
    if (p && (p.files !== undefined || p.phase !== 'requested'))
        validateManifest(p.files);
    return r;
}
// macOS /var and /tmp are system aliases. User-selected roots must resolve to a
// canonical path; reject remaining symlinks, including Windows junctions.
function canonicalDirectory(target, allowMissing = false) {
    if (!node_path_1.default.isAbsolute(target) || target.includes('\0'))
        throw new DataLocationFailure('invalid-target');
    const resolved = node_path_1.default.resolve(target);
    let stat;
    try {
        stat = node_fs_1.default.lstatSync(resolved);
    }
    catch (error) {
        if (error.code !== 'ENOENT')
            throw error;
        if (!allowMissing || !node_fs_1.default.existsSync(node_path_1.default.dirname(resolved)))
            throw new DataLocationFailure('invalid-target');
        return node_path_1.default.join(canonicalDirectory(node_path_1.default.dirname(resolved)), node_path_1.default.basename(resolved));
    }
    if (!stat.isDirectory() || stat.isSymbolicLink())
        throw new DataLocationFailure('unsafe-path');
    const canonical = node_fs_1.default.realpathSync.native(resolved);
    // Resolving system aliases is safe, but a root nested under a user symlink is
    // not a reliable TDLib root. Walk canonical components without following links.
    let ancestor = resolved;
    while (ancestor !== node_path_1.default.dirname(ancestor)) {
        if (node_fs_1.default.lstatSync(ancestor).isSymbolicLink() && !['/var', '/tmp'].includes(ancestor)) {
            throw new DataLocationFailure('unsafe-path');
        }
        ancestor = node_path_1.default.dirname(ancestor);
    }
    return canonical;
}
function listFiles(root) {
    const files = [];
    let bytes = 0;
    function visit(directory) {
        for (const name of node_fs_1.default.readdirSync(directory)) {
            if (TRANSIENT_NAMES.has(name))
                continue;
            const file = node_path_1.default.join(directory, name);
            const stat = node_fs_1.default.lstatSync(file);
            if (stat.isSymbolicLink())
                throw new DataLocationFailure('unsafe-path');
            if (stat.isDirectory())
                visit(file);
            else if (stat.isFile()) {
                files.push(node_path_1.default.relative(root, file));
                bytes += stat.size;
            }
            else
                throw new DataLocationFailure('unsafe-path');
        }
    }
    visit(root);
    return { files: files.sort(), bytes };
}
function assertNoPendingImports(root) {
    const { files } = listFiles(root);
    if (files.some((file) => file.endsWith('.transaction.json') || node_path_1.default.basename(file) === '.yt-dlp-transaction.json')) {
        throw new DataLocationFailure('import-pending');
    }
}
// 媒体目录可能尚未创建；先解析已存在的祖先，统一 Windows 短路径及符号链接别名。
function resolveMediaDirectory(directory) {
    let ancestor = node_path_1.default.resolve(directory);
    const missing = [];
    while (true) {
        try {
            return node_path_1.default.join(node_fs_1.default.realpathSync.native(ancestor), ...missing.reverse());
        }
        catch (error) {
            const parent = node_path_1.default.dirname(ancestor);
            if (error.code !== 'ENOENT' || parent === ancestor)
                throw error;
            // realpath 对断链也报 ENOENT；迁移后目标一旦出现，媒体目录会改指向。
            if (node_fs_1.default.lstatSync(ancestor, { throwIfNoEntry: false })?.isSymbolicLink()) {
                throw new DataLocationFailure('unsafe-path');
            }
            missing.push(node_path_1.default.basename(ancestor));
            ancestor = parent;
        }
    }
}
function validateDataTarget(source, target, controlDir, mediaDir) {
    const from = canonicalDirectory(source);
    const to = canonicalDirectory(target, true);
    const control = canonicalDirectory(controlDir);
    if (pathInside(to, from) || pathInside(from, to) || pathInside(to, control) || pathInside(control, to)) {
        throw new DataLocationFailure('invalid-target');
    }
    if (node_fs_1.default.existsSync(to) && node_fs_1.default.readdirSync(to).length)
        throw new DataLocationFailure('target-not-empty');
    if (mediaDir && node_path_1.default.isAbsolute(mediaDir)) {
        const media = resolveMediaDirectory(mediaDir);
        if (pathInside(media, from) || pathInside(media, to))
            throw new DataLocationFailure('media-inside-data');
    }
    const parent = node_fs_1.default.existsSync(to) ? to : node_path_1.default.dirname(to);
    node_fs_1.default.accessSync(parent, node_fs_1.default.constants.W_OK);
    const probe = node_path_1.default.join(parent, `.douzy-write-probe-${(0, node_crypto_1.randomUUID)()}`);
    const fd = node_fs_1.default.openSync(probe, 'wx', 0o600);
    node_fs_1.default.closeSync(fd);
    node_fs_1.default.unlinkSync(probe);
    const { bytes } = listFiles(from);
    const statfs = node_fs_1.default.statfsSync(parent);
    if (statfs.bavail * statfs.bsize < bytes + 16 * 1024 * 1024)
        throw new DataLocationFailure('insufficient-space');
    assertNoPendingImports(from);
    return to;
}
function stagingPath(p) {
    return node_path_1.default.join(node_path_1.default.dirname(p.targetDir), `.douzy-migration-${p.id}`);
}
function prepareMigration(controlDir, defaultDir, source, target, mediaDir) {
    const record = readLocationRecord(controlDir, defaultDir);
    if (record.pending)
        throw new DataLocationFailure('busy');
    const sourceDir = canonicalDirectory(source);
    const targetDir = validateDataTarget(sourceDir, target, controlDir, mediaDir);
    saveLocationRecord(controlDir, {
        version: 1, activeDir: sourceDir,
        pending: { id: (0, node_crypto_1.randomUUID)(), sourceDir, targetDir, sourcePid: process.pid, stopped: false, phase: 'requested' },
    });
}
function markMigrationStopped(controlDir, defaultDir) {
    const record = readLocationRecord(controlDir, defaultDir);
    if (!record.pending || record.pending.sourcePid !== process.pid)
        throw new DataLocationFailure('migration-failed');
    record.pending.stopped = true;
    saveLocationRecord(controlDir, record);
}
function cancelMigration(controlDir, defaultDir) {
    const record = readLocationRecord(controlDir, defaultDir);
    delete record.pending;
    saveLocationRecord(controlDir, record);
}
function rebaseManagedPath(value, source, target, relative) {
    if (typeof value !== 'string' || !node_path_1.default.isAbsolute(value))
        return value;
    if (relative)
        return samePath(value, node_path_1.default.join(source, relative)) ? node_path_1.default.join(target, relative) : value;
    return pathInside(value, source) ? node_path_1.default.join(target, node_path_1.default.relative(source, value)) : value;
}
function rebaseDatabasePath(value, source, target) {
    if (typeof value !== 'string' || !value)
        return value;
    if (node_path_1.default.isAbsolute(value))
        return rebaseManagedPath(value, source, target);
    // Relative databases are resolved against config.yml, not the sidecar cwd.
    const resolved = node_path_1.default.resolve(source, value);
    return pathInside(resolved, source) ? node_path_1.default.relative(source, resolved) || '.' : resolved;
}
function readDataConfig(root) {
    const config = node_path_1.default.join(root, 'config.yml');
    if (!node_fs_1.default.existsSync(config))
        return {};
    const loaded = yaml.load(node_fs_1.default.readFileSync(config, 'utf8'));
    if (loaded == null)
        return {};
    if (typeof loaded !== 'object' || Array.isArray(loaded))
        throw new DataLocationFailure('migration-failed');
    return loaded;
}
function rewriteInternalPaths(root, source, target) {
    const config = node_path_1.default.join(root, 'config.yml');
    if (node_fs_1.default.existsSync(config)) {
        const doc = readDataConfig(root);
        const db = doc.database_path;
        const rebased = rebaseDatabasePath(db, source, target);
        const cookie = doc.youtube?.auth?.cookiefile;
        const nextCookie = rebaseManagedPath(cookie, source, target, node_path_1.default.join(youtubeCookies_1.YOUTUBE_COOKIE_IMPORT.managedDirectory, youtubeCookies_1.YOUTUBE_COOKIE_IMPORT.managedFile));
        if (rebased !== db)
            doc.database_path = rebased;
        if (cookie !== nextCookie)
            doc.youtube.auth.cookiefile = nextCookie;
        if (rebased !== db || cookie !== nextCookie)
            writeAtomic(config, yaml.dump(doc, { lineWidth: -1, noRefs: true }));
    }
    const settingsFile = node_path_1.default.join(root, 'platforms', 'x', 'settings.json');
    if (node_fs_1.default.existsSync(settingsFile)) {
        const settings = JSON.parse(node_fs_1.default.readFileSync(settingsFile, 'utf8'));
        if (settings.auth?.kind === 'file') {
            const next = rebaseManagedPath(settings.auth.value, source, target, node_path_1.default.join(xRuntime_1.X_COOKIE_IMPORT.managedDirectory, xRuntime_1.X_COOKIE_IMPORT.managedFile));
            if (next !== settings.auth.value) {
                settings.auth.value = next;
                writeAtomic(settingsFile, JSON.stringify(settings, null, 2));
            }
        }
    }
}
function hashFile(file) {
    const hash = (0, node_crypto_1.createHash)('sha256');
    const fd = node_fs_1.default.openSync(file, 'r');
    const buffer = Buffer.alloc(1024 * 1024);
    try {
        let read;
        while ((read = node_fs_1.default.readSync(fd, buffer, 0, buffer.length, null)) > 0)
            hash.update(buffer.subarray(0, read));
    }
    finally {
        node_fs_1.default.closeSync(fd);
    }
    return hash.digest('hex');
}
function manifest(root) {
    return listFiles(root).files.map((relative) => ({ relative, size: node_fs_1.default.statSync(node_path_1.default.join(root, relative)).size, sha256: hashFile(node_path_1.default.join(root, relative)) }));
}
function verifyManifest(root, entries) {
    validateManifest(entries);
    assertCanonicalRoot(root);
    const actual = manifest(root);
    if (JSON.stringify(actual) !== JSON.stringify(entries))
        throw new DataLocationFailure('migration-failed');
}
function assertCanonicalRoot(directory, allowMissing = false) {
    if (!samePath(canonicalDirectory(directory, allowMissing), directory)) {
        throw new DataLocationFailure('unsafe-path');
    }
}
function assertMigrationRoots(p, controlDir) {
    assertCanonicalRoot(p.sourceDir);
    assertCanonicalRoot(p.targetDir, true);
    const staging = stagingPath(p);
    assertCanonicalRoot(staging, true);
    const control = canonicalDirectory(controlDir);
    for (const root of [p.targetDir, staging]) {
        if (pathInside(root, p.sourceDir) || pathInside(p.sourceDir, root) ||
            pathInside(root, control) || pathInside(control, root)) {
            throw new DataLocationFailure('unsafe-path');
        }
    }
    if (pathInside(staging, p.targetDir) || pathInside(p.targetDir, staging)) {
        throw new DataLocationFailure('unsafe-path');
    }
}
function syncCopiedFile(file) {
    if (process.platform !== 'win32') {
        const fd = node_fs_1.default.openSync(file, 'r');
        try {
            node_fs_1.default.fsyncSync(fd);
        }
        finally {
            node_fs_1.default.closeSync(fd);
        }
        return;
    }
    const mode = node_fs_1.default.statSync(file).mode & 0o777;
    const readonly = !(mode & 0o200);
    let fd;
    // Only the transaction-owned copy is made writable. Keep its write handle
    // open while restoring the attribute so that restoration is also flushed.
    try {
        if (readonly)
            node_fs_1.default.chmodSync(file, mode | 0o200);
        fd = node_fs_1.default.openSync(file, 'r+');
        node_fs_1.default.fsyncSync(fd);
    }
    finally {
        try {
            if (readonly) {
                node_fs_1.default.chmodSync(file, mode);
                if (fd !== undefined)
                    node_fs_1.default.fsyncSync(fd);
            }
        }
        finally {
            if (fd !== undefined)
                node_fs_1.default.closeSync(fd);
        }
    }
}
function syncDirectoryTree(root) {
    assertCanonicalRoot(root);
    for (const name of node_fs_1.default.readdirSync(root)) {
        if (TRANSIENT_NAMES.has(name))
            continue;
        const child = node_path_1.default.join(root, name);
        const stat = node_fs_1.default.lstatSync(child);
        if (stat.isSymbolicLink())
            throw new DataLocationFailure('unsafe-path');
        if (stat.isDirectory())
            syncDirectoryTree(child);
        else if (!stat.isFile())
            throw new DataLocationFailure('unsafe-path');
    }
    syncDirectory(root);
}
function processAlive(pid) {
    try {
        process.kill(pid, 0);
        return true;
    }
    catch (error) {
        return error.code !== 'ESRCH';
    }
}
/**
 * 丢弃 pending 之前先删掉这次迁移的 staging 副本。staging 以本次迁移的 uuid 命名，
 * pending 一丢就再也没人认得它：留下的是一份已拷贝的用户数据（cookie、授权文件），
 * 在 ENOSPC 场景下还占着磁盘，让下一次迁移继续 insufficient-space。
 *
 * 两个约束：
 * - 只在根路径校验通过后才删。assertMigrationRoots 本身就可能是抛出者，拿未校验的
 *   pending 去删目录等于按记录里的任意路径递归删除。
 * - 尽力而为。staging 里的只读子目录（0500）会让 rmSync 抛错，这时保留残留，
 *   绝不能把真正的失败原因盖成 permission-denied，也不能抛出去中断启动。
 */
function discardStagingCopy(p, controlDir) {
    try {
        assertMigrationRoots(p, controlDir);
        const orphan = stagingPath(p);
        if (node_fs_1.default.existsSync(orphan))
            node_fs_1.default.rmSync(orphan, { recursive: true, force: true });
    }
    catch {
        // 残留留给下一次迁移；它换一个 uuid，不会被这份残留影响。
    }
}
function recoverMigration(controlDir, defaultDir) {
    const record = readLocationRecord(controlDir, defaultDir);
    const p = record.pending;
    if (!p)
        return { activeDir: record.activeDir };
    // Never copy a live profile, or carry an unconfirmed restart across a crash.
    if (!p.stopped || processAlive(p.sourcePid)) {
        if (processAlive(p.sourcePid))
            throw new DataLocationFailure('busy');
        discardStagingCopy(p, controlDir);
        cancelMigration(controlDir, defaultDir);
        return { activeDir: record.activeDir, warning: 'migration-failed' };
    }
    const staging = stagingPath(p);
    try {
        assertMigrationRoots(p, controlDir);
        if (p.phase === 'requested') {
            validateDataTarget(p.sourceDir, p.targetDir, controlDir);
            // A previous interrupted copy is transaction-owned and never used as data.
            if (node_fs_1.default.existsSync(staging))
                node_fs_1.default.rmSync(staging, { recursive: true });
            node_fs_1.default.mkdirSync(staging, { mode: 0o700 });
            // staging 必须在创建的那一刻就是 0700（先建再 chmod 会留一个默认权限的窗口），
            // 而 cpSync 对已存在的目标目录直接抛 ERR_FS_CP_EEXIST（Node 26 实测），所以不能
            // 整目录拷进来。逐个顶层条目拷贝：errorOnExist 仍然覆盖每一个真实条目。
            const notTransient = (file) => !TRANSIENT_NAMES.has(node_path_1.default.basename(file));
            for (const name of node_fs_1.default.readdirSync(p.sourceDir)) {
                if (!notTransient(name))
                    continue;
                node_fs_1.default.cpSync(node_path_1.default.join(p.sourceDir, name), node_path_1.default.join(staging, name), {
                    recursive: true, force: false, errorOnExist: true, preserveTimestamps: true,
                    filter: notTransient,
                });
            }
            const original = manifest(p.sourceDir);
            verifyManifest(staging, original);
            rewriteInternalPaths(staging, p.sourceDir, p.targetDir);
            p.files = manifest(staging);
            // fsync every copied file before making the destination discoverable.
            for (const entry of p.files)
                syncCopiedFile(node_path_1.default.join(staging, entry.relative));
            syncDirectoryTree(staging);
            p.phase = 'ready';
            saveLocationRecord(controlDir, record);
        }
        if (p.phase === 'ready') {
            if (!p.files)
                throw new DataLocationFailure('migration-failed');
            assertMigrationRoots(p, controlDir);
            if (node_fs_1.default.existsSync(staging)) {
                verifyManifest(staging, p.files);
                syncDirectoryTree(staging);
                if (node_fs_1.default.existsSync(p.targetDir)) {
                    if (node_fs_1.default.readdirSync(p.targetDir).length)
                        throw new DataLocationFailure('target-not-empty');
                    node_fs_1.default.rmdirSync(p.targetDir);
                }
                node_fs_1.default.renameSync(staging, p.targetDir);
                syncDirectory(node_path_1.default.dirname(p.targetDir));
            }
            else {
                // Crash after rename but before the phase journal was saved.
                verifyManifest(p.targetDir, p.files);
            }
            p.phase = 'published';
            saveLocationRecord(controlDir, record);
        }
        if (!p.files)
            throw new DataLocationFailure('migration-failed');
        assertMigrationRoots(p, controlDir);
        verifyManifest(p.targetDir, p.files);
        syncDirectoryTree(p.targetDir);
        // Also close the crash window after rename but before its parent was synced.
        syncDirectory(node_path_1.default.dirname(p.targetDir));
        saveLocationRecord(controlDir, { version: 1, activeDir: p.targetDir });
        return { activeDir: p.targetDir };
    }
    catch (error) {
        // The source is never removed. A failed transaction cannot silently commit.
        // A record rename can succeed before its directory fsync fails. Explicitly
        // restore the source pointer too; if that cannot be made durable, throw and
        // abort startup rather than use one profile while the record names another.
        // 先清残留再丢 pending：rename 成功之后失败时 staging 已经不在，existsSync 兜住。
        discardStagingCopy(p, controlDir);
        saveLocationRecord(controlDir, { version: 1, activeDir: record.activeDir });
        return { activeDir: record.activeDir, warning: dataLocationError(error) };
    }
}
function dataLocationError(error) {
    if (error instanceof DataLocationFailure)
        return error.code;
    const code = error?.code;
    if (code === 'ENOSPC')
        return 'insufficient-space';
    if (code === 'EACCES' || code === 'EPERM' || code === 'EROFS')
        return 'permission-denied';
    return 'migration-failed';
}
