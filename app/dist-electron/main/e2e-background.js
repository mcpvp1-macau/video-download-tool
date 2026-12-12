"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.backgroundE2E = backgroundE2E;
exports.configureE2EActivation = configureE2EActivation;
exports.backgroundWindowOptions = backgroundWindowOptions;
const build_info_1 = require("./build-info");
function backgroundE2E() {
    return process.env.DOUZY_E2E_BACKGROUND === '1' && (0, build_info_1.isDevBuild)();
}
function configureE2EActivation(app) {
    if (process.platform === 'darwin' && backgroundE2E())
        app.setActivationPolicy('prohibited');
}
function backgroundWindowOptions() {
    return backgroundE2E() ? { show: false, focusable: false } : {};
}
