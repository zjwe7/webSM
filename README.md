# webSM

**一个跑在 WebView 里的可运行 AI Agent：思考 → 行动 → 观察，全流程摊开给你看。**

> 由 **水门部门（Watergate Department）** 发布与维护 · 开源 · 单页 · 零依赖

---

## 这是什么

webSM 是一个纯前端的 AI Agent 雏形：一个 `index.html` + 一个 `styles.css` + 一个 `app.js`，没有框架、没有构建工具、没有后端。
它既能被浏览器直接打开，也能用 WebToApp 之类的工具直接打包成 Android APK，运行在系统 WebView 里。

它做两件事：

1. **演示 Agent 循环**：每一步的「思考 / 行动 / 观察」都落在对话里的折叠面板里，不黑盒；
2. **真的能干活**：内置十来个工具（计算器、时间、待办、字数、知识库、工作区文件、APK 工程生成、GitHub 配置、通知……），并且支持把 MCP 服务器的工具并进工具表。

引擎两套：

- **离线演示引擎**：纯本地规则，不联网、零成本，用来演示 Agent 流程；
- **在线模型引擎**：OpenAI 兼容 `/chat/completions`，支持 function calling（工具调用）。

---

## 功能一览

| 模块 | 说明 |
|---|---|
| **对话** | 多会话、历史面板、Markdown 渲染（标题 / 列表 / 引用 / 表格 / 代码块 + 复制）、DeepSeek 风格输出、交付文件卡片直接点开预览 |
| **深度思考** | 六档：关闭 / 低 ×1.5 / 中 ×2 / 高 ×3 / 最高 ×5 / Plus ×8，按档位拼推理提示并带 `reasoning_effort`；模型不认该参数会自动去掉后重试；返回的 `reasoning_content` 显示为「思考」步骤 |
| **内置服务商** | 14 家，点一下自动填地址和默认模型，用户只填自己的 API Key（见下表） |
| **附件** | 输入框 `+` 号选文件：文本内联进消息、图片压成 JPEG 走 `image_url`、其它只带文件名；模型不支持图片会自动降级纯文本重试 |
| **工具调用** | 见「内置工具」一节；在线模型通过 function calling 调，离线引擎通过规则识别 |
| **MCP** | 支持多台 MCP 服务器（列表页 + 右上角「多选 / 刷新 / 加号」），传输支持 Streamable HTTP 与旧版 HTTP+SSE（自动回落），`initialize → tools/list → tools/call`，自定义请求头，工具以 `mcp__<服务器>__<工具>` 并入工具表 |
| **工作区** | 文件树、文件预览、复制、删除；Agent 写出的文件会在回复末尾以卡片交付 |
| **环境配置** | 10 个官方包：Python / PHP / Node.js / Go / Gradle / JDK 17 / Android 命令行工具 / SDK 平台 API 34 / build-tools 34.0.0 / 终端（Termux）；下载 → 解压 → 重新压缩存回、总体积统计、**一键下载全部**、**后台下载队列**（离开页面继续下）+ 悬浮条 + 屏幕唤醒锁 |
| **Token 统计** | 记录每次调用的 `usage`，总计 / 输入输出 / 深度思考 token / 调用次数，最近 14 天**累计曲线**和**每日趋势**（纯内联 SVG，不引图表库），各模型用量条 |
| **GitHub 仓库** | 填仓库 + Token（可留空 owner 自动用登录名）；「保存并测试」会取登录名 → 查仓库 → 不存在自动建一个；也可以「交给 AI 配置」，由 `github_setup` 工具自主完成 |
| **通知** | `sendNotification()`：优先原生桥 → 浏览器 Notification → 页内兜底；AI 说「提醒我 xxx」即可发通知 |
| **外观** | 10 套主题配色 + 背景图案 + 自定义背景图（本地压缩后存 localStorage）；中文 / English / 跟随系统 |

### 内置模型服务商

DeepSeek · 通义千问 · 豆包 · 智谱 GLM · Kimi · 腾讯混元 · 硅基流动 · 百度千帆 · OpenAI · Gemini · Grok · Mistral · Groq · OpenRouter

徽标自动识别厂商：优先 LobeHub 图标库（npmmirror 镜像）的官方 SVG，退回官网 favicon / Simple Icons，最后退回品牌色文字块。

### 内置工具

| 工具 | 说明 |
|---|---|
| `calculator` | 自写递归下降解析（不用 eval），支持 `+ - * / % ^` 与括号 |
| `get_time` | 当前日期时间 |
| `todo` | 待办清单：add / list / done / clear |
| `knowledge` | 内置离线知识库词条 |
| `wordcount` | 中文汉字 / 英文数字词 / 总字数 / 可见字符数 |
| `write_file` | 在「工作区」创建或覆盖文本文件 |
| `list_files` | 列出工作区文件树 |
| `mkdir` | 新建文件夹 |
| `apk_project` | 在工作区生成一套可构建的 Android WebView 工程（Gradle、MainActivity、assets 页面、`build.sh`、GitHub Actions 云端出包工作流） |
| `github_setup` | 配置 GitHub 仓库：用 token 取登录名 → 查仓库 → 不存在则创建 → 保存 |
| `notify` | 发系统通知 / 应用内通知 |
| `wordcount` / `env_status` … | 及环境包记录查询、MCP 工具列表等 |
| `mcp__*` | 所有已连接 MCP 服务器的工具，按 `mcp__<服务器>__<工具>` 命名并入 |

