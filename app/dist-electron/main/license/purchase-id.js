"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrCreateCommerceClientId = getOrCreateCommerceClientId;
exports.__resetCommerceClientIdForTests = __resetCommerceClientIdForTests;
const electron_1 = require("electron");
const node_crypto_1 = require("node:crypto");
const node_fs_1 = require("node:fs");
const node_path_1 = __importDefault(require("node:path"));
const CLIENT_ID_FILE = 'commerce-client-id';
const UUID_V4_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
let pendingId = null;
function clientIdPath() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), CLIENT_ID_FILE);
}
function validClientId(value) {
    const trimmed = value.trim();
    return UUID_V4_RE.test(trimmed) ? trimmed : null;
}
async function readClientId(target) {
    try {
        return validClientId(await node_fs_1.promises.readFile(target, 'utf8'));
    }
    catch (error) {
        if (error.code === 'ENOENT')
            return null;
        throw error;
    }
}
async function writeClientId(target, value) {
    const temporary = `${target}.${process.pid}.${(0, node_crypto_1.randomUUID)()}.tmp`;
    await node_fs_1.promises.mkdir(node_path_1.default.dirname(target), { recursive: true, mode: 0o700 });
    try {
        await node_fs_1.promises.writeFile(temporary, value, { encoding: 'utf8', mode: 0o600, flag: 'wx' });
        await node_fs_1.promises.rename(temporary, target);
    }
    catch (error) {
        await node_fs_1.promises.rm(temporary, { force: true }).catch(() => undefined);
        throw error;
    }
}
async function loadOrCreateClientId() {
    const target = clientIdPath();
    const existing = await readClientId(target);
    if (existing)
        return existing;
    const created = (0, node_crypto_1.randomUUID)();
    await writeClientId(target, created);
    return created;
}
async function getOrCreateCommerceClientId() {
    if (!pendingId)
        pendingId = loadOrCreateClientId();
    try {
        return await pendingId;
    }
    catch (error) {
        pendingId = null;
        throw error;
    }
}
function __resetCommerceClientIdForTests() {
    pendingId = null;
}
