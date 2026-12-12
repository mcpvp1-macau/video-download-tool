"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerConsentIpc = registerConsentIpc;
const electron_1 = require("electron");
const data_operation_gate_1 = require("../data-operation-gate");
const recorder_1 = require("./recorder");
const ALLOWED_FEATURES = new Set([
    'watermark_removal',
    'batch_download',
    'plugin_acquisition',
    'platform_panel',
]);
function registerConsentIpc() {
    (0, data_operation_gate_1.handleDataIpc)('consent:getSnapshot', () => (0, recorder_1.getSnapshot)());
    (0, data_operation_gate_1.handleDataIpc)('consent:recordInitial', async (_e, action) => {
        if (action !== 'accepted' && action !== 'rejected') {
            return { ok: false, consentId: '', uploaded: false, error: 'invalid_action' };
        }
        try {
            return await (0, recorder_1.recordInitial)({ action });
        }
        finally {
            // 拒绝协议是明确退出，即使本地记录写入失败也要停止后台服务。
            if (action === 'rejected')
                electron_1.app.quit();
        }
    });
    (0, data_operation_gate_1.handleDataIpc)('consent:recordFeatureGate', async (_e, raw) => {
        if (!raw || typeof raw !== 'object') {
            return { ok: false, consentId: '', uploaded: false, error: 'invalid_request' };
        }
        const req = raw;
        if (typeof req.feature !== 'string' || !ALLOWED_FEATURES.has(req.feature)) {
            return { ok: false, consentId: '', uploaded: false, error: 'invalid_feature' };
        }
        if (req.action !== 'accepted' && req.action !== 'rejected') {
            return { ok: false, consentId: '', uploaded: false, error: 'invalid_action' };
        }
        const target = typeof req.target === 'string' && req.target.length > 0 && req.target.length <= 4096
            ? req.target
            : undefined;
        return (0, recorder_1.recordFeatureGate)({
            feature: req.feature,
            target,
            action: req.action,
        });
    });
}
