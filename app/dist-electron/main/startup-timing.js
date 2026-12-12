"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.startupTiming = exports.StartupTiming = exports.monotonicMs = void 0;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const node_perf_hooks_1 = require("node:perf_hooks");
const HISTORY_RUNS = 10;
const SAMPLE_INTERVAL_MS = 50;
const FILE_PATTERN = /^startup-\d+-\d+-\d+\.log$/;
let sequence = 0;
const monotonicMs = () => node_perf_hooks_1.performance.now();
exports.monotonicMs = monotonicMs;
const millis = (value) => Math.max(0, Math.round(value));
class StartupTiming {
    file = '';
    run = '';
    lines = [];
    writes = Promise.resolve();
    startupFinished = false;
    pythonSpawn = '';
    pythonStages = new Set();
    begin(userData) {
        this.lines = [];
        this.startupFinished = false;
        this.pythonSpawn = '';
        this.pythonStages.clear();
        this.run = `${Date.now()}-${process.pid}-${String(++sequence).padStart(5, '0')}`;
        this.file = node_path_1.default.join(userData, 'logs', `startup-${this.run}.log`);
        const dir = node_path_1.default.dirname(this.file);
        this.writes = node_fs_1.default.promises.mkdir(dir, { recursive: true }).then(async () => {
            await node_fs_1.default.promises.appendFile(this.file, '');
            const previous = await this.previousFiles();
            for (const name of previous.slice(0, -(HISTORY_RUNS - 1)))
                await node_fs_1.default.promises.unlink(node_path_1.default.join(dir, name));
        }).catch(() => undefined);
    }
    record(stage, duration) {
        if (!this.file || (this.startupFinished && stage !== 'force_update_refresh'))
            return;
        this.append(this.line(stage, duration));
        if (stage === 'startup_complete' || stage === 'startup_failed')
            this.startupFinished = true;
    }
    bindPythonSpawn(epoch) {
        if (!this.startupFinished && !this.pythonSpawn)
            this.pythonSpawn = epoch;
    }
    capturePythonLine(line) {
        if (!this.file || !this.pythonSpawn)
            return;
        const match = /^startup timing platform=(win32|darwin|linux) spawn=(\d{1,16}) stage=(python_entry|python_imports|python_ready) duration_ms=\d{1,12}$/.exec(line);
        if (!match || match[1] !== process.platform || match[2] !== this.pythonSpawn || this.pythonStages.has(match[3]))
            return;
        this.pythonStages.add(match[3]);
        this.lines.push(line);
        this.append(line);
    }
    append(line) {
        const file = this.file;
        this.writes = this.writes.then(() => node_fs_1.default.promises.appendFile(file, line + '\n')).catch(() => undefined);
    }
    recordExit(stage, duration) {
        if (!this.file)
            return;
        const line = this.line(stage, duration);
        try {
            node_fs_1.default.mkdirSync(node_path_1.default.dirname(this.file), { recursive: true });
            node_fs_1.default.appendFileSync(this.file, line + '\n');
        }
        catch { /* 诊断目录不可写时仍正常退出。 */ }
    }
    async measure(stage, work, exit = false) {
        const start = (0, exports.monotonicMs)();
        try {
            return await work();
        }
        finally {
            if (exit)
                this.recordExit(stage, (0, exports.monotonicMs)() - start);
            else
                this.record(stage, (0, exports.monotonicMs)() - start);
        }
    }
    // 定时器只活到首轮服务启动结束，最后一次采样包含尚未触发回调的停顿。
    sampleStartupLag() {
        let previous = (0, exports.monotonicMs)();
        let maximum = 0;
        const sample = () => {
            const now = (0, exports.monotonicMs)();
            maximum = Math.max(maximum, now - previous - SAMPLE_INTERVAL_MS);
            previous = now;
        };
        const timer = setInterval(sample, SAMPLE_INTERVAL_MS);
        timer.unref?.();
        return () => {
            clearInterval(timer);
            sample();
            this.record('event_loop_lag_max', maximum);
        };
    }
    flush() {
        return this.writes;
    }
    async readHistory() {
        if (!this.file)
            return [];
        await this.flush();
        const current = this.lines.slice();
        try {
            const previous = (await this.previousFiles()).slice(-(HISTORY_RUNS - 1));
            const history = [];
            for (const file of previous) {
                const text = await node_fs_1.default.promises.readFile(node_path_1.default.join(node_path_1.default.dirname(this.file), file), 'utf8').catch(() => '');
                history.push(...text.split('\n').filter((line) => line.startsWith('startup timing ')));
            }
            return history.concat(current);
        }
        catch {
            return current;
        }
    }
    async previousFiles() {
        const current = node_path_1.default.basename(this.file);
        const names = await node_fs_1.default.promises.readdir(node_path_1.default.dirname(this.file));
        return names.filter((name) => name !== current && FILE_PATTERN.test(name)).sort();
    }
    line(stage, duration) {
        const line = `startup timing platform=${process.platform} stage=${stage} duration_ms=${millis(duration)} elapsed_ms=${millis((0, exports.monotonicMs)())} session=${this.run}`;
        this.lines.push(line);
        return line;
    }
}
exports.StartupTiming = StartupTiming;
exports.startupTiming = new StartupTiming();
