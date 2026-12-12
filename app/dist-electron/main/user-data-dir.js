"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultUserDataPath = defaultUserDataPath;
exports.dataControlDirectory = dataControlDirectory;
exports.createDataBootstrapContext = createDataBootstrapContext;
exports.initializeDataDirectory = initializeDataDirectory;
exports.applyUserDataDirOverride = applyUserDataDirOverride;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const data_location_1 = require("./data-location");
const user_data_migration_1 = require("./user-data-migration");
const TARGET_USER_DATA_DIR_NAME = 'Video Download Tool';
const KNOWN_LEGACY_USER_DATA_BASENAMES = [
    'DYDownloader',
    'douyin-downloader-desktop',
];
function defaultUserDataPath(current) {
    return KNOWN_LEGACY_USER_DATA_BASENAMES.includes(node_path_1.default.basename(current))
        ? node_path_1.default.join(node_path_1.default.dirname(current), TARGET_USER_DATA_DIR_NAME)
        : current;
}
function dataControlDirectory(appData, override) {
    return override ? node_path_1.default.resolve(override) + '-bootstrap' : node_path_1.default.join(appData, 'Video Download Tool-bootstrap');
}
// This location never follows the selected profile. Explicit test/dev profiles
// use an isolated sibling control directory instead of the real user's record.
function createDataBootstrapContext(app, env = process.env) {
    const override = env.ELECTRON_USER_DATA_DIR_OVERRIDE;
    const defaultDir = override ? node_path_1.default.resolve(override) : defaultUserDataPath(app.getPath('userData'));
    const controlDir = dataControlDirectory(app.getPath('appData'), override);
    node_fs_1.default.mkdirSync(controlDir, { recursive: true, mode: 0o700 });
    return {
        controlDir: (0, data_location_1.canonicalDirectory)(controlDir),
        defaultDir,
        environmentOverride: !!(override || env.DOUYIN_DATA_DIR),
        ...(override ? { userDataOverride: defaultDir } : {}),
    };
}
// Call only after acquiring the fixed lock and before importing application
// modules: Electron sessions and path-bound stores must see the final path.
function initializeDataDirectory(app, context) {
    const hasRecord = node_fs_1.default.existsSync(node_path_1.default.join(context.controlDir, 'data-location.json'));
    if (context.userDataOverride || !hasRecord) {
        if (!context.environmentOverride)
            (0, user_data_migration_1.migrateLegacyUserData)({ newUserDataPath: context.defaultDir });
        node_fs_1.default.mkdirSync(context.defaultDir, { recursive: true, mode: 0o700 });
    }
    const resolved = context.userDataOverride
        ? { activeDir: context.userDataOverride }
        : (0, data_location_1.recoverMigration)(context.controlDir, context.defaultDir);
    // Never silently create an empty profile or revive a stale backup when a
    // configured external drive is missing. Startup must fail with an explanation.
    const activeDir = (0, data_location_1.canonicalDirectory)(resolved.activeDir);
    node_fs_1.default.accessSync(activeDir, node_fs_1.default.constants.R_OK | node_fs_1.default.constants.W_OK);
    context.warning = resolved.warning;
    app.setPath('userData', activeDir);
    app.setPath('sessionData', activeDir);
}
function applyUserDataDirOverride(app, env = process.env) {
    const dir = env.ELECTRON_USER_DATA_DIR_OVERRIDE;
    if (dir) {
        app.setPath('userData', dir);
        return;
    }
    const current = app.getPath('userData');
    const currentBaseName = node_path_1.default.basename(current);
    if (!KNOWN_LEGACY_USER_DATA_BASENAMES.includes(currentBaseName)) {
        return;
    }
    app.setPath('userData', node_path_1.default.join(node_path_1.default.dirname(current), TARGET_USER_DATA_DIR_NAME));
}