---

## 快速开始

### 1. 浏览器直接打开

```bash
git clone <本仓库地址>
cd webSM
# 用任意静态服务器打开，避免 file:// 下部分 API 受限
python3 -m http.server 8080
# 浏览器访问 http://localhost:8080
```

### 2. 打包成 APK

- 用 WebToApp 选择「HTML 应用」，把整个目录（`index.html`、`styles.css`、`app.js`）放进去，直接构建即可；
- 或者在应用里说一句「生成 APK 项目 叫 xxx」，它会在工作区生成一整套 Android 工程（含 GitHub Actions 工作流），推到 GitHub 即可云端出包。

### 3. 配一个模型

设置 → 模型配置：选一家内置服务商 → 粘贴自己的 API Key → 保存。
不想联网就用默认的「离线演示」引擎，所有工具都在本机跑。

---

## 环境包说明

| 包 | 版本 | 来源 | 性质 |
|---|---|---|---|
| Python | 3.12.6 | python.org | 源码包（需编译） |
| PHP | 8.3.10 | php.net | 源码包（需编译） |
| Node.js | 20.18.0 | nodejs.org | 官方二进制（linux-arm64） |
| Go | 1.23.0 | go.dev | 官方二进制（linux-arm64） |
| Gradle | 8.7 | gradle.org | 官方二进制 |
| JDK 17 | 17.0.13 | Adoptium GitHub Release | 官方二进制 |
| Android 命令行工具 | 11076708 | dl.google.com | 官方 zip |
| SDK 平台 API 34 | 34 | dl.google.com（地址运行时从 `repository2-3.xml` 解析） | 官方 zip |
| build-tools 34.0.0 | 34.0.0 | dl.google.com（同上） | 官方 zip |
| 终端（Termux） | 0.118.1 | termux/termux-app Releases | 官方 APK（按原样保存） |

每个包下载后会**解压 → 重新压缩成 tar.gz 存回**并删掉零散目录，以节省体积；可随时「解压 / 压缩 / 移除」。

> ⚠️ webSM 是 HTML 应用，运行在 WebView 里没有系统执行权限：**能下载、解压、登记，但不能在本机执行这些二进制**。真要编译出 APK，请使用 `apk_project` 生成的 GitHub Actions 工作流（云端编译），或把工程拷到电脑上跑 `build.sh`。

---

## 技术要点

- **零依赖**：没有 npm、没有打包器、没有第三方库；Markdown 渲染、SVG 图表、tar/zip 解析、gzip 压缩全部手写。
- **存储**：全部在 `localStorage` + OPFS（环境包），键名统一 `agentproto.*`。
- **解包/打包**：`DecompressionStream('gzip')` / `CompressionStream('gzip')` / `'deflate-raw'` + 自写的流式 tar 解析/写入（含 pax / GNU 长文件名）与 zip 中央目录解析。
- **安全**：答案渲染先 `escapeHtml` 再拼标签；链接只放行 `http(s)` 且带 `noopener`；工作区路径拒绝 `..`；API Key / Token 只存本机。
- **输出样式**：对标 DeepSeek 官方——助手消息无气泡、深度思考折叠块、「执行过程」左竖线、代码块顶部语言标签 + 复制按钮。

---

## 目录结构

```
webSM/
├── index.html      # 页面结构（视图 + 底部面板）
├── styles.css      # 主题变量、组件样式（10 套主题）
└── app.js          # 全部逻辑：状态 / 引擎 / 工具 / 渲染 / 存储（单文件 IIFE）
```

## 数据与隐私

- 所有数据（会话、配置、API Key、Token、待办、工作区、主题、通知记录、MCP 服务器）**只保存在本机**，不上传任何服务器。
- 唯一的外发请求就是你主动配置的模型接口 / MCP 服务器 / GIF 与图标资源 / 环境包下载源。
- 离线演示模式不发出任何网络请求。

## 已知限制

- 离线引擎是**规则引擎**，只能识别有限句式（计算、时间、待办、字数、常识、文件、APK 工程等），不会自由对话；
- HTML 应用不能执行下载下来的二进制，也不能直接拉起系统设置页（需要宿主提供原生桥）；
- 大环境包（JDK / Android 工具链）体积较大，解压 + 再压缩的峰值占用约 2~3 倍，建议逐个试；
- 主题背景图压缩后存在 localStorage，空间紧张时可能保存失败（会提示）；
- 深度思考的高档位在部分模型上只是提示词更强，实际能力上限由服务商决定。

## 路线图

- [ ] 流式输出（SSE 逐字）
- [ ] 会话导入 / 导出
- [ ] 代码块语法高亮
- [ ] 更多内置知识库词条与离线工具
- [ ] 环境包校验（SHA-256）

## 许可与署名

本项目以 **水门部门（Watergate Department）** 的名义发布与维护。

```
© 2026 水门部门 · Watergate Department
```

- 欢迎 Issue / PR / Fork；
- 引用或转载时请保留「水门部门」署名与本仓库链接；
- 具体许可条款以仓库内的 `LICENSE` 文件为准（如暂无，请在首次发布时补一份 MIT 或 Apache-2.0）。

---

> **webSM** · 把 Agent 的每一步都摊开给你看 · 水门部门
