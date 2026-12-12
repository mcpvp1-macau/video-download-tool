"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BUILD_KIND = void 0;
exports.isDevBuildFor = isDevBuildFor;
exports.isDevBuild = isDevBuild;
exports.BUILD_KIND = 'release';
const ASAR_ARCHIVE_SUFFIX = '.asar';
const PATH_SEPARATORS = /[\\/]/;
/** 模块所在目录是否位于 asar 归档内（即打包产物）。 */
function isInsideAsarArchive(moduleDir) {
    return moduleDir
        .split(PATH_SEPARATORS)
        .some((segment) => segment.toLowerCase().endsWith(ASAR_ARCHIVE_SUFFIX));
}
/**
 * dev 构建 = 常量是 'dev' 且没有从 asar 里加载。交叉校验 asar 是兜底：
 * 忘了跑 build:harden 就打出来的包仍按非 dev 处理，安全开关不会因此全部放开。
 */
function isDevBuildFor(kind, moduleDir) {
    return kind === 'dev' && !isInsideAsarArchive(moduleDir);
}
function isDevBuild() {
    return isDevBuildFor(exports.BUILD_KIND, __dirname);
}
