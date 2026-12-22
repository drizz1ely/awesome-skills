# FigCraft 踩坑与限制

验证基准：**Windows + figcraft-cli 0.20.0**，2026-12-17 用脚本逐项实测；官方文档为 **v0.21.0**。每项标注「实测」「文档」「第三方未复核」，不要把未复核项当成已验证事实。

## 一、已在本机 0.20.0 复现的坑

### 1. auto layout 子项的 x/y 被静默忽略

```json
{"command":"node.set","params":{"ids":[3],"props":{"x":50}}}
```

返回 `{"ok":true}`，但 `node.get` 的 `x` 仍为 24、`absoluteBounds` 不变，**没有警告**。父级是 auto layout 时，子项位置由 `gap`/`padding`/`mainAlign`/`crossAlign`/`sizing` 决定；要脱离布局用 `absolute:true`。

### 2. `sizingH:"fill"` 必须有 auto layout 父级

普通 frame 下创建 `props:{sizingH:"fill"}` 的矩形：

```text
error: step 1 (node.create) failed: invalid parameters for `node.create`: step 1: Fill needs an auto layout parent
```

整批回滚。给父 frame 加 `layout`（或 `layout.add`）后再用 `fill`，实测子项宽度从 40 变为 272（父宽 320 − padding 48）。

### 3. auto layout 键只能用在 frame / component / instance

对矩形设 `gap`：

```text
invalid parameters for `node.set`: step 1: `gap` is an auto layout property, and layer 2 “R” is a RECTANGLE (only frames, components and instances have auto layout)
```

`ids` 里混有 frame 时，其余图层被跳过并列入 `warnings`（第三方口径，未逐项复核；本机单层报错已复现）。

### 4. 文本默认值与缺字体

新文本不设样式时实测：`fontFamily:"Inter"`、`fontSize:12`、`fontWeight:400`、`fills:[{"color":"#000000"}]`、`sizing:{horizontal:"hug",vertical:"hug"}`、`textAutoResize:"widthAndHeight"`。

设不存在的字体：

- `node.set` 返回 ok + `warnings:["NoSuchFontXYZ isn't installed: its text draws in a fallback font. …"]`
- `node.get` 仍显示 `fontFamily:"NoSuchFontXYZ"`（名字保留）
- `text.fonts {family:"NoSuchFontXYZ"}` 返回 `[]`
- `text.missingFonts` 返回 `{families:[{family:"NoSuchFontXYZ", layers:1, source:null}]}`

所以**不能只看 `fontFamily` 判断字体是否可用**；检查 `warnings`/`text.fonts`/`text.missingFonts`。CI 一致性用 `--no-system-fonts` 或 `FIGCRAFT_NO_SYSTEM_FONTS=1`。

### 5. `combineVariants` 的命名与内边距

实测两个组件 `Button`、`State=Hover` 合并：

- 组件集 id=4，名称 **`Button`**（取第一个组件名，不是属性名，也不是固定的 `Component 1`；第三方 `Component 1` 的说法与本机 0.20.0 不符）
- 第一个组件被改名为 `Property 1=Default`（因为它原名没有 `=`），第二个保留 `State=Hover`
- 组件集绝对边界从 `(-20,-20)` 开始，即自动加 20px padding，并有紫色虚线框（`dashes:[10,5]`）
- 实例的 `mainComponentName` 是变体名 `Property 1=Default`，实例 `name` 是组件集名 `Button`

结论：合并后**显式 `node.set {name}`**，并按需要调整 padding；变体主组件名从一开始就写成 `State=Default` 这类格式。

### 6. 失败的 `run` 会回滚、点名步骤、不写 `--out`

脚本第 2 步引用不存在的节点：

```text
error: step 1 (node.set) failed: no such node 99999
the script's document changes were rolled back
```

stdout 只有失败步骤 `{"ok":false,"rolledBack":true,...}`；`--out` 文件不存在。注意：**之前步骤里 `file.saveAs` 已写出的文件不会删除**（文档说明，未专门构造测试）。

### 7. `file.saveAs`/`save_file` 不会按扩展名转换格式

`file.saveAs {path:"saved_as.penpot"}` 返回 ok（1295 字节），但文件头是 `PK\x03\x04` 的原生 FigCraft zip；`figcraft-cli info saved_as.penpot` 报：

```text
error: can't open …: not a valid FigCraft file: Penpot: manifest.json: missing ZIP member
```

