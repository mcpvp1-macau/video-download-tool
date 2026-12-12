"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.YT_DLP_ACCEPTED_SHA256 = exports.YT_DLP_SOURCE_URLS = exports.YT_DLP_REGISTRY = void 0;
// 升级 yt-dlp 时：wheel 的路径与 sha256 取自 https://pypi.org/pypi/yt-dlp/<版本>/json，
// 各镜像的路径与 files.pythonhosted.org 相同；源码 ZIP 的 sha256 取 codeload 的实际下载。
exports.YT_DLP_REGISTRY = {
    pluginId: 'yt-dlp',
    packageVersion: '2026.10.26',
    releaseTag: '2026.10.26',
    repositoryUrl: 'https://github.com/yt-dlp/yt-dlp',
    // PyPI 上同一版本的官方 wheel，本身就是 ZIP；「下载指定版本 ZIP」打开的也是它
    wheelUrl: 'https://mirrors.aliyun.com/pypi/packages/7f/3d/16ea7d5638cf585991f2c5705e8083688dde633d32d0871f2404e0f4d827/yt_dlp-2026.10.26-py3-none-any.whl',
    wheelSha256: 'a05c5b5d8562f7e8a62f5334348b406af4930d56d3a65f8021d14af0e22339ae',
    sourceArchiveUrl: 'https://codeload.github.com/yt-dlp/yt-dlp/zip/refs/tags/2026.10.26',
    sourceArchiveSha256: 'a31d3ca53f98fde7035e332f46be4b98d37dc73776d87cf17a51c9c9e89c85cd',
    maxArchiveBytes: 128 * 1024 * 1024,
};
/** 自动下载依次尝试：国内 PyPI 镜像 → PyPI 官方 → GitHub 源码 ZIP（原来的地址，留作最后的备用） */
exports.YT_DLP_SOURCE_URLS = [
    exports.YT_DLP_REGISTRY.wheelUrl,
    'https://mirrors.cloud.tencent.com/pypi/packages/7f/3d/16ea7d5638cf585991f2c5705e8083688dde633d32d0871f2404e0f4d827/yt_dlp-2026.10.26-py3-none-any.whl',
    'https://pypi.tuna.tsinghua.edu.cn/packages/7f/3d/16ea7d5638cf585991f2c5705e8083688dde633d32d0871f2404e0f4d827/yt_dlp-2026.10.26-py3-none-any.whl',
    'https://repo.huaweicloud.com/repository/pypi/packages/7f/3d/16ea7d5638cf585991f2c5705e8083688dde633d32d0871f2404e0f4d827/yt_dlp-2026.10.26-py3-none-any.whl',
    'https://files.pythonhosted.org/packages/7f/3d/16ea7d5638cf585991f2c5705e8083688dde633d32d0871f2404e0f4d827/yt_dlp-2026.10.26-py3-none-any.whl',
    exports.YT_DLP_REGISTRY.sourceArchiveUrl,
];
/** 认 wheel 和源码 ZIP 两种官方包：以前装好的源码 ZIP 继续有效，不用重新下载 */
exports.YT_DLP_ACCEPTED_SHA256 = [
    exports.YT_DLP_REGISTRY.wheelSha256,
    exports.YT_DLP_REGISTRY.sourceArchiveSha256,
];
