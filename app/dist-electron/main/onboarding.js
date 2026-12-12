"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOnboardingState = getOnboardingState;
exports.setOnboardingCompleted = setOnboardingCompleted;
const electron_1 = require("electron");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
function onboardingFile() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), 'onboarding.json');
}
/**
 * Read the onboarding state. Any failure (missing file, invalid JSON,
 * unexpected shape) degrades to `{ completed: false }` so that a corrupt
 * file never blocks the app from prompting the user through first-run.
 */
async function getOnboardingState() {
    try {
        const raw = await promises_1.default.readFile(onboardingFile(), 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed !== null &&
            typeof parsed === 'object' &&
            typeof parsed.completed === 'boolean') {
            return { completed: parsed.completed };
        }
        return { completed: false };
    }
    catch {
        return { completed: false };
    }
}
/**
 * Write the onboarding state. Creates the parent directory if needed so
 * that a fresh userData folder (e.g. on a clean install) still works.
 * Errors propagate — the renderer is responsible for surfacing them.
 */
async function setOnboardingCompleted(completed) {
    const filePath = onboardingFile();
    await promises_1.default.mkdir(node_path_1.default.dirname(filePath), { recursive: true });
    await promises_1.default.writeFile(filePath, JSON.stringify({ completed }), 'utf-8');
    return { ok: true };
}
