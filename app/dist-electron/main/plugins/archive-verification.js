"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readPluginFile = readPluginFile;
exports.verifyArchiveFile = verifyArchiveFile;
exports.checkInstalledFiles = checkInstalledFiles;
const node_fs_1 = require("node:fs");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const registry_1 = require("./registry");
const material_download_1 = require("./material-download");
function sameFile(a, b) {
    return a.dev === b.dev && a.ino === b.ino && a.size === b.size &&
        a.ctimeNs === b.ctimeNs && a.mtimeNs === b.mtimeNs;
}
async function directoryIdentity(directory) {
    const stat = await promises_1.default.lstat(directory, { bigint: true });
    if (!stat.isDirectory())
        throw new Error('plugin directory changed');
    return stat;
}
async function readExactBytes(handle, size) {
    // 固定长度读取，限制并发增长文件可占的内存。
    const bytes = Buffer.alloc(size);
    let offset = 0;
    while (offset < size) {
        const { bytesRead } = await handle.read(bytes, offset, size - offset, offset);
        if (!bytesRead)
            throw new Error('plugin file changed');
        offset += bytesRead;
    }
    return bytes;
}
async function readPluginFile(file, maxBytes) {
    const directory = node_path_1.default.dirname(file);
    const parent = node_path_1.default.dirname(directory);
    const [parentBefore, dirBefore, before] = await Promise.all([
        directoryIdentity(parent), directoryIdentity(directory), promises_1.default.lstat(file, { bigint: true }),
    ]);
    if (!before.isFile() || before.size <= 0n)
        throw new Error('invalid plugin archive');
    if (maxBytes !== undefined && before.size > maxBytes)
        throw new Error('plugin archive is too large');
    const flags = node_fs_1.constants.O_RDONLY | (node_fs_1.constants.O_NOFOLLOW ?? 0) | (node_fs_1.constants.O_NONBLOCK ?? 0);
    const handle = await promises_1.default.open(file, flags);
    try {
        if (!sameFile(before, await handle.stat({ bigint: true })))
            throw new Error('plugin archive changed');
        const bytes = maxBytes === undefined
            ? await handle.readFile()
            : await readExactBytes(handle, Number(before.size));
        const [after, dirAfter, parentAfter] = await Promise.all([
            promises_1.default.lstat(file, { bigint: true }), directoryIdentity(directory), directoryIdentity(parent),
        ]);
        if (!after.isFile() || !sameFile(before, after) ||
            dirBefore.dev !== dirAfter.dev || dirBefore.ino !== dirAfter.ino ||
            parentBefore.dev !== parentAfter.dev || parentBefore.ino !== parentAfter.ino) {
            throw new Error('plugin archive changed');
        }
        return bytes;
    }
    finally {
        await handle.close();
    }
}
async function verifyArchiveFile(file) {
    return (0, material_download_1.verifyArchive)(await readPluginFile(file, registry_1.YT_DLP_REGISTRY.maxArchiveBytes));
}
async function checkInstalledFiles(directory, manifest, archive) {
    const snapshot = () => Promise.all([
        promises_1.default.lstat(node_path_1.default.join(directory, manifest), { bigint: true }),
        promises_1.default.lstat(node_path_1.default.join(directory, archive), { bigint: true }),
        directoryIdentity(directory),
        directoryIdentity(node_path_1.default.dirname(directory)),
    ]);
    const before = await snapshot();
    return async () => {
        const after = await snapshot();
        const stable = before.every((stat, i) => i < 2
            ? stat.isFile() && after[i].isFile() && sameFile(stat, after[i])
            : stat.dev === after[i].dev && stat.ino === after[i].ino);
        if (!stable)
            throw new Error('plugin materials failed validation');
    };
}
