"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prepareTelegramBootstrap = prepareTelegramBootstrap;
const node_crypto_1 = require("node:crypto");
const key_storage_1 = require("./key-storage");
const REQUEST = 'DOUZY_TELEGRAM_KEY_REQUEST ';
function prepareTelegramBootstrap() {
    const token = (0, node_crypto_1.randomBytes)(32).toString('hex');
    let requested = false;
    return {
        token,
        accept(line) {
            if (requested || line !== REQUEST + token)
                return false;
            requested = true;
            return true;
        },
        send(input) {
            // 管道只属于已校验的子进程。拒绝解锁时以 EOF 通知 Telegram。
            let key;
            try {
                key = (0, key_storage_1.getOrCreateDatabaseKey)();
            }
            catch {
                input.end();
                return;
            }
            const clear = () => { key.fill(0); };
            input.once('close', clear);
            try {
                input.end(key, clear);
            }
            catch (error) {
                clear();
                throw error;
            }
        },
    };
}
