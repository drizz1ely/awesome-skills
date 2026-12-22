# FigCraft MCP 与 Agent 接入

来源：官方 `docs/mcp.md`、`docs/control-protocol.md`、`docs/harness.md`（v0.21.0）+ 本机 `figcraft-cli 0.20.0` 实测（2026-12-17，headless 握手：25 个 tools / 8 个 prompts / 3 个 resources + 2 个 templates）。

## 三种后端

| 模式 | 命令 | 行为 |
| --- | --- | --- |
| 打开窗口（推荐给人看时） | `figcraft-cli mcp --automation-read-root DIR --automation-write-root DIR` | 先在 FigCraft `Preferences › AI agents…` 勾选 **Let AI agents use this window**（默认关）；应用启动后立即监听 loopback 并在设置目录发布 `agent-connection.json`。MCP 每次调用前读取并做挑战握手，客户端配置里**没有端口和 token**，应用可重启。调用是否放行取决于传入 roots 是否覆盖应用的 agent 文件夹。窗口关闭时按 `--when-closed` 或应用设置（默认启动应用）。 |
| 无窗口（推荐自动化） | `figcraft-cli mcp --headless --automation-read-root DIR --automation-write-root DIR` | 进程内引擎会话，一个未命名文档，无窗口；两个 roots 必填且必须存在；文件读写严格限制在 roots 内；用 CPU 渲染器。适合 OpenCode/Claude Code/CI。 |
| 附加到窗口（已弃用） | `figcraft --control 7979` + `figcraft-cli mcp --attach 7979` | 旧方式，未来移除；`--attach` 不接受 automation roots（由被附加的应用负责沙盒）；`--timeout` 1–600 默认 60。窗口里能看到 agent 的实时改动和头像。 |

**通用规则**

- 先构建/安装 CLI，MCP 客户端必须用**绝对路径**；Windows 配置里的反斜杠要写双份或改成正斜杠。
- 非 `--attach` 模式缺任一 root 直接启动失败：`mcp requires both --automation-read-root and --automation-write-root`。
- 打开窗口模式：如果 MCP 启动时 AI agents 还没打开，它会选择 headless 并保持整个进程；**开启 agents 后要重启 MCP server/客户端**。
- 通道限制：窗口请求最大 1 MiB、响应最大 8 MiB（大图放 agent 文件夹用路径传）；headless 的 stdio 单行上限 32 MiB；`--attach` 响应上限 512 MiB（窗口截图 base64 最大 256 MiB）。
- 一个文件同时开在窗口和 headless：headless 改的是内存副本，`save_file` 后窗口会自动 `file.refresh`；窗口有未保存修改时不会重载，只提示磁盘变化。

## 客户端配置

### OpenCode（`opencode.json`）

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "figcraft": {
      "type": "local",
      "command": [
        "C:\\Program Files\\ArtCraft\\FigCraft\\figcraft-cli.exe",
        "mcp",
        "--headless",
        "--automation-read-root", "C:\\work\\design",
        "--automation-write-root", "C:\\work\\design\\out"
      ],
      "enabled": true
    }
  }
}
```

> roots 必须是**已存在**的文件夹。想直接改用户正在看的窗口：删掉 `--headless`，roots 指向 FigCraft 的 agent 文件夹（默认 `Documents/ArtCraft/Agents/FigCraft`）或应用启动时给的 roots；也可加 `--when-closed launch`。

### Claude Code

```powershell
claude mcp add figcraft -- "C:\Program Files\ArtCraft\FigCraft\figcraft-cli.exe" mcp --headless --automation-read-root "C:\work\design" --automation-write-root "C:\work\design\out"
```

### 通用 MCP JSON

```json
{"mcpServers": {"figcraft": {"command": "C:\\Program Files\\ArtCraft\\FigCraft\\figcraft-cli.exe",
  "args": ["mcp", "--headless", "--automation-read-root", "C:\\work\\design", "--automation-write-root", "C:\\work\\design\\out"]}}}
