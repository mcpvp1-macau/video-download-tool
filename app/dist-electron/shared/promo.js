"use strict";
// 首页推广位：主进程拉取营销站的签名清单、验签验图后，只把展示所需字段交给渲染层。
// 跳转地址留在主进程，渲染层按 id 请求打开（同购买入口：渲染层不拼、不传 URL）。
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROMO_ID_PATTERN = exports.EMPTY_PROMO_SNAPSHOT = void 0;
exports.EMPTY_PROMO_SNAPSHOT = { slides: [] };
exports.PROMO_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
