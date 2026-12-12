"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROMO_CACHE_LIMITS = void 0;
exports.createPromoCache = createPromoCache;
const electron_1 = require("electron");
const node_crypto_1 = require("node:crypto");
const node_fs_1 = require("node:fs");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const manifest_1 = require("./manifest");
// 磁盘缓存只为两件事：启动时立刻显示、同一张图不重复下载。读出来照样验签、验哈希，
// 缓存坏了就当没有。数据目录可以被迁移，所以路径每次现取，不在模块加载时固定。
const PROMO_DIR = 'promo';
const IMAGE_DIR = 'img';
const SHA256_HEX = /^[0-9a-f]{64}$/;
// writeAtomic 中断时留下的临时图片：<sha256>.<uuid>.tmp
const IMAGE_TMP = /^[0-9a-f]{64}\.[0-9a-f-]{36}\.tmp$/;
const CACHE_FORMAT = 1;
// 非阻塞打开：缓存项被换成 FIFO 之类时不会卡住（Windows 没有这个标志）
const OPEN_FLAGS = node_fs_1.constants.O_RDONLY | (node_fs_1.constants.O_NONBLOCK ?? 0);
exports.PROMO_CACHE_LIMITS = {
    // 清单和签名放在同一个文件里一次写入：分两次写，中途失败会留下对不上的一对
    manifestFile: 'manifest.json',
    // 清单原文上限 64 KiB，base64 后约 88 KiB，再加签名
    manifestBytes: 128 * 1024,
    imageBytes: manifest_1.MAX_IMAGE_BYTES,
};
function defaultRoot() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), PROMO_DIR);
}
/** 只读不超过上限的普通文件；不存在、太大、不是普通文件都当没有 */
async function readBounded(file, maxBytes) {
    let handle;
    try {
        handle = await promises_1.default.open(file, OPEN_FLAGS);
    }
    catch {
        return null;
    }
    try {
        const stat = await handle.stat();
        if (!stat.isFile() || stat.size > maxBytes)
            return null;
        const buffer = Buffer.alloc(stat.size);
        const { bytesRead } = await handle.read(buffer, 0, stat.size, 0);
        return buffer.subarray(0, bytesRead);
    }
    catch {
        return null;
    }
    finally {
        await handle.close().catch(() => undefined);
    }
}
async function writeAtomic(file, data) {
    await promises_1.default.mkdir(node_path_1.default.dirname(file), { recursive: true });
    const tmp = `${file}.${(0, node_crypto_1.randomUUID)()}.tmp`;
    try {
        await promises_1.default.writeFile(tmp, data);
        await promises_1.default.rename(tmp, file);
    }
    catch (error) {
        await promises_1.default.rm(tmp, { force: true });
        throw error;
    }
}
function encodeManifest(bytes, signature) {
    return JSON.stringify({ v: CACHE_FORMAT, manifest: Buffer.from(bytes).toString('base64'), signature });
}
function decodeManifest(raw) {
    try {
        const doc = JSON.parse(raw.toString('utf8'));
        if (doc.v !== CACHE_FORMAT || typeof doc.manifest !== 'string' || typeof doc.signature !== 'string')
            return null;
        return { bytes: new Uint8Array(Buffer.from(doc.manifest, 'base64')), signature: doc.signature };
    }
    catch {
        return null;
    }
}
// img 被换成指向别处的链接时 lstat 不是目录：不进去清理
async function isRealDirectory(dir) {
    const stat = await promises_1.default.lstat(dir).catch(() => null);
    return stat?.isDirectory() === true;
}
async function removeRegularFile(file) {
    const stat = await promises_1.default.lstat(file).catch(() => null);
    if (stat?.isFile())
        await promises_1.default.rm(file, { force: true });
}
function isStaleImage(name, keep) {
    return (SHA256_HEX.test(name) && !keep.has(name)) || IMAGE_TMP.test(name);
}
function createPromoCache(root = defaultRoot) {
    const manifestFile = () => node_path_1.default.join(root(), exports.PROMO_CACHE_LIMITS.manifestFile);
    const imageFile = (sha256) => {
        if (!SHA256_HEX.test(sha256))
            throw new Error('promo cache: invalid image key');
        return node_path_1.default.join(root(), IMAGE_DIR, sha256);
    };
    return {
        async readManifest() {
            const raw = await readBounded(manifestFile(), exports.PROMO_CACHE_LIMITS.manifestBytes);
            return raw ? decodeManifest(raw) : null;
        },
        async writeManifest(bytes, signature) {
            await writeAtomic(manifestFile(), encodeManifest(bytes, signature));
        },
        async readImage(sha256) {
            const bytes = await readBounded(imageFile(sha256), exports.PROMO_CACHE_LIMITS.imageBytes);
            return bytes ? new Uint8Array(bytes) : null;
        },
        async writeImage(sha256, bytes) {
            await writeAtomic(imageFile(sha256), bytes);
        },
        async pruneImages(keep) {
            const dir = node_path_1.default.join(root(), IMAGE_DIR);
            if (!(await isRealDirectory(dir)))
                return;
            const names = await promises_1.default.readdir(dir).catch(() => []);
            await Promise.all(names.filter((name) => isStaleImage(name, keep)).map((name) => removeRegularFile(node_path_1.default.join(dir, name))));
        },
    };
}
