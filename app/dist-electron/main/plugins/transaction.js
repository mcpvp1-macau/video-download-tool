"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.recoverDirectorySwap = recoverDirectorySwap;
exports.commitDirectorySwap = commitDirectorySwap;
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const durable_json_1 = require("./durable-json");
function pathsFor(root) {
    const parent = node_path_1.default.dirname(root);
    return {
        parent,
        backup: node_path_1.default.join(parent, '.yt-dlp-backup'),
        marker: node_path_1.default.join(parent, '.yt-dlp-transaction.json'),
    };
}
async function exists(target) {
    return Boolean(await promises_1.default.stat(target).catch(() => null));
}
async function writeMarker(file, marker) {
    await (0, durable_json_1.writeJsonAtomic)(file, marker, 0);
}
async function readMarker(file) {
    try {
        const value = JSON.parse(await promises_1.default.readFile(file, 'utf8'));
        if (value.schemaVersion !== 1)
            return null;
        if (!['prepared', 'backed_up', 'swapped', 'committed'].includes(value.phase))
            return null;
        return typeof value.staging === 'string' ? value : null;
    }
    catch {
        return null;
    }
}
function safeStaging(parent, staging) {
    return node_path_1.default.dirname(staging) === parent && node_path_1.default.basename(staging).startsWith('.yt-dlp-staging-');
}
function isDebris(name) {
    return name.startsWith('.yt-dlp-staging-') ||
        (name.startsWith('.yt-dlp-transaction.json.') && name.endsWith('.tmp'));
}
async function removeTransactionDebris(parent) {
    const entries = await promises_1.default.readdir(parent, { withFileTypes: true }).catch(() => []);
    await Promise.all(entries
        .filter((entry) => isDebris(entry.name))
        .map((entry) => promises_1.default.rm(node_path_1.default.join(parent, entry.name), { recursive: true, force: true })));
}
async function clearJournal(root, marker) {
    const paths = pathsFor(root);
    if (marker && safeStaging(paths.parent, marker.staging)) {
        await promises_1.default.rm(marker.staging, { recursive: true, force: true });
    }
    await removeTransactionDebris(paths.parent);
    await promises_1.default.rm(paths.marker, { force: true });
    await (0, durable_json_1.syncDirectory)(paths.parent);
}
async function recoverDirectorySwap(root, isCommitted) {
    const paths = pathsFor(root);
    let names;
    try {
        names = await promises_1.default.readdir(paths.parent);
    }
    catch (error) {
        if (error.code === 'ENOENT')
            return;
        throw error;
    }
    const hasMarker = names.includes(node_path_1.default.basename(paths.marker));
    const backupExists = names.includes(node_path_1.default.basename(paths.backup));
    if (!hasMarker && !backupExists && !names.some(isDebris))
        return;
    const marker = hasMarker ? await readMarker(paths.marker) : null;
    const rootExists = names.includes(node_path_1.default.basename(root));
    const committed = rootExists && (backupExists || marker !== null)
        ? await isCommitted().catch(() => false)
        : false;
    if (backupExists && committed) {
        await promises_1.default.rm(paths.backup, { recursive: true, force: true });
    }
    else if (backupExists) {
        if (rootExists)
            await promises_1.default.rm(root, { recursive: true, force: true });
        await promises_1.default.rename(paths.backup, root);
    }
    else if (marker && rootExists && !committed) {
        await promises_1.default.rm(root, { recursive: true, force: true });
    }
    await clearJournal(root, marker);
}
async function rollbackSwap(root, backedUp, swapped) {
    const paths = pathsFor(root);
    if (swapped)
        await promises_1.default.rm(root, { recursive: true, force: true });
    if (backedUp && await exists(paths.backup))
        await promises_1.default.rename(paths.backup, root);
    await promises_1.default.rm(paths.marker, { force: true });
    await (0, durable_json_1.syncDirectory)(paths.parent);
}
async function commitDirectorySwap(options) {
    const paths = pathsFor(options.root);
    await promises_1.default.mkdir(paths.parent, { recursive: true });
    let backedUp = false;
    let swapped = false;
    let installed = false;
    await writeMarker(paths.marker, { schemaVersion: 1, phase: 'prepared', staging: options.staging });
    try {
        if (await exists(options.root)) {
            await promises_1.default.rename(options.root, paths.backup);
            backedUp = true;
            await (0, durable_json_1.syncDirectory)(paths.parent);
        }
        await writeMarker(paths.marker, { schemaVersion: 1, phase: 'backed_up', staging: options.staging });
        await options.onStage?.('after_backup');
        await promises_1.default.rename(options.staging, options.root);
        swapped = true;
        await writeMarker(paths.marker, { schemaVersion: 1, phase: 'swapped', staging: options.staging });
        await options.onStage?.('after_swap');
        await options.commit();
        installed = true;
        try {
            await writeMarker(paths.marker, {
                schemaVersion: 1,
                phase: 'committed',
                staging: options.staging,
            });
            await options.onStage?.('after_commit');
            if (backedUp)
                await promises_1.default.rm(paths.backup, { recursive: true, force: true });
            await clearJournal(options.root, null);
        }
        catch {
            // The new root is committed. Leave the journal/backup for startup recovery
            // rather than reporting a failed install or rolling back valid materials.
        }
    }
    catch (error) {
        if (!installed)
            await rollbackSwap(options.root, backedUp, swapped);
        throw error;
    }
}
