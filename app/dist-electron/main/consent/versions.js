"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CURRENT_VERSIONS = void 0;
/**
 * Current document versions, mirrored from `legal/version.json` at the
 * repository root. Any version mismatch triggers full-document re-consent;
 * MAJOR changes additionally invalidate existing platform-panel acceptance.
 */
exports.CURRENT_VERSIONS = {
    eula: '4.10.0',
    privacy: '4.10.0',
    disclaimer: '4.10.0',
    effectiveAt: '2026-11-22',
};
