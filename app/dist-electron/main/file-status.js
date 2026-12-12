"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectMediaFiles = inspectMediaFiles;
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const safeMediaRoot_1 = require("./stores/safeMediaRoot");
const MAX_PATHS = 100;
const MAX_PATH_LENGTH = 4096;
const unknownStatus = (file) => ({ path: file, exists: null, size: null, isDirectory: false });
async function inspectOne(file, root) {
    const unknown = unknownStatus(file);
    if (!(0, safeMediaRoot_1.isSafePath)(file) || file.length > MAX_PATH_LENGTH || !node_path_1.default.isAbsolute(file) || !(0, safeMediaRoot_1.isWithinSafeRoot)(file, root))
        return unknown;
    try {
        const [actual, actualRoot] = await Promise.all([promises_1.default.realpath(file), promises_1.default.realpath(root)]);
        if (!(0, safeMediaRoot_1.isWithinSafeRoot)(actual, actualRoot))
            return unknown;
        const stat = await promises_1.default.stat(actual);
        return { path: file, exists: true, size: stat.isFile() ? stat.size : null, isDirectory: stat.isDirectory() };
    }
    catch (error) {
        const code = error.code;
        return code === 'ENOENT' || code === 'ENOTDIR' ? { ...unknown, exists: false } : unknown;
    }
}
async function inspectMediaFiles(files, root) {
    if (!Array.isArray(files) || files.length > MAX_PATHS || !files.every((file) => typeof file === 'string'))
        return [];
    const result = [];
    for (const file of new Set(files))
        result.push(await inspectOne(file, root));
    return result;
}
