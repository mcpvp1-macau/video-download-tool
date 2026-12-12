# Video Download Tool（视频下载工具）

一个本地视频下载与任务管理桌面工具的二次开发源码快照。本版本使用更直观的工具化名称、代码绘制的文件表格图标，并对界面和本地服务入口进行了调整。

## 项目来源

本仓库是在 **Douzy 0.15.11 macOS ARM64 桌面版**基础上进行的二次开发：

- 桌面端上游：[0X-42/douzy](https://github.com/0X-42/douzy)
- 抖音下载器上游：[jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader)

本仓库不是上游项目的官方发布版本，与上游作者不存在隶属或官方背书关系。上游作者不对本二次开发版本中的修改、发布或使用行为负责。

## 主要调整

- 使用中性的“视频下载工具 / Video Download Tool”名称。
- 使用代码绘制的文件与表格图标，不沿用原品牌插画。
- 调整桌面界面、本地服务入口和功能策略。
- 移除本版本界面中的购买、续费、激活和推广入口。
- 保留本地回环接口的 Bearer 身份验证，不包含任何用户令牌或登录凭据。

## 下载与安装

如果只想使用应用，不需要下载源码，请前往 **[v0.15.11 Release](https://github.com/mcpvp1-macau/video-download-tool/releases/tag/v0.15.11)** 下载 `Video-Download-Tool-0.15.11-arm64.dmg`。

运行要求：

- macOS ARM64（Apple 芯片）；当前未提供 Intel、Windows 或 Linux 安装包。
- 应用已内置 Python 3.12 运行环境，无需另外安装 Python。
- 抖音、TikTok 和 YouTube 的下载能力还需要在应用内准备第三方插件，平台规则与网络环境可能影响可用性。

安装步骤：

1. 打开 DMG，将“视频下载工具”拖入“应用程序”。
2. 从“应用程序”启动。首次启动需要阅读并确认使用协议。
3. 当前安装包使用 ad-hoc 签名，未经过 Apple 公证；如系统提示无法验证开发者，请确认发布页提供的 SHA-256 后，在 Finder 中右键应用并选择“打开”。

## 仓库内容

```text
app/
  dist/                         桌面渲染层构建产物
  dist-electron/                Electron 主进程与预加载脚本
  resources/open-source/        本地 Python 服务入口补丁
  resources/icon-source.png     应用内图标源图
  package.json                  Node.js 依赖清单
resources/                      可编辑的图标源图
scripts/make_icon.py            使用 Pillow 绘制图标的脚本
scripts/embedded-python.c       内置 Python 启动器源码
scripts/build_embedded_python.py  针对应用内运行库编译启动器
```

这是供代码审查和继续开发使用的**源码快照**，不是可直接安装的完整发行包。仓库不包含上游安装包、Electron 二进制、`app.asar`、原生 sidecar 运行库、服务模块目录 `pyz`、第三方下载插件或用户数据。

继续开发时，需要在遵守上游权利和适用许可证的前提下，自行准备匹配的上游资源及运行环境。Node.js 依赖见 `app/package.json`。安装包默认使用内置 Python；开发调试时可通过 `DOUYIN_PY` 指定其他兼容解释器。

图标重新生成：

```bash
python -m pip install Pillow
python scripts/make_icon.py
```

重新编译内置 Python 启动器（仅开发需要，运行安装包不需要）：

```bash
python scripts/build_embedded_python.py '/path/Video Download Tool.app'
```

## 数据与隐私

请勿提交或公开以下文件：

- Cookie、登录会话、Bearer Token、API Key 和其他凭据；
- `config.yml`、实际用户配置、下载数据库及任务记录；
- 测试目录、日志、缓存、下载内容和安装备份；
- 任何包含个人隐私或受版权保护内容的文件。

## 使用边界与免责声明

本项目仅供学习、研究和依法进行个人数据管理。使用者必须遵守适用法律、平台规则、内容保护要求和第三方权利，不得将其用于侵犯著作权、隐私权、商业秘密或其他合法权益的活动。

本二次开发版本按“现状”提供，不构成法律意见，也不保证持续可用或适用于任何特定目的。**维护者与贡献者不承担因使用、修改或分发本软件而产生的法律风险、法律责任或损失；使用者应自行评估并承担相应责任。**

平台名称和商标归各自权利人所有。下载、保存、传播或使用任何内容前，使用者应自行确认已获得必要权利或授权。

## 许可证说明

本仓库没有为上游桌面端代码附加新的开源许可证，也不因公开源码而授予上游代码、品牌或商标的额外权利。不同组成部分的来源和许可证边界见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
