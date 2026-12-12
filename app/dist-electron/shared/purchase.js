"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PURCHASE_DISPLAY_PRICE_MAX_LENGTH = exports.PURCHASE_DEFAULT_RATE_LIMIT_SEC = exports.PURCHASE_OFFER_KEY_PATTERN = exports.PURCHASE_ID_PATTERN = exports.PURCHASE_CHANGED_CHANNEL = exports.EMPTY_PURCHASE_SNAPSHOT = void 0;
exports.EMPTY_PURCHASE_SNAPSHOT = {
    recordsUnreadable: false,
    purchases: [],
    currentPurchaseId: null,
};
exports.PURCHASE_CHANGED_CHANNEL = 'purchase:changed';
exports.PURCHASE_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{7,127}$/;
exports.PURCHASE_OFFER_KEY_PATTERN = /^[a-z0-9][a-z0-9-]{1,63}$/;
/** 429 没带 Retry-After 时按这么久处理（暂停查询、提示「N 分钟后再试」） */
exports.PURCHASE_DEFAULT_RATE_LIMIT_SEC = 60;
/** 展示用价格字符串的长度上限 */
exports.PURCHASE_DISPLAY_PRICE_MAX_LENGTH = 24;
