"use strict";
// Feature: desktop-workflow-polish
// stderr redactor — applies a frozen regex list to strip credentials from
// sidecar stderr before the Renderer can see them.
//
// Scope (Q6 design decision): only covers credential-shaped strings —
// Bearer tokens, cookie headers, Douyin anti-bot signatures, the sidecar's
// own env token. Business identifiers such as `sec_uid` and `aweme_id` are
// intentionally NOT masked so debuggers still have useful context.
//
// Adding a new pattern to `SENSITIVE_PATTERNS` requires a PR review — see
// design.md §方向3 / Q6 for the maintenance boundary.
//
// Validates: Requirements 3.14, 7.10.
Object.defineProperty(exports, "__esModule", { value: true });
exports.SENSITIVE_PATTERNS = void 0;
exports.redactStderrLine = redactStderrLine;
/**
 * Ordered list of (regex, replacement) pairs that run over every line.
 * Kept as a mutable export so tests can inspect it directly; production
 * code treats it as read-only.
 */
exports.SENSITIVE_PATTERNS = [
    // Python/JS object rendering: `'Authorization': 'Bearer <token>'`
    {
        re: /\bauthorization['"]?\s*[:=]\s*['"]?\s*bearer\s+[\w\-.=+/]+/gi,
        replace: 'authorization: bearer ***',
    },
    // `authorization: bearer <token>` — case-insensitive, any token char set
    { re: /authorization:\s*bearer\s+[\w\-.=+/]+/gi, replace: 'authorization: bearer ***' },
    // Python/JS object rendering: `'Cookie': '<cookie pairs>'`
    {
        re: /\bcookies?['"]?\s*[:=]\s*(['"])[^'"\r\n]*\1/gi,
        replace: 'cookie: ***',
    },
    // `cookie: <anything to EOL>`
    {
        re: /\bcookie:(?!\s*\*{3}(?:['"},\s]|$))\s*[^\r\n]+/gi,
        replace: 'cookie: ***',
    },
    // Douyin anti-bot signatures in URL query strings
    { re: /\bmsToken\s*[:=]\s*[^&\s"']+/g, replace: 'msToken=***' },
    { re: /\b_signature\s*[:=]\s*[^&\s"']+/g, replace: '_signature=***' },
    { re: /\bX-Bogus\s*[:=]\s*[^&\s"']+/g, replace: 'X-Bogus=***' },
    { re: /\ba_bogus\s*[:=]\s*[^&\s"']+/g, replace: 'a_bogus=***' },
    // Generic credential-shaped query/object fields that may appear in
    // third-party exception messages. Keep identifiers such as sec_uid intact.
    {
        re: /\b(access_token|refresh_token|token|sessionid(?:_ss)?|sid_tt|ttwid|passport_csrf_token|signature|verify_ticket|cookie|authorization)(['"]?\s*[:=]\s*['"]?)[^&,\s'"}]+/gi,
        replace: '$1$2***',
    },
    // Sidecar's own env token — `\w+` because that matches the 64-hex string
    // we generate in `sidecar.ts::generateBearer`.
    { re: /\bDOUYIN_SIDECAR_TOKEN=\w+/g, replace: 'DOUYIN_SIDECAR_TOKEN=***' },
    // Signed license envelope injected by Electron Main (`payload.signature`).
    {
        re: /\bDOUYIN_SIDECAR_LICENSE_TOKEN=[^\s"']+/g,
        replace: 'DOUYIN_SIDECAR_LICENSE_TOKEN=***',
    },
];
/**
 * Apply every `SENSITIVE_PATTERNS` entry to `line` in order and return the
 * redacted result. Input lines that contain no sensitive tokens pass
 * through unchanged (important so operational messages stay readable).
 */
function redactStderrLine(line) {
    let out = line;
    for (const { re, replace } of exports.SENSITIVE_PATTERNS) {
        out = out.replace(re, replace);
    }
    return out;
}
