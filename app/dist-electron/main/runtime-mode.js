"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shouldUseViteDevServer = shouldUseViteDevServer;
exports.shouldEnableProductionServices = shouldEnableProductionServices;
/** Dev builds launched with NODE_ENV=production are used by Playwright against built assets. */
function shouldUseViteDevServer({ devBuild, nodeEnv, }) {
    return devBuild && nodeEnv !== 'production';
}
/** Networked update services must never run from a dev build (dev-run / E2E). */
function shouldEnableProductionServices({ devBuild, }) {
    return !devBuild;
}
