---
name: figcraft
description: "使用 FigCraft（开源离线界面设计、原型与白板应用，Figma 风格）进行 UI/UX 设计、原型、设计系统与自动化：通过 figcraft-cli、MCP 工具（design_context/create_node/batch/screenshot 等）、run 脚本或控制通道创建和修改 .figcraft 文档，运行 700+ 引擎命令，导出 PNG/SVG/PDF/代码，审计设计。触发词：FigCraft、figcraft-cli、.figcraft、设计稿、UI 原型、设计系统、组件变体、设计变量、白板、思维导图、导出设计、MCP 设计自动化。不适用于 Figma 原生编辑或 Figma 插件。"
license: MIT
compatibility: "Requires FigCraft desktop with bundled figcraft-cli (Windows: C:\\Program Files\\ArtCraft\\FigCraft\\figcraft-cli.exe). Verified on Windows with figcraft-cli 0.20.0; docs follow official v0.21.0. Python 3 optional (refresh script)."
metadata:
  version: "1.0.0"
  verified_cli: "0.20.0"
  docs_version: "0.21.0"
  command_catalog: "716 commands / 66 namespaces (generated from 0.20.0)"
---

# FigCraft

FigCraft 是 storytold 开源的离线界面设计 / 原型 / 白板应用（Figma Design 的 clean-room 实现）。它的 UI、CLI、MCP、控制通道和插件**共用同一套命令引擎**（700+ 条命令）。本技能教 agent 通过可自动化的入口操作它：`figcraft-cli`、MCP 服务器、`run` 命令脚本。

**版本基准**：官方文档 **v0.21.0**（2026-12-16 发布）；本机实测 **`figcraft-cli 0.20.0`**（Windows）。运行时命令目录以 `figcraft-cli commands --json` 为准；`references/commands-index.md` 由 0.20.0 生成。升级 FigCraft 后运行 `python scripts/refresh_command_index.py` 刷新索引（见文末）。

## 何时使用 / 不适用

- **适合**：创建/修改/检查 `.figcraft` 设计稿；批量生成界面、组件、变体、变量、原型、白板；导出图片/SVG/PDF/代码；设计审计与回归；给设计→代码 handoff；用脚本或 MCP 驱动 FigCraft。
- **不适用**：操作 Figma 云端/原生文件（仅 best-effort 导入导出 `.fig`）；运行 Figma 插件（FigCraft 只跑自己的 WASM 插件）；生成式图像/填充（无此功能，`design.audit` 是确定性规则引擎）。

## 先确认环境

```powershell
# Windows 默认路径（安装包不自带 PATH）
$CLI = "C:\Program Files\ArtCraft\FigCraft\figcraft-cli.exe"
& $CLI --version          # 例：figcraft-cli 0.20.0
& $CLI commands --json --filter layout   # 查命令与参数（权威）
```

- 其他平台：CLI 在应用包内（macOS 为 `/Applications/FigCraft.app/Contents/MacOS/figcraft-cli`；Linux AppImage 用 `FigCraft.AppImage cli …`）。先 `Get-Command figcraft-cli` 或找安装目录。
- **端口/版本漂移**：0.21.0 比 0.20.0 新增了一批命令（如 `motion.export`、`motion.audio`、`font.replace`、`board.mermaid`、`file.exportMarkdown`、`file.reopenClosed` 等），CLI `export` 在 0.21 新增 `jam`/`mp4`/`webm`。用 0.21 文档里的新命令前先 `figcraft-cli commands --filter <id>` 确认本机存在。

## 选择接入方式

