"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.recoverManagedReplacement = recoverManagedReplacement;
exports.beginManagedReplacement = beginManagedReplacement;
exports.commitManagedReplacement = commitManagedReplacement;
exports.rollbackManagedReplacement = rollbackManagedReplacement;
exports.removeManagedFile = removeManagedFile;
const node_crypto_1 = require("node:crypto");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const FILE_MODE = 0o600;
const DIRECTORY_MODE = 0o700;
const STORAGE_WRITE_ERROR = '无法在本机保存 cookies.txt，请检查应用数据目录权限后重试。';
const STORAGE_DELETE_ERROR = '无法删除本机 cookies.txt，请检查应用数据目录权限后重试。';
const pendingImports = new Map();
async function writeAtomic(target, data) {
    const directory = node_path_1.default.dirname(target);
    const temporary = node_path_1.default.join(directory, `.${node_path_1.default.basename(target)}.${(0, node_crypto_1.randomUUID)()}.tmp`);
    await promises_1.default.mkdir(directory, { recursive: true, mode: DIRECTORY_MODE });
    try {
        const handle = await promises_1.default.open(temporary, 'wx', FILE_MODE);
        try {
            await handle.writeFile(data);
            await handle.sync();
        }
        finally {
            await handle.close();
        }
        await promises_1.default.rename(temporary, target);
    }
    catch (error) {
        await promises_1.default.unlink(temporary).catch(() => undefined);
        throw error;
    }
}
async function pathExists(target) {
    try {
        await promises_1.default.stat(target);
        return true;
    }
    catch (error) {
        if (error.code === 'ENOENT')
            return false;
        throw new Error(STORAGE_WRITE_ERROR);
    }
}
async function unlinkIfExists(target) {
    try {
        await promises_1.default.unlink(target);
    }
    catch (error) {
        if (error.code !== 'ENOENT')
            throw error;
    }
}
function pendingPaths(target, id, hadPrevious) {
    return {
        id,
        target,
        backup: `${target}.rollback`,
        journal: `${target}.transaction.json`,
        hadPrevious,
    };
}
function requirePending(transactionId) {
    const pending = pendingImports.get(transactionId);
    if (!pending) {
        throw new Error('cookies.txt 导入事务已失效，请重新选择文件。');
    }
    return pending;
}
function clearPendingForTarget(target) {
    for (const [id, pending] of pendingImports) {
        if (pending.target === target)
            pendingImports.delete(id);
    }
}
async function rollbackOnDisk(current) {
    try {
        const backupExists = await pathExists(current.backup);
        if (current.hadPrevious && backupExists) {
            await unlinkIfExists(current.target);
            await promises_1.default.rename(current.backup, current.target);
        }
        else if (!current.hadPrevious) {
            await unlinkIfExists(current.target);
        }
        await unlinkIfExists(current.journal);
        clearPendingForTarget(current.target);
    }
    catch {
        throw new Error(STORAGE_WRITE_ERROR);
    }
}
async function recoverInterruptedReplacement(current) {
    try {
        const targetExists = await pathExists(current.target);
        const backupExists = await pathExists(current.backup);
        if (targetExists) {
            await unlinkIfExists(current.backup);
        }
        else if (backupExists) {
            await promises_1.default.rename(current.backup, current.target);
        }
        await unlinkIfExists(current.journal);
        clearPendingForTarget(current.target);
    }
    catch {
        throw new Error(STORAGE_WRITE_ERROR);
    }
}
async function recoverManagedReplacement(target) {
    const probe = pendingPaths(target, '', false);
    let parsed;
    try {
        const raw = await promises_1.default.readFile(probe.journal, 'utf8');
        parsed = JSON.parse(raw);
        if (typeof parsed.id !== 'string' || typeof parsed.hadPrevious !== 'boolean') {
            throw new Error('invalid transaction journal');
        }
    }
    catch (error) {
        if (error.code === 'ENOENT') {
            clearPendingForTarget(target);
            return;
        }
        await recoverInterruptedReplacement(probe);
        return;
    }
    await recoverInterruptedReplacement(pendingPaths(target, parsed.id, parsed.hadPrevious));
}
async function beginManagedReplacement(target, data) {
    await recoverManagedReplacement(target);
    const transactionId = (0, node_crypto_1.randomUUID)();
    const current = pendingPaths(target, transactionId, await pathExists(target));
    try {
        await writeAtomic(current.journal, Buffer.from(JSON.stringify({
            id: transactionId,
            hadPrevious: current.hadPrevious,
        })));
        if (current.hadPrevious)
            await promises_1.default.rename(target, current.backup);
        await writeAtomic(target, data);
    }
    catch {
        await rollbackOnDisk(current).catch(() => undefined);
        throw new Error(STORAGE_WRITE_ERROR);
    }
    pendingImports.set(transactionId, current);
    return transactionId;
}
async function commitManagedReplacement(transactionId) {
    const current = requirePending(transactionId);
    try {
        if (current.hadPrevious)
            await unlinkIfExists(current.backup);
        pendingImports.delete(transactionId);
        await unlinkIfExists(current.journal).catch(() => undefined);
    }
    catch {
        throw new Error(STORAGE_WRITE_ERROR);
    }
}
async function rollbackManagedReplacement(transactionId) {
    await rollbackOnDisk(requirePending(transactionId));
}
async function removeManagedFile(target) {
    try {
        await recoverManagedReplacement(target);
        await unlinkIfExists(target);
    }
    catch {
        throw new Error(STORAGE_DELETE_ERROR);
    }
}