要 Penpot/Fig/SVG/PDF 用 `file.export {format, path}`、`figcraft-cli convert` 或 `figcraft-cli export --format`。MCP `save_file` 走同一保存路径，不能当导出器。

### 8. 模板 id 必须精确

`file.newFromTemplate {template:"Dashboard"}` 会失败：`` `template` must be an id from `template.list` ``。0.20.0 的 8 个 id：`mobile-app`、`landing-page`、`dashboard`、`design-system`、`wireframe-kit`、`social-posts`、`slides`、`icon-set`。

### 9. 覆盖输入文件默认拒绝（exit 2）

```text
error: --out …\t8.figcraft is the input, which it would replace: choose another file, or pass --in-place
```

`convert`/`run` 需显式 `--in-place`；`export -o`/`render -o` 指向输入文件同样 exit 2。`--in-place` 配不同输出也是用法错误。

### 10. automation roots 的读写边界

- `mcp` 非 `--attach` 模式必须同时给 `--automation-read-root` 和 `--automation-write-root`，否则启动失败。
- 文件类子命令也接受 roots。实测：读文件在 read root、写在 write root 内 → 成功；把 read root 设为 write root 同一目录也能读（read 与 write 都覆盖该目录）。
- 只给 read root 时不能写盘；写 root 之外拒绝，报 `automation path rejected: …`。
- 相对路径按进程 cwd 解析，建议一律绝对路径；roots 必须是**已存在**的文件夹。

### 11. MCP 工具数量随版本变化（0.20 vs 0.21 文档）

0.20.0 headless 实测：**25 个 tools**、8 个 prompts、3 个 resources（`figcraft://document|commands|comments`）+ 2 个 templates（`node/{id}`、`command/{id}`）。0.21 文档新增 `design_documents`、`mermaid_to_board` 等（27 个），并新增 `figcraft://markdown/{id}`。写死工具列表前先 `tools/list`。

### 12. `--layout` 在 0.20.0 已可用

官方 `cli.md` 把 `--layout` 写在 0.21 文档里，但本机 0.20.0 实测 `export --layout ios|android|flutter` 正常，输出目录结构正确（见 `workflows.md` 第 8 节）。说明文档版本号不等于功能首次出现版本，**以本机 `--help` 与实测为准**。

### 13. `design.audit` 的 score 与 findings 不是一回事

实测一个 3 节点卡片：`findings` 有 1 条 `type.weight`（low，建议 700→600），但 `score` 仍是 `100.0`。不要只看 score；读 `counts`、`findings`、`truncated`、`unchecked`。`limit` 默认 50000，超出会 `truncated:true`。

## 二、文档/第三方提到、本机未逐项复核

以下来自官方文档或第三方技能（MIT），标注为未复核；使用前按场景自测：

- **页面截图裁到图层边界**（边缘阴影被切）；截 frame 更稳，`clip:false` 允许溢出。
- **打开 `.fig` 会重新编号 id**（第三方 round-trip：page 2、frame 3、variables `1:15`）；打开后重新 inspect，不要复用旧 id。
- **相对路径按 MCP server 工作目录解析**，容易找不到文件；用绝对路径并放在 roots 内。
- **重开 FigCraft 自己导出的 SVG 会丢投影**（`filter … isn't a shadow or blur`），图层 blur 保留。
- **SVG/PDF/XML 导出深度 >256 层直接失败**，保留原目标文件不写半成品。
- **`render` 超大页面自动缩到 16384px**；视频单边 >8192px、总像素 >20 亿、>3600 帧会被拒绝（0.21 视频导出）。
- **窗口通道限制**：请求 1 MiB、响应 8 MiB；大图放 agent 文件夹用路径传。headless stdio 单行上限 32 MiB。
- **`.fig`/`.sketch`/`.xd`/`.penpot` 导入是 best effort**，stderr 的 `note:`/`warnings` 会列出丢弃内容；`--strict` 只检查写出端，不检查导入端。
- **手改 `.figcraft` 是最后手段**：读取宽松，但新版本格式会被旧版拒绝，`document.json` 可能含紧凑镜像/向量记录，版本可能压缩存储。

## 三、版本差异：0.20.0 本机 vs 0.21.0 文档

0.21.0（2026-12-16）新增/变化（文档口径，本机 0.20.0 未验证）：

