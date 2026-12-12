"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.syncDirectory = syncDirectory;
exports.writeJsonAtomic = writeJsonAtomic;
const node_crypto_1 = require("node:crypto");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const UNSUPPORTED_DIRECTORY_SYNC = new Set([
    'EACCES',
    'EISDIR',
    'EINVAL',
    'ENOTSUP',
    'EPERM',
]);
async function syncDirectory(directory) {
    let handle;
    try {
        handle = await promises_1.default.open(directory, 'r');
    }
    catch (error) {
        if (UNSUPPORTED_DIRECTORY_SYNC.has(error.code ?? ''))
            return;
        throw error;
    }
    try {
        await handle.sync();
    }
    catch (error) {
        if (!UNSUPPORTED_DIRECTORY_SYNC.has(error.code ?? '')) {
            throw error;
        }
    }
    finally {
        await handle.close();
    }
}
async function writeJsonAtomic(file, value, options = 2) {
    await promises_1.default.mkdir(node_path_1.default.dirname(file), { recursive: true });
    const temp = `${file}.${(0, node_crypto_1.randomUUID)()}.tmp`;
    try {
        const handle = await promises_1.default.open(temp, 'w');
        try {
            await handle.writeFile(JSON.stringify(value, null, typeof options === 'number' ? options : 2), 'utf8');
            await handle.sync();
        }
        finally {
            await handle.close();
        }
        if (typeof options !== 'number')
            await options.beforeRename();
        await promises_1.default.rename(temp, file);
        await syncDirectory(node_path_1.default.dirname(file));
    }
    catch (error) {
        await promises_1.default.rm(temp, { force: true }).catch(() => { });
        throw error;
    }
}