```

## MCP 工具（v0.21.0 文档 27 个；0.20.0 实测 25 个）

| 工具 | 作用 / 关键点 |
| --- | --- |
| `list_commands {filter?, brief?}` | 全部命令（id、label、menu、shortcut、undoable、params 文档）。`brief:true` 省参数文档用于扫描；单条参数用 `figcraft://command/{id}`。 |
| `run_command {command, params}` | 运行任意引擎命令；例如 `align.left`、`layout.add`、`component.create`、`instance.place`、`inspect.code`、`inspect.properties`、`inspect.assets`、`codeConnect.set`。 |
| `batch {commands:[{command, params}], label?, onError?}` | 多命令一个 undo step；`"onError":"continue"` 时失败步骤单独回滚、后续继续，返回每步 `{step, command, ok, result/error}`。 |
| `create_node {type, x?, y?, width?, height?, parent?, index?, name?, text?, path?, props?, children?, select?}` | 创建 frame/rectangle/ellipse/polygon/star/line/arrow/vector/text/section/component/slice；`children` 同调用建子树（结果镜像树，可用 `children/1/id` 引用）。返回 `{id, node}`，`warnings` 报告缺字体/字体样式回退。 |
| `set_properties {ids, props, fields?, outline?}` | `node.set`：几何、填充描边效果、圆角、auto layout、sizing、constraints、mask、repeat、devStatus、文本等；返回更新后的图层（最多 20）+ warnings。 |
| `inspect_document {depth?, allPages?, fields?, outline?, document?}` | 文档 JSON（id、图层树、样式、选区、历史）。`fields` 精确选顶层键；`outline:true` 压缩树（id/name/type/childCount）；`fields:[]` 只留 id 与结构。 |
| `get_node {id, depth?, fields?, outline?}` | 单图层 JSON；支持同样的 `fields`/`outline`；`pluginData` 用 `set_properties {props:{pluginData}}` 写。 |
| `design_documents {id?}` | **0.21 新增**：所有页面的 Markdown 文档图层全文 + 启用库的 guideline 文档。 |
| `design_context {ids?, scope?, depth?, maxNodes?, maxBytes?}` | 一次读取构建设计所需内容：`document/target/nodes/variables/styles/components/fonts/assets/responsive/missing/truncated`。`scope` = selection/page/document（默认选区，空则页面）。节点含 `explicit`（设计师显式设置）、`derived`（绝对边界、布局位置、hug/fill 结果）、`tokens`（变量/样式绑定）、`unsupported`、`code`。 |
| `export_assets {ids?, dir?, dryRun?}` | 把选中范围/页面的图片（原始字节）、矢量（SVG）、带导出设置的图层写到 `dir`；文件名取 SHA-256 前 16 位；`adjustments` 列出代码需补的滤镜/裁剪/旋转/透明度；单次最多 200 层。 |
| `compare_design {image, id?, density?, tolerance?}` | 把浏览器截图与 frame/component/instance 逐层比较（本地，不上传）；返回 `differences`（position/color/content、percent、offset）、`total`、`changedPercent`、`capture`、`truncated`。用于“设计→代码”视觉验证。 |
| `component_mappings {ids?, unmapped?, root?}` | 设计组件到代码组件的映射：import、name、source、snippet、properties/variants、需翻译的值。 |
| `sync_mappings {direction, path?}` | 导入/导出仓库的 `figcraft.connect.json`。 |
| `select {ids}` | 替换选区（`[]` 取消选择）。 |
| `export {ids, format, scale|size, path?, …}` | png/jpg/svg/webp/pdf/xml/fig/webm；`size` 可 `2x`/`512w`/`512h`；PDF 支持 bleed/cropMarks/bleedMarks/cmyk；`contentsOnly`、`includeBoundingBox`、SVG 文本/ID/描边选项、`colorProfile`、JPG `quality`。无 `path` 时图片以 MCP image content 返回、SVG/XML 为文本。 |
| `screenshot {ids?, scale?, maxSize?, window?}` | 页面（含背景）或图层 PNG，默认缩到 1600；`window:true` 截应用窗口（需前台）。 |
| `open_file {path, variables?, reload?}` / `save_file {path?}` | 打开 `.figcraft`、`.json`（FigCraft/REST）、`.fig`、`.jam`、`.sketch`、`.xd`、`.svg`、图片；保存为 `.figcraft`。`open_file` 返回 `opened`/`summary`/`warnings`/`repairs`；已打开文件返回 `index`，`stale` 表示磁盘已变。`save_file` 检测磁盘冲突并拒绝覆盖；`file.revert`/`file.save {overwrite:true}` 可处理。**`save_file` 不是格式导出器。** |
| `undo` / `redo` | 按文件历史撤销/重做（跨页）。 |
| `pointer {kind, x, y, to?, steps?, tool?, shift, alt, cmd, space, pressure?, pressureTo?}` | 页面坐标鼠标手势：click/double/drag/down/move/up/hover；拖拽会落入指针下的 frame 或 auto layout 槽（组/布尔组/实例内除外）。 |
| `key {key, shift, alt, cmd}` | 模拟快捷键/按键（画布或文本编辑上下文），键名如 `A`、`Enter`、`ArrowLeft`、`Plus`。 |
| `type_text {text, id?}` | 向正在编辑的文本输入，或替换指定文本图层内容。 |
| `inspect_ui {}` | 当前工具、视图、状态、面板/计时（附加窗口时含 windows）。 |
| `wait_for_changes {after?, timeoutMs?, topics?, limit?}` | 等待新评论事件；默认最多 20s（最大 25s）；传回 `cursor` 继续监听；headless 立即返回。 |
| `agent_folders {}` | 本会话可读/写的文件夹、是否受限、roots。 |
| `mermaid_to_board {source, x?, y?}` | **0.21 新增**：Mermaid flowchart → 可编辑白板对象（形状+文本+跟随的连接线），一个 undo step。 |