| 场景 | 入口 | 说明 |
| --- | --- | --- |
| 只读检查、格式转换、导出、CI 回归 | `figcraft-cli info / diff / export / convert / render` | 无窗口、最快，不涉及交互 |
| 用脚本批量创建/修改文档 | `figcraft-cli run script.json --out out.figcraft` | 无头会话，整脚本一个 undo step；`in/out/in-place/strict`；适合可重复生成 |
| 作为设计工具持续协作（推荐给 OpenCode/Claude Code） | `figcraft-cli mcp --headless --automation-read-root DIR --automation-write-root DIR` | 25–27 个 MCP 工具 + 8 个 Prompts；能读设计上下文、创建节点、截图、`compare_design`、多次调用保持同一会话 |
| 让用户实时看到改动 | 在 FigCraft `Preferences › AI agents…` 打开 `Let AI agents use this window`，然后 `figcraft-cli mcp --automation-read-root DIR --automation-write-root DIR`（不带 `--headless`） | 自动发现已打开窗口；窗口关闭时按 `--when-closed launch\|headless\|error` 处理 |
| 脚本驱动真实窗口（旧方式） | `figcraft --control 7979` + `figcraft-cli mcp --attach 7979` | `--attach` 已标记弃用，优先用上一种 |
| 应用内 Agent Tab | FigCraft 内置 AI 面板 | 用自己文件夹 `agent-skills/` 的 Markdown 技能；**不是**可安装到 OpenCode 的 `SKILL.md` 技能包 |

MCP 配置示例见 `references/mcp-and-agent.md`（含 OpenCode `opencode.json` 片段）。

## 核心工作流：读 → 写 → 查 → 看 → 交付

1. **读**：`figcraft-cli info file.figcraft --json`；MCP 用 `inspect_document`（配合 `fields`/`outline` 压缩体积）或 `design_context`（一次拿到选中范围/页面/文档的显式属性、派生值、变量、样式、组件、字体、资源、缺失项）；找图层用 `run_command` `node.find`（按 `name`/`type`/`text`/`component` 过滤，不改选区）。
2. **写**：小改用 MCP `run_command` / `set_properties`；批量用 MCP `batch` 或 CLI `run` 脚本。用步骤 `"as": "name"` + `{"$ref": "name"}`（或 `{"$step": n}`）引用前面步骤的结果，避免猜 id：

   ```json
   [
     {"command": "node.create", "as": "card", "params": {"type": "frame", "name": "Card", "x": 100, "y": 100, "width": 320, "height": 200,
       "props": {"layout": {"mode": "vertical"}, "gap": 12, "padding": 24, "fill": "#FFFFFF", "cornerRadius": 16}}},
     {"command": "node.create", "params": {"type": "text", "parent": {"$ref": "card"}, "text": "Ada Lovelace", "props": {"fontSize": 24, "fontStyle": "Bold"}}}
   ]
   ```

3. **查**：`node.get` / `inspect.properties` 看数值，`inspect.code` 看生成的 CSS/HTML/React/Vue/SwiftUI/Compose/Flutter 代码，`design.audit` / `design.assert` 做设计规则检查。
4. **看**：CLI `render` 出整页 PNG；MCP `screenshot` 直接返回图像（**必须看像素再下结论**）；页面与代码对比用 `compare_design`（MCP）/`inspect.compare`。
5. **交付**：`figcraft-cli export`（文件夹、单文件、PDF 印刷、`.fig`/`.penpot`/`.jam`/视频）；MCP `export`、`export_assets`（按内容哈希命名导出图片/矢量/带导出设置的图层）。

## 必须记住的约定

