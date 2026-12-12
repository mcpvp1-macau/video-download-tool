"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shutdownSidecarProcess = shutdownSidecarProcess;
exports.forceStopSidecarProcessOnExit = forceStopSidecarProcessOnExit;
const node_child_process_1 = require("node:child_process");
const SHUTDOWN_REQUEST_TIMEOUT_MS = 750;
// Uvicorn and JobManager may spend up to 10 seconds cancelling and persisting
// active jobs; keep a small margin before escalating to an OS-level kill.
const GRACEFUL_EXIT_TIMEOUT_MS = 12_000;
const FORCE_EXIT_TIMEOUT_MS = 1_000;
const PROCESS_EXIT_TIMEOUT_MS = 1_500;
function hasExited(child) {
    return child.exitCode !== null || child.signalCode !== null;
}
function waitForExit(child, timeoutMs) {
    if (hasExited(child))
        return Promise.resolve(true);
    return new Promise((resolve) => {
        let timer;
        let settled = false;
        const finish = (exited) => {
            if (settled)
                return;
            settled = true;
            if (timer)
                clearTimeout(timer);
            child.off('exit', onExit);
            child.off('close', onExit);
            child.off('error', onError);
            resolve(exited);
        };
        const onExit = () => finish(true);
        const onError = () => finish(false);
        child.once('exit', onExit);
        child.once('close', onExit);
        child.once('error', onError);
        timer = setTimeout(() => finish(hasExited(child)), timeoutMs);
    });
}
async function requestGracefulShutdown(port, bearer) {
    if (!port || !bearer)
        return 'failed';
    try {
        const response = await fetch(`http://127.0.0.1:${port}/internal/shutdown`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${bearer}` },
            signal: AbortSignal.timeout(SHUTDOWN_REQUEST_TIMEOUT_MS),
        });
        return response.ok ? 'accepted' : 'failed';
    }
    catch (error) {
        return error?.name === 'TimeoutError' ? 'timeout' : 'failed';
    }
}
function sendSignal(child, signal) {
    try {
        child.kill(signal);
    }
    catch {
        // The process may have exited between the state check and kill().
    }
}
async function forceStopWindows(child, pid) {
    if (hasExited(child))
        return;
    if (!Number.isInteger(pid) || Number(pid) <= 0) {
        throw new Error('taskkill cannot stop sidecar tree without a valid PID');
    }
    let killer;
    try {
        killer = (0, node_child_process_1.spawn)('taskkill.exe', ['/PID', String(pid), '/T', '/F'], {
            stdio: 'ignore',
            windowsHide: true,
        });
    }
    catch (error) {
        throw new Error(`taskkill failed to start: ${String(error)}`);
    }
    const killerExited = await waitForExit(killer, FORCE_EXIT_TIMEOUT_MS);
    if (!killerExited) {
        if (hasExited(child))
            return;
        throw new Error('taskkill timed out while stopping sidecar process tree');
    }
    if (killer.exitCode !== 0) {
        if (hasExited(child))
            return;
        throw new Error(`taskkill failed with code ${String(killer.exitCode)}`);
    }
    if (await waitForExit(child, FORCE_EXIT_TIMEOUT_MS))
        return;
    sendSignal(child, 'SIGKILL');
    if (!(await waitForExit(child, FORCE_EXIT_TIMEOUT_MS))) {
        throw new Error('sidecar did not exit after Windows forced shutdown');
    }
}
async function forceStopPosix(child) {
    sendSignal(child, 'SIGTERM');
    if (await waitForExit(child, GRACEFUL_EXIT_TIMEOUT_MS))
        return;
    sendSignal(child, 'SIGKILL');
    if (!(await waitForExit(child, FORCE_EXIT_TIMEOUT_MS))) {
        throw new Error('sidecar did not exit after POSIX forced shutdown');
    }
}
async function shutdownSidecarProcess(target, platform = process.platform) {
    const { child, port, bearer } = target;
    if (hasExited(child))
        return;
    const swallowChildError = () => undefined;
    child.on('error', swallowChildError);
    try {
        const outcome = await requestGracefulShutdown(port, bearer);
        if (hasExited(child))
            return;
        // On POSIX a timed-out request needs no extra grace: forceStopPosix opens
        // with SIGTERM, which uvicorn handles as another graceful shutdown window.
        // Windows has no such signal, so taskkill /F right after a timeout would
        // interrupt the very job persistence the request was meant to protect.
        const graceful = outcome === 'accepted' || (outcome === 'timeout' && platform === 'win32');
        if (graceful && (await waitForExit(child, GRACEFUL_EXIT_TIMEOUT_MS)))
            return;
        if (platform === 'win32') {
            await forceStopWindows(child, target.pid ?? child.pid);
        }
        else {
            await forceStopPosix(child);
        }
    }
    finally {
        child.off('error', swallowChildError);
    }
}
/** Best-effort synchronous cleanup for Node's process `exit` event. */
function forceStopSidecarProcessOnExit(target, platform = process.platform) {
    const { child } = target;
    if (hasExited(child))
        return;
    const pid = target.pid ?? child.pid;
    if (platform === 'win32' && Number.isInteger(pid) && Number(pid) > 0) {
        try {
            const result = (0, node_child_process_1.spawnSync)('taskkill.exe', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true, timeout: PROCESS_EXIT_TIMEOUT_MS });
            if (!result.error && result.status === 0)
                return;
        }
        catch {
            // Fall back to ChildProcess.kill below.
        }
    }
    sendSignal(child, 'SIGKILL');
}