### 资源（Resources）

| URI | 内容 |
| --- | --- |
| `figcraft://document` | 当前文档（约 `inspect_document` depth 8） |
| `figcraft://commands` | 命令目录 |
| `figcraft://comments` | 所有页面的评论线程 JSON |
| `figcraft://node/{id}` | 单图层 + 子层 depth 2（模板） |
| `figcraft://command/{id}` | 单命令文档（模板），如 `figcraft://command/layout.add` |
| `figcraft://markdown/{id}` | Markdown 文档图层全文（0.21；`resources/list` 每份文档一项） |

> 0.20.0 实测 `resources/list` 只有前三个；`resources/templates/list` 有 node/command 两个模板。

### Prompts（8 个，均返回分步计划 + 验证方式）

`mobile_screen {screen, device?, brand_color?}`、`design_system {name?, primary?}`、`landing_page {product, width?, accent?}`、`design_review {target?}`、`prototype_flow {screens?, transition?}`、`fix_comments {page?, auto_resolve?, author?}`、`watch_comments {minutes?}`、`implement_design {destination?}`。

## 批处理与引用（MCP `batch` / CLI `run` 共用）

```json
{"command": "node.create", "as": "card", "params": {"type": "frame", "name": "Card", "props": {"layout": {"mode": "vertical"}, "gap": 12}}}
```

- `{"$ref":"card"}` → 该步结果里的 `id`；`{"$step":0}` 按位置；`{"$ref":"copy","field":"ids/0"}` 取字段/路径；`edit.duplicate {map:true}` 返回 `map`（原 id → 副本 id，含后代）。
- 同一批 `as` 重名、引用不存在/未来步骤、非法 `field` 会整批失败回滚（`onError:"continue"` 时只失败该步，但重名仍整批拒绝）。
- 失败步骤的文档修改单独回滚；成功步骤合成一个 undo step。未知命令/坏参数只失败该步（continue 模式）。
- `command.batch` 嵌套时，内层引用只指内层步骤；外层可用路径取内层结果（`{"$ref":"inner","field":"1/id"}`）。

## 文件访问沙盒（安全）

- 每个工具调用读取的文件必须在 read 或 write root 内；写入必须在 write root 内。拒绝信息形如 `automation path rejected: … is outside the folders that may be written: …`，不写任何东西，服务器继续服务。
- 只给 read root 时完全不能写盘（无 `path` 的 `export` 仍返回字节）。
- 相对路径按**运行命令的进程 cwd**（`--attach` 时是应用的 cwd）解析，再解析链接；对不存在的文件解析最近已存在父目录；`..`、设备名/ADS、UNC/设备路径（除非 root 在同一 share）、悬空链接等拒绝。Windows 盘符大小写按磁盘。
- 沙盒内网络默认全禁；只有 `--automation-allow-server` 名单上的服务器允许 `collab.join/publish/share/reconnect`。插件目录、团队库、本地/局域网托管、插件网络请求都被拒。
- 不沙盒的内容：应用自身文件夹（偏好、恢复副本、已安装插件、系统字体、图标库）。
- `--attach` 的沙盒由应用启动旗标决定，CLI 传 roots 是用法错误。

## 能力地图（命令命名空间 → 领域）

