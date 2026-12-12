"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrCreateDatabaseKey = getOrCreateDatabaseKey;
const electron_1 = require("electron");
const node_crypto_1 = require("node:crypto");
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const KEY_FILE = 'telegram-database-key.bin';
const KEY_BYTES = 32;
function getOrCreateDatabaseKey() {
    if (!electron_1.safeStorage.isEncryptionAvailable()) {
        throw new Error('Telegram safeStorage encryption is unavailable');
    }
    return loadOrCreate();
}
function loadOrCreate() {
    const file = node_path_1.default.join(electron_1.app.getPath('userData'), KEY_FILE);
    try {
        return decodeKey(electron_1.safeStorage.decryptString(node_fs_1.default.readFileSync(file)));
    }
    catch (error) {
        if (error.code !== 'ENOENT')
            throw error;
    }
    const key = (0, node_crypto_1.randomBytes)(KEY_BYTES);
    try {
        const encrypted = electron_1.safeStorage.encryptString(key.toString('base64'));
        node_fs_1.default.writeFileSync(file, encrypted, { mode: 0o600, flag: 'wx' });
    }
    catch (error) {
        key.fill(0);
        if (error.code === 'EEXIST') {
            return decodeKey(electron_1.safeStorage.decryptString(node_fs_1.default.readFileSync(file)));
        }
        throw error;
    }
    return key;
}
function decodeKey(encoded) {
    const key = Buffer.from(encoded, 'base64');
    if (key.length !== KEY_BYTES || key.toString('base64') !== encoded) {
        key.fill(0);
        throw new Error('Telegram database key ciphertext is invalid');
    }
    return key;
}