- **图层 id**：数字（`12`）、`0:12` 或 `figcraft://node/12` 都可以；所有命令可带 `ids`/`id`（不传 `ids` 时多数命令作用于选区）。
- **坐标**：页面单位（100% 缩放时 1=1px），x 向右、**y 向下**。`create_node`/`set_properties`/`node.set` 的 `x`/`y` **相对于父 frame**（无父级即页面坐标）；**group 和 boolean group 没有自己的坐标系**，组内图层坐标落在 frame/页面上。`rotation` 是相对父级角度，`absoluteRotation` 是页面角度（二选一）。`inspect_document` 同时给 `absoluteBounds`。
- **自动布局子项不要设 x/y**：父级有 auto layout 时，子项的 x/y 由布局决定，`node.set {x:…}` 返回 `ok:true` 却**不移动**（0.20.0 实测，无警告）。用 `layout`、`gap`、`padding`、`mainAlign`、`crossAlign`、`sizingH`/`sizingV`、`absolute:true`。`sizingH:"fill"` 必须有 auto layout 父级，否则报 `Fill needs an auto layout parent`。auto layout 键（`gap`/`padding`…）只能用在 frame、component、instance 上。
- **文本默认**：Inter / Regular / 12px / 黑色，宽高紧贴内容（hug）；需要换行得给 `width` 或在 auto layout 中设 `sizingH:"fill"`。
- **颜色**：`"#RRGGBB"` 或 `"#RRGGBBAA"`；`fill`/`stroke` 可写 `"none"`/`null`；渐变 `{"type":"linearGradient","stops":["#7048E8","#1098AD"]}`；绑变量用 `{"$var":"Theme/surface"}`（节点 props 只支持 fill/stroke；其它字段用 `variable.bind`）。
- **重复 UI 用组件**：按钮/输入框/卡片/列表行先 `node.create {type:"component"}`（或把已有 frame 用 `component.create {ids}` 转成主组件），再用 `instance.create {component, parent?, x?, y?}` 复制；不要直接复制图层。变体：主组件名写 `State=Default` / `State=Hover`，再 `component.combineVariants {ids}`；变体集名称不会自动符合预期（实测 0.20.0 取自首个组件名），**显式改名**。实例差异用组件属性：`component.addProperty` → `component.bindProperty` → `instance.setProperties`。
- **撤销**：每个变更是一条 undo step；`run` 脚本和 `batch` 把多步合成一个 undo step。**任一步失败整批回滚**（异常：`batch` 设 `"onError":"continue"` 时失败步骤单独回滚、后续继续；结果按步返回 `ok:false`）。CLI `run` 失败会在 stderr 指明 `step N (command)`，跳过 `--out` 写盘并 exit 1；但脚本内 `file.saveAs` 已写的文件不会删除。
- **覆盖输入文件默认拒绝**：`convert`/`run` 的 `--out` 与 `--in` 相同、`export -o`/`render -o` 指向输入文件，都 exit 2；`convert`/`run` 必须显式 `--in-place`。
- **`file.saveAs` 不按扩展名转换**：`file.saveAs {path:"x.penpot"}`（MCP `save_file`）实测写出的仍是原生 FigCraft zip，`info` 报 `Penpot: manifest.json: missing ZIP member`。要 `.penpot`/`.fig`/`.svg`/`.pdf`/`.jam` 请用 `file.export {format, path}`、`figcraft-cli convert` 或 `export --format`。
- **退出码**：0 成功，1 失败（含 `diff` 发现计数不同、`design.assert` 不通过、`--strict` 发现丢失内容），2 用法错误；错误写到 stderr，输出在 stdout。
- **导出/导入有损时看 stderr 的 `note:` 行**；`.fig`/`.penpot`/XML/视频/白板有损格式可加 `--strict` 变成失败（其它格式加 `--strict` 是用法错误）。SVG/PDF/XML 遇到可见后代深度超过 256 层会直接失败以写出不完整文件；PDF `--cmyk` 是简单公式转换；`render` 大页面会压到 16384px 内。
- **文件访问沙盒**：`mcp` 必须同时给 `--automation-read-root` 和 `--automation-write-root`（存在的文件夹，可重复）；文件类子命令（`info/diff/export/convert/render/run`）也接受同名旗标；读允许在任一 root，写仅在 write root；相对路径按进程 cwd 解析，**优先用绝对路径**，避免 `..`/符号链接逃逸。沙盒内网络默认禁止，仅 `--automation-allow-server wss://…` 白名单上的 `collab.join/publish/share` 例外。
- **字体**：缺字体不会失败——文字以 fallback 绘制，`fontFamily` 仍保留为原名字；`node.set`/`create_node` 会在 `warnings` 提示，`text.fonts {family}` 返回 `[]`，`text.missingFonts` 列出缺失族。CI 一致性可加 `--no-system-fonts`（或 `FIGCRAFT_NO_SYSTEM_FONTS=1`）。0.21 起 `text.standIn`/`text.clearStandIn` 可指定替代字体。
- **`text` 修改注意**：`text.set`、`text.style` 等针对文本的 `start`/`end` 是字符区间；`type_text {id, text}` 替换整层内容。
- **别用 MCP `save_file` 当导出**；别猜 id（用 `as`/`$ref` 或 `node.find`）；别手改 `.figcraft` 内部 JSON（格式可能压缩/紧凑，优先命令）；打开 `.fig` 会重新编号 id（第三方实测），重新 inspect。