| 领域 | 0.21 新增 |
| --- | --- |
| 动效/视频 | `motion.export`（gif/css/json/mp4/webm）、`motion.audio`；CLI `export` 支持 `mp4`/`webm`/`jam` |
| 白板 | `board.mermaid`（Mermaid → 可编辑白板）；MCP `mermaid_to_board` |
| 文档 | `file.exportMarkdown`、`file.reopenClosed`、`design_documents`、`figcraft://markdown/{id}` |
| 字体 | `font.replace`、`text.standIn`/`text.clearStandIn`、`FIGCRAFT_FONT_STAND_INS` |
| 图像 | `image.*` 扩充（17 条） |
| 其它 | `tabGroup`、`projects`、`designSystem`、`agent` 等命名空间/命令增加 |

0.20.0 实测**不存在**：`motion.export`、`motion.audio`、`file.exportMarkdown`、`board.mermaid`；`export --format` 仅 `png|jpg|svg|webp|pdf|xml|fig|penpot`。用 0.21 文档里的新命令前先：

```powershell
& $CLI commands --filter motion.export
& $CLI --version
```

## 四、仍然成立的已知限制（第三方 0.20 口径 + 0.21 文档）

来源：midas 的 Known limitations（MIT），已对照 0.21 文档修正明显过时项：

- **无真实 Figma 文件校验**：`.fig` 语料是合成的，导入/导出始终 best effort。
- **不兼容 Figma 插件**：FigCraft 跑自己的 WASM 插件（API 9），不是 Figma JS 插件；无公开插件市场/账号。
- **无生成式媒体**（图像生成、AI 填充）；应用内 Agent 只是驱动同一套命令的助手，`design.audit` 是确定性规则引擎，不是审美判断。
- **无拼写检查**；**无 PDF 导入**；HEIC/AVIF/相机 RAW/视频仅桌面端。
- **视频填充很窄**：H.264、仅首帧、无声音、无播放控件/自动播放选项、`.fig` 不携带视频填充。
- **多人协作是预览**：有实时会话/光标/聊天/分支/自托管 server，但**无账号、无团队**；join-code 分享是明文 `ws://`，server 明文存储文件，不要放机密。
- **屏幕阅读器从未实测**；浏览器构建无无障碍树。
- **CPU 画布、sRGB 屏幕**：Display P3 文档按 sRGB 裁剪并给色域警告。
- **导出限制**：SVG/PDF/XML 始终 sRGB；PDF `--cmyk` 是简单公式；JPG 质量与 `colorProfile` 无 CLI 旗标（用 `file.export`/MCP `export`）；SVG/PDF 深度 256 上限。
- **`design.audit`/`fix` 有节点上限**（默认 50,000），`design.assert` 在无法检查请求规则时会失败。
- **响应式只是显式尺寸**：不存断点、不推断断点（`responsive.list`、`design_context`）。
- **Uno/Dev Mode 有尾巴**：第三方集成缺失，VS Code 扩展不在范围（MCP/控制通道已覆盖编辑器场景）。

> 0.20 时代说“没有 `.jam` 导出、没有动画导出、没有 WebM”已经过时：0.21 文档新增了 `jam`、`mp4`/`webm`、`motion.export`。但本机 0.20.0 仍不支持，按版本判断。

## 五、验证协议（每个自动化会话都做）

1. **对齐版本**：`figcraft-cli --version`；与技能基准不一致时，以本机 `commands --json`、`tools/list` 为准，重新生成 `commands-index.md`。
2. **一次性 round-trip**：模板/副本 → 创建/编辑 → `save_file`/`--out` → 重开 → 导出 PNG/PDF → `diff` 前后计数。
3. **不信任静默导出**：读 stderr 的 `note:`/`warnings`；对 `.fig`/`.penpot`/`.xml`（0.21 还有 `.jam`/`.mp4`/`.webm`）按需 `--strict`；检查 exit code。
4. **设计门禁**：`design.audit` →（按需）`design.fix` → `design.assert {minScore/failOn}`；确认 `truncated:false`、读 `unchecked`。
5. **格式/媒体版本**：旧版打不开新版 `.figcraft`；board 依赖 `kind` 字段；媒体是**存储**不是链接（RAW 只留显影 JPEG q95），原件另存备份。
6. **备份与权限**：批量自动改前让用户提交/复制文档；版本历史、分支、自动保存、10 秒恢复副本不是备份。API key 在 `agents.json`、聊天记录在 `agent-chats/`，不要打印。
