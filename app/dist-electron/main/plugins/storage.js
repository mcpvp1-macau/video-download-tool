"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pluginRoot = pluginRoot;
exports.legalMajorIdentity = legalMajorIdentity;
exports.buildManifest = buildManifest;
exports.hasValidInstalledPlugin = hasValidInstalledPlugin;
exports.readPluginSnapshot = readPluginSnapshot;
exports.writePluginManifest = writePluginManifest;
exports.writeInstalledPlugin = writeInstalledPlugin;
exports.commitPluginAccess = commitPluginAccess;
exports.setPanelOpen = setPanelOpen;
exports.disablePlugin = disablePlugin;
exports.enablePlugin = enablePlugin;
exports.removePluginArtifacts = removePluginArtifacts;
const electron_1 = require("electron");
const node_crypto_1 = require("node:crypto");
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const types_1 = require("./types");
const registry_1 = require("./registry");
const archive_verification_1 = require("./archive-verification");
const access_state_1 = require("./access-state");
const durable_json_1 = require("./durable-json");
const MANIFEST_FILE = 'manifest.json';
const ARTIFACT_RELATIVE_PATH = 'yt-dlp-source.zip';
const LEGACY_MATERIAL_PATHS = {
    licenseRelativePath: 'LICENSE',
    readmeRelativePath: 'README.md',
    releaseMetadataRelativePath: 'release.json',
};
function pluginRoot() {
    return node_path_1.default.join(electron_1.app.getPath('userData'), 'plugins', 'yt-dlp');
}
function major(version) {
    const value = version.split('.')[0];
    return /^\d+$/.test(value) ? value : '0';
}
function legalMajorIdentity(versions) {
    return `eula:${major(versions.eula)}|privacy:${major(versions.privacy)}|disclaimer:${major(versions.disclaimer)}`;
}
function manifestIdentity(input) {
    return (0, node_crypto_1.createHash)('sha256')
        .update([
        'yt-dlp',
        'https://github.com/yt-dlp/yt-dlp',
        input.releaseTag,
        input.artifactSha256,
    ].join('|'))
        .digest('hex');
}
function buildManifest(input) {
    return {
        schemaVersion: 1,
        installationId: (0, node_crypto_1.randomUUID)(),
        pluginId: 'yt-dlp',
        repositoryUrl: 'https://github.com/yt-dlp/yt-dlp',
        releaseTag: input.releaseTag,
        artifactKind: 'source_archive',
        artifactRelativePath: ARTIFACT_RELATIVE_PATH,
        artifactSha256: input.artifactSha256,
        manifestIdentity: manifestIdentity(input),
        acquisition: input.acquisition,
        acquiredAt: new Date().toISOString(),
    };
}
async function readJson(file) {
    try {
        return JSON.parse((await (0, archive_verification_1.readPluginFile)(file)).toString('utf8'));
    }
    catch {
        return null;
    }
}
function isManifest(value) {
    if (!value || typeof value !== 'object')
        return false;
    const v = value;
    const acquisitionValid = v.acquisition === 'download' || v.acquisition === 'manual_import';
    const shapeValid = v.schemaVersion === 1 &&
        typeof v.installationId === 'string' &&
        v.installationId.length > 0 &&
        v.pluginId === 'yt-dlp' &&
        v.repositoryUrl === 'https://github.com/yt-dlp/yt-dlp' &&
        v.artifactKind === 'source_archive' &&
        typeof v.releaseTag === 'string' &&
        typeof v.acquiredAt === 'string' &&
        /^[a-f0-9]{64}$/.test(v.artifactSha256 ?? '') &&
        /^[a-f0-9]{64}$/.test(v.manifestIdentity ?? '') &&
        v.artifactRelativePath === ARTIFACT_RELATIVE_PATH &&
        acquisitionValid &&
        Object.entries(LEGACY_MATERIAL_PATHS).every(([key, expected]) => {
            const actual = v[key];
            return actual === undefined || actual === expected;
        });
    if (!shapeValid)
        return false;
    return v.manifestIdentity === manifestIdentity({
        releaseTag: v.releaseTag,
        artifactSha256: v.artifactSha256,
        acquisition: v.acquisition,
    });
}
async function validateManifest(manifest) {
    if (manifest.releaseTag !== registry_1.YT_DLP_REGISTRY.releaseTag ||
        !registry_1.YT_DLP_ACCEPTED_SHA256.includes(manifest.artifactSha256))
        return false;
    try {
        const digest = await (0, archive_verification_1.verifyArchiveFile)(node_path_1.default.join(pluginRoot(), manifest.artifactRelativePath));
        return digest === manifest.artifactSha256;
    }
    catch {
        return false;
    }
}
async function hasValidInstalledPlugin() {
    const rawManifest = await readJson(node_path_1.default.join(pluginRoot(), MANIFEST_FILE));
    if (!isManifest(rawManifest) || !(await validateManifest(rawManifest)))
        return false;
    const access = await (0, access_state_1.readAccess)();
    return access.installationId === rawManifest.installationId;
}
function reconciledPanels(access, legalIdentity) {
    return Object.fromEntries(types_1.PLATFORMS.map((platform) => {
        const panel = access.panels[platform];
        const accepted = panel.acceptedLegalMajorIdentity === legalIdentity;
        if (panel.status === 'closed')
            return [platform, accepted ? panel : { status: 'closed' }];
        return [platform, accepted ? { ...panel, status: 'open' } : { status: 'reconfirm_required' }];
    }));
}
async function readPluginSnapshot(legalIdentity) {
    const root = pluginRoot();
    const rawManifest = await readJson(node_path_1.default.join(root, MANIFEST_FILE));
    const manifest = isManifest(rawManifest) ? rawManifest : null;
    if (!manifest) {
        return { loadState: 'ready', pluginStatus: 'missing', manifest: null, panels: (0, access_state_1.closedPanels)() };
    }
    const access = await (0, access_state_1.readAccess)();
    const valid = access.installationId === manifest.installationId &&
        await validateManifest(manifest);
    const pluginStatus = !valid ? 'invalid' : access.enabled ? 'ready' : 'disabled';
    const panels = pluginStatus === 'ready' ? reconciledPanels(access, legalIdentity) : (0, access_state_1.closedPanels)();
    return { loadState: 'ready', pluginStatus, manifest, panels };
}
async function writePluginManifest(directory, manifest) {
    if (!isManifest(manifest))
        throw new Error('plugin materials failed validation');
    await (0, durable_json_1.writeJsonAtomic)(node_path_1.default.join(directory, MANIFEST_FILE), manifest);
}
async function writeInstalledPlugin(manifest, legalIdentity, preservedPanels) {
    if (!isManifest(manifest) || !(await validateManifest(manifest))) {
        throw new Error('plugin materials failed validation');
    }
    await writePluginManifest(pluginRoot(), manifest);
    await commitPluginAccess(manifest, legalIdentity, preservedPanels);
}
async function commitPluginAccess(manifest, legalIdentity, preservedPanels) {
    await (0, access_state_1.writeAccess)({
        schemaVersion: 1,
        enabled: true,
        enabledAt: new Date().toISOString(),
        installationId: manifest.installationId,
        acceptedLegalMajorIdentity: legalIdentity,
        pluginManifestIdentity: manifest.manifestIdentity,
        panels: preservedPanels ?? (0, access_state_1.closedPanels)(),
    }, async () => {
        const check = await (0, archive_verification_1.checkInstalledFiles)(pluginRoot(), MANIFEST_FILE, ARTIFACT_RELATIVE_PATH);
        const stored = await readJson(node_path_1.default.join(pluginRoot(), MANIFEST_FILE));
        if (!isManifest(stored) || stored.installationId !== manifest.installationId ||
            stored.manifestIdentity !== manifest.manifestIdentity || !(await validateManifest(stored))) {
            throw new Error('plugin materials failed validation');
        }
        await check();
    });
}
async function setPanelOpen(platform, open, legalIdentity) {
    if (!types_1.PLATFORMS.includes(platform))
        throw new Error('invalid platform');
    const access = await (0, access_state_1.readAccess)();
    const panel = access.panels[platform];
    if (open) {
        const snapshot = await readPluginSnapshot(legalIdentity);
        if (snapshot.pluginStatus !== 'ready' || !snapshot.manifest) {
            throw new Error('plugin materials are not ready');
        }
        access.panels[platform] = panel.acceptedLegalMajorIdentity === legalIdentity
            ? { ...panel, status: 'open' }
            : {
                status: 'open',
                openedAt: new Date().toISOString(),
                acceptedLegalMajorIdentity: legalIdentity,
                pluginManifestIdentity: snapshot.manifest.manifestIdentity,
            };
    }
    else {
        access.panels[platform] = { ...panel, status: 'closed' };
    }
    await (0, access_state_1.writeAccess)(access);
}
async function disablePlugin() {
    const access = await (0, access_state_1.readAccess)();
    await (0, access_state_1.writeAccess)({ ...access, enabled: false, panels: (0, access_state_1.closedPanels)(access.panels) });
}
async function enablePlugin(legalIdentity) {
    const snapshot = await readPluginSnapshot(legalIdentity);
    if (snapshot.pluginStatus !== 'ready' && snapshot.pluginStatus !== 'disabled') {
        throw new Error('plugin materials failed validation');
    }
    const access = await (0, access_state_1.readAccess)();
    await (0, access_state_1.writeAccess)({ ...access, enabled: true, acceptedLegalMajorIdentity: legalIdentity, panels: (0, access_state_1.closedPanels)(access.panels) });
}
async function removePluginArtifacts() {
    await disablePlugin();
    await promises_1.default.rm(pluginRoot(), { recursive: true, force: true });
}