## 常见坑（摘要）

| 坑 | 现象 | 正确做法 |
| --- | --- | --- |
| auto layout 子项设 x/y | 返回 ok 但不动 | 用 gap/padding/align 或 `absolute:true` |
| `sizingH:"fill"` 无 AL 父级 | `Fill needs an auto layout parent` | 加 auto layout 或改 `fixed` |
| 在矩形上设 `gap` | `gap` is an auto layout property… | 只对 frame/component/instance 设 AL 键 |
| 文本默认 12px 黑色 | 未设样式时很小 | 显式给 `fontSize`/`fill`/`fontStyle` |
| 缺字体被静默回退 | 渲染不是目标字体 | 检查 `warnings` / `text.missingFonts` |
| `batch`/`run` 失败 | 整批回滚，可能看不到哪步 | 读 stderr 的 step 号；调试用 `onError:"continue"` |
| `save_file`/`file.saveAs` 写 `.penpot` | 实际是原生 zip，Penpot 打不开 | 用 `export`/`convert`/`file.export` |
| 相对路径 | 找不到文件（按进程 cwd） | 一律绝对路径，放在 roots 内 |
| 页面截图/导出裁切 | 页面截图裁到图层边界；frame 会裁剪溢出 | 截/导 frame；需要溢出设 `clip:false` |
| 导入 SVG 丢阴影 | `filter … isn't a shadow or blur` | 用 FigCraft 内建效果重建阴影 |
| 模板 id 写错 | `template` must be an id from `template.list` | 先 `template.list` 取精确 id |
| 递归/深层导出 | SVG/PDF/XML >256 层失败 | 用 `--node` 选内层或减少嵌套 |
| 图过大 | render 自动缩到 16384px；视频侧边 >8192 拒绝 | 降 scale/分片 |
| 打开 `.fig` 后旧 id 失效 | no such node | 重新 inspect/用名称查找 |

更完整的坑（含验证方法与 0.21 文档更新）见 `references/pitfalls.md`。

## 参考文件路由

按需读取，不要一次全读：

| 文件 | 何时读 |
| --- | --- |
| `references/cli.md` | 查 `figcraft-cli` 全部子命令/旗标/格式支持/退出码/`run` 脚本与模板示例 |
| `references/mcp-and-agent.md` | 配置 MCP（OpenCode/Claude Code）、工具/资源/Prompts 表、沙盒规则、控制协议、应用内 Agent 的区别、能力地图 |
| `references/workflows.md` | 复制已验证的脚本模板：卡片/组件变体/变量/模板/白板/原型/审计/导出/批处理/handoff |
| `references/pitfalls.md` | 踩坑清单、第三方实测经验（已对照 0.20 复核）、过时限制说明 |
| `references/commands-index.md` | 查 0.20.0 全部 716 条命令的 id、label、参数文档（按 66 个命名空间分组）；也可直接 grep |
| `references/commands.json` | 机器可读命令目录（`version`/`count`/`commands`） |
| `scripts/refresh_command_index.py` | 升级 FigCraft 后重新生成以上两份索引 |

**查单条命令的权威做法**（运行环境与本机一致）：

```powershell
& $CLI commands --filter component.addProperty
& $CLI commands --json --filter "variable."
```

## 升级后刷新索引

```powershell
python "$env:USERPROFILE\.agents\skills\figcraft\scripts\refresh_command_index.py"
# 或指定 CLI： --exe "D:\path\figcraft-cli.exe"
```

脚本运行 `figcraft-cli commands --json`，重写 `references/commands-index.md` 与 `references/commands.json`，并打印版本/命令数/命名空间数。命令参数文档很长的（如 `node.set` 4K 字符）优先用 `--filter` 在线查，避免整份索引进上下文。
