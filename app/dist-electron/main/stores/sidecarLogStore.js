"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sidecarLogStore = exports.SidecarLogStore = void 0;
const node_fs_1 = __importDefault(require("node:fs"));
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const node_string_decoder_1 = require("node:string_decoder");
const startup_timing_1 = require("../startup-timing");
const stderrRedactor_1 = require("./stderrRedactor");
const DEFAULT_MAX_RING_LINES = 5_000;
const DEFAULT_MAX_FILE_BYTES = 10 * 1024 * 1024;
const DEFAULT_MAX_FILES = 20;
const DEFAULT_MAX_LINE_CHARS = 64 * 1024;
class SidecarLogStore {
    maxRingLines;
    maxFileBytes;
    maxFiles;
    maxLineChars;
    ring = [];
    decoder = new node_string_decoder_1.StringDecoder('utf8');
    remainder = '';
    logDirectory = null;
    sessionName = '';
    segment = 0;
    currentPath = null;
    currentBytes = 0;
    active = false;
    persistenceGeneration = 0;
    writeQueue = Promise.resolve();
    constructor(options = {}) {
        this.maxRingLines = options.maxRingLines ?? DEFAULT_MAX_RING_LINES;
        this.maxFileBytes = options.maxFileBytes ?? DEFAULT_MAX_FILE_BYTES;
        this.maxFiles = options.maxFiles ?? DEFAULT_MAX_FILES;
        this.maxLineChars = Math.max(256, options.maxLineChars ?? DEFAULT_MAX_LINE_CHARS);
    }
    startSession(userDataDir, sessionName) {
        if (this.active)
            this.finishSession('session superseded');
        const nextLogDirectory = node_path_1.default.join(userDataDir, 'logs');
        try {
            node_fs_1.default.mkdirSync(nextLogDirectory, { recursive: true });
            this.logDirectory = nextLogDirectory;
        }
        catch {
            this.logDirectory = null;
        }
        this.persistenceGeneration += 1;
        this.sessionName = sessionName.replace(/[^A-Za-z0-9_.-]/g, '-');
        this.segment = 0;
        this.currentPath = null;
        this.currentBytes = 0;
        this.decoder = new node_string_decoder_1.StringDecoder('utf8');
        this.remainder = '';
        this.active = true;
        this.recordMain(`session started name=${this.sessionName}`);
    }
    /** 主窗口可能早于 sidecar 产生诊断事件，按需建立日志会话。 */
    ensureSession(userDataDir, sessionName) {
        if (!this.active)
            this.startSession(userDataDir, sessionName);
    }
    captureStderr(chunk) {
        if (!this.active)
            return;
        const text = typeof chunk === 'string' ? chunk : this.decoder.write(chunk);
        this.consume(text);
    }
    recordMain(message) {
        if (!this.active)
            return;
        this.acceptLines([
            `[${new Date().toISOString()}] [electron] ${message.replace(/[\r\n]+/g, ' ')}`,
        ]);
    }
    finishSession(message) {
        if (!this.active)
            return;
        const tail = this.decoder.end();
        if (tail)
            this.consume(tail);
        if (this.remainder) {
            this.acceptLines([this.remainder.replace(/\r$/, '')]);
            this.remainder = '';
        }
        this.recordMain(message);
        this.active = false;
        this.currentPath = null;
    }
    getTail(limit) {
        if (!Number.isFinite(limit) || limit <= 0)
            return [];
        const count = Math.min(Math.trunc(limit), this.maxRingLines);
        return this.ring.slice(-count);
    }
    getDirectory() {
        return this.logDirectory;
    }
    async flush() {
        await this.writeQueue;
    }
    async readTail(limit) {
        if (!Number.isFinite(limit) || limit <= 0)
            return [];
        const count = Math.trunc(limit);
        await this.flush();
        if (!this.logDirectory)
            return this.getTail(count);
        try {
            const files = await this.listLogFiles();
            let lines = [];
            for (let index = files.length - 1; index >= 0 && lines.length < count; index -= 1) {
                const content = await promises_1.default.readFile(files[index].path, 'utf8');
                const fileLines = content.split(/\r?\n/).filter(Boolean);
                const needed = count - lines.length;
                lines = fileLines.slice(-needed).concat(lines);
            }
            return lines.slice(-count);
        }
        catch {
            return this.getTail(count);
        }
    }
    consume(text) {
        const combined = this.remainder + text;
        const parts = combined.split('\n');
        this.remainder = parts.pop() ?? '';
        this.acceptLines(parts.map((line) => line.replace(/\r$/, '')).filter(Boolean));
        while (this.remainder.length > this.maxLineChars) {
            const chunk = this.remainder.slice(0, this.maxLineChars);
            this.remainder = this.remainder.slice(this.maxLineChars);
            this.acceptLines([`${chunk} …[stderr line truncated; continuation follows]`]);
        }
    }
    acceptLines(rawLines) {
        const lines = rawLines
            .map(stderrRedactor_1.redactStderrLine)
            .flatMap((line) => this.splitLongLine(line));
        for (const line of lines) {
            if (line.startsWith('startup timing '))
                startup_timing_1.startupTiming.capturePythonLine(line);
            this.ring.push(line);
            if (this.ring.length > this.maxRingLines)
                this.ring.shift();
            this.queueLine(line);
        }
    }
    splitLongLine(line) {
        if (line.length <= this.maxLineChars)
            return [line];
        const chunks = [];
        for (let offset = 0; offset < line.length; offset += this.maxLineChars) {
            const chunk = line.slice(offset, offset + this.maxLineChars);
            const continued = offset + this.maxLineChars < line.length;
            chunks.push(continued ? `${chunk} …[stderr line truncated; continuation follows]` : chunk);
        }
        return chunks;
    }
    queueLine(line) {
        const payload = `${line}\n`;
        const bytes = Buffer.byteLength(payload);
        let openedSegment = false;
        if (this.currentPath === null ||
            (this.currentBytes > 0 && this.currentBytes + bytes > this.maxFileBytes)) {
            this.openSegment();
            openedSegment = true;
        }
        if (this.currentPath === null)
            return;
        const target = this.currentPath;
        const generation = this.persistenceGeneration;
        this.currentBytes += bytes;
        this.writeQueue = this.writeQueue
            .then(() => promises_1.default.appendFile(target, payload, 'utf8'))
            .catch(() => {
            if (generation !== this.persistenceGeneration)
                return;
            this.logDirectory = null;
            this.currentPath = null;
            this.currentBytes = 0;
        });
        if (openedSegment) {
            this.writeQueue = this.writeQueue
                .then(() => this.pruneFiles())
                .catch(() => undefined);
        }
    }
    openSegment() {
        if (!this.logDirectory)
            return;
        try {
            this.segment += 1;
            const suffix = String(this.segment).padStart(3, '0');
            this.currentPath = node_path_1.default.join(this.logDirectory, `sidecar-${this.sessionName}-${suffix}.log`);
            node_fs_1.default.closeSync(node_fs_1.default.openSync(this.currentPath, 'a'));
            this.currentBytes = node_fs_1.default.statSync(this.currentPath).size;
        }
        catch {
            this.logDirectory = null;
            this.currentPath = null;
            this.currentBytes = 0;
        }
    }
    pruneFiles() {
        let files;
        try {
            files = this.listLogFilesSync();
        }
        catch {
            return;
        }
        for (const file of files.slice(0, Math.max(0, files.length - this.maxFiles))) {
            try {
                node_fs_1.default.unlinkSync(file.path);
            }
            catch {
                // Logging must never prevent the sidecar from starting.
            }
        }
    }
    listLogFilesSync() {
        if (!this.logDirectory)
            return [];
        return node_fs_1.default
            .readdirSync(this.logDirectory)
            .filter((name) => /^sidecar-.*\.log$/.test(name))
            .map((name) => {
            const filePath = node_path_1.default.join(this.logDirectory, name);
            return { path: filePath, mtimeMs: node_fs_1.default.statSync(filePath).mtimeMs };
        })
            .sort((left, right) => left.mtimeMs - right.mtimeMs || left.path.localeCompare(right.path));
    }
    async listLogFiles() {
        if (!this.logDirectory)
            return [];
        const names = await promises_1.default.readdir(this.logDirectory);
        const files = await Promise.all(names
            .filter((name) => /^sidecar-.*\.log$/.test(name))
            .map(async (name) => {
            const filePath = node_path_1.default.join(this.logDirectory, name);
            return { path: filePath, mtimeMs: (await promises_1.default.stat(filePath)).mtimeMs };
        }));
        return files.sort((left, right) => left.mtimeMs - right.mtimeMs || left.path.localeCompare(right.path));
    }
}
exports.SidecarLogStore = SidecarLogStore;
exports.sidecarLogStore = new SidecarLogStore();