| 领域 | 命名空间（0.20 命令数） | 代表命令 |
| --- | --- | --- |
| 文档/文件/窗口 | file 27、page 9、tabGroup 0/6（0.21）、projects 0/8（0.21）、doc 5、window 2、app 2、session 1/2 | `file.open/save/saveAs/export/exportLayers/newFromTemplate`、`page.add`、`file.reopenClosed`（0.21） |
| 图层/布局/对齐 | object 29、select 21、edit 17、arrange 10、transform 9、selection 7、layout 7、shape 6、node 6、frame 3、grid 3、distribute 2、layers 2、measure 2、section 1 | `object.convertToFrame`、`layout.add/fixSweep/detachAbsolutes`、`node.reparent/reorder/find`、`align.*` |
| 样式/变量/设计系统 | variable 22、style 10、stroke 8、fill 7、effect 6、design 5、guide 5、responsive 3、designSystem 0/1（0.21）、paint 1 | `variable.createCollection/create/set/bind/setMode`、`style.create/apply`、`design.audit/fix/assert/rules` |
| 组件/实例/库 | component 22、library 20、instance 8、libraries 2、icons 4 | `component.create/addVariant/combineVariants/addProperty/bindProperty`、`instance.create/setProperties`、`library.add/publish` |
| 文本/字体 | text 66、font 2 | `text.set/style/calculate/missingFonts/usedFonts/fonts/standIn`（0.21）、`font.replace`（0.21） |
| 矢量/布尔 | vector 42、bool 5、shapeBuilder 4 | `vector.edit.*`、`vector.flatten/outlineStroke`、`bool.subtract/union` |
| 图像 | image 11/17（0.21） | `image.adjust/replace/crop/vectorize/altText`（0.21） |
| 原型/动效/视图 | proto 22、motion 10/15（0.21）、view 50 | `proto.interaction.add`、`proto.present`、`motion.export`（0.21，mp4/webm/gif/css/json）、`view.zoomFit` |
| 白板/小组件 | board 31/48（0.21）、widget 6/7、data 1 | `board.sticky/shape/connector/mindMap/mermaid`（0.21）、`widget.*`、`data.fill` |
| 协作/版本/分支 | comment 15、version 8/9、branch 7、collab 23、agent 1 | `comment.add/list`、`version.compare`、`branch.merge`、`collab.join/publish` |
| 插件 | plugin 11/13、plugins 2 | `plugin.directory.publish`、`plugins.runLast` |
| 开发交付 | inspect 8/9、annotation 8、codeConnect 5、devResource 4、dev 4、devMode 3、responsive 3 | `inspect.code/properties/assets/designContext/compare/contrast`、`codeConnect.*`、`devMode.addMeasurement` |
| 偏好/工具/帮助 | tool 36/37、pref 23/25、help 4 | `tool.*`、`pref.*`、`help.shortcuts` |

> 数字来自本机 0.20.0 目录；0.21 的差异用 `/` 标注（如 `file 27/29` 表示 0.20 为 27、0.21 文档提到更多）。权威数量用 `figcraft-cli commands --json`。

## 控制协议（`figcraft --control PORT`）

stdio 之外的另一种驱动方式：newline-delimited JSON，仅 127.0.0.1；每连接先验证应用写出的 per-launch token（`FIGCRAFT_CONTROL_TOKEN` 可覆盖）。方法：

`engine.execute {command, params?}`、`engine.commands {}`、`events.poll {after?, timeoutMs?, topics?, limit?}`、`document.inspect {depth?, allPages?, fields?, outline?}`、`node.get {id, depth?, fields?, outline?}`、`ui.inspect {}`、`ui.pointer {…}`、`ui.key {…}`、`ui.type {text}`、`ui.input {events}`、`ui.menu.invoke {id}`、`ui.set {…}`、`ui.screenshot {path?}`、`ui.render {path?, scale?, ids?}`、`window.new/list/focus`、`agent.folders {}`、`app.quit {}`。

- `engine.execute` 与 MCP `run_command` 同一命令集；`ui.*` 驱动真实窗口（最小化也能工作，只有窗口截图需要前台）。
- 应用以 `--control` 启动时**不会**被 ArtCraft Launcher 的 AI agents 开关接管，也不允许 MCP 的 plain-window 路由；`--attach` 仍可用。
- 浏览器构建暴露 `window.figcraft`（`figcraft.execute/commands/docInspect/...`），能力是桌面版的子集。

## 应用内 Agent（harness）与外部技能的区别

- FigCraft 内置 AI 面板（Agent Tab）通过同一套 MCP 工具/控制队列操作应用；需要用户接自己的模型（OpenAI Completions / Anthropic Messages 方言）。
- 内置 **5 个 skills**：mobile app screen、landing page、design review、design system setup、dark mode。
- 用户自定义技能放在设置目录的 `agent-skills/`（与 `agents.json` 同级）下的 Markdown：`---` 头含 `name`、`description`，后接指令；同名会替换内置技能。模型通过 `load_skill` 工具加载；输入 `/` 可列出技能。内置技能可“Make a copy to edit”。
- 这些是**给 FigCraft 内置 AI 用的技能**，不是可安装到 OpenCode/Claude Code 的 `SKILL.md` 包。外部 agent 应使用本技能 + MCP/CLI。
- 应用内 agent 还有 step limit、reasoning effort、tokens/cost、chat history、上下文/变更统计等设置（`docs/harness.md`）。

## 读设计时的推荐顺序

1. `inspect_document {outline:true, depth:2}` 或 `design_context {scope:"page"}` 了解结构；
2. `design_documents` 读设计规范/说明（0.21；0.20 可用 `run_command` 找 `doc.*`/Markdown 图层）；
3. `inspect.assets`/`export_assets` 看可交付资源；
4. `inspect.code` 生成目标语言代码；
5. 写回后用 `node.get`/`inspect.properties` 查数值，`screenshot` 看像素，最后 `design.audit`/`design.assert` 与 `compare_design` 验证。
