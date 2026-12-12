"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.electronFetch = void 0;
exports.createRequestFetch = createRequestFetch;
const electron_1 = require("electron");
const NULL_BODY_STATUSES = new Set([204, 205, 304]);
function abortError() {
    return new DOMException('The operation was aborted', 'AbortError');
}
function toHeaders(raw) {
    const headers = new Headers();
    for (const [name, value] of Object.entries(raw)) {
        for (const item of Array.isArray(value) ? value : [value])
            if (item !== undefined)
                headers.append(name, item);
    }
    return headers;
}
// 带背压：消费者没取走数据时暂停 IncomingMessage；取消 body 时中止请求释放连接。
// finished 之后（取消 / 出错 / 结束）再到的 data 事件一律忽略，否则 enqueue 会在事件回调里抛出未捕获异常。
function toBodyStream(res, request) {
    let controller;
    let finished = false;
    const fail = (error) => {
        if (finished)
            return;
        finished = true;
        controller.error(error);
    };
    const stream = new ReadableStream({
        start(c) {
            controller = c;
            res.on('data', (chunk) => {
                if (finished)
                    return;
                controller.enqueue(new Uint8Array(chunk));
                if ((controller.desiredSize ?? 0) <= 0)
                    res.pause();
            });
            res.on('end', () => {
                if (finished)
                    return;
                finished = true;
                controller.close();
            });
            res.on('error', fail);
            res.on('aborted', () => fail(new Error('update download connection aborted')));
        },
        pull() { res.resume(); },
        cancel() {
            finished = true;
            request.abort();
        },
    });
    return { stream, fail };
}
function createRequestFetch(requestFn) {
    return (url, init) => new Promise((resolve, reject) => {
        if (init.signal?.aborted)
            return reject(abortError());
        const request = requestFn({ url, method: 'GET', redirect: 'manual' });
        let failBody;
        const fail = (error) => (failBody ? failBody(error) : reject(error));
        const onAbort = () => { request.abort(); fail(abortError()); };
        init.signal?.addEventListener('abort', onAbort, { once: true });
        const settle = () => init.signal?.removeEventListener('abort', onAbort);
        request.on('redirect', (status, _method, redirectUrl) => {
            settle();
            request.abort();
            resolve(new Response(null, { status, headers: { location: redirectUrl } }));
        });
        request.on('response', (res) => {
            try {
                const body = NULL_BODY_STATUSES.has(res.statusCode) ? undefined : toBodyStream(res, request);
                failBody = body?.fail;
                res.on('end', settle);
                resolve(new Response(body?.stream ?? null, { status: res.statusCode, headers: toHeaders(res.headers) }));
            }
            catch (error) {
                settle();
                reject(error);
            }
        });
        request.on('error', (error) => { settle(); fail(error); });
        request.end();
    });
}
exports.electronFetch = createRequestFetch((options) => electron_1.net.request(options));
