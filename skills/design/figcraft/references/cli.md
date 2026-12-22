# figcraft-cli 参考

来源：官方 `docs/cli.md`（v0.21.0）+ 本机 `figcraft-cli 0.20.0 --help` 实测（2026-12-17）。

- Windows 默认路径：`C:\Program Files\ArtCraft\FigCraft\figcraft-cli.exe`
- macOS：`/Applications/FigCraft.app/Contents/MacOS/figcraft-cli`
- Linux AppImage：`FigCraft.AppImage cli <args>` 等价于 `figcraft-cli <args>`
- `--help`/`-h`/`help`/`help <subcommand>` 是旗标真源（exit 0）；`--version`/`-V` 打印版本。
- **版本差异提示**：0.21.0 的 `export` 支持 `jam`/`mp4`/`webm`，`convert` 增加 `.pdf`/`.jam` 输出；0.20.0 的 `export --format` 仅 `png|jpg|svg|webp|pdf|xml|fig|penpot`。用新格式前先确认版本。

## 通用约定

| 规则 | 说明 |
| --- | --- |
| 退出码 | `0` 成功；`1` 失败（含 `diff` 计数不同、`--strict` 有损、`design.assert` 失败）；`2` 用法错误（未知旗标、重复旗标、坏值、覆盖输入文件未加 `--in-place`、`mcp` 缺 roots 等）；信号终止为 `128+signum` |
| 输出 | 结果在 stdout，诊断/`note:`/警告在 stderr；stdout 被提前关闭（如管道 `head -1`）会安静退出 |
| 以 `-` 开头的值 | 写成 `--flag=value`，例如 `--filter=--json`；选项放在 `--` 前，`--` 之后全部按字面文件名处理 |
| 重复旗标 | 只有 `--automation-read-root`、`--automation-write-root`、`convert --library` 可重复；其它重复即用法错误 |
| 环境变量 | `FIGCRAFT_NO_SYSTEM_FONTS`（等价 `--no-system-fonts`，空串视为未设，旗标优先）；`FIGCRAFT_FONT_STAND_INS="SF Pro=Pretendard,Inter;Menlo=JetBrains Mono"`（0.21 文档）；`FIGCRAFT_SERVER_KEY`（`plugin publish --key`，值不会打印）；`FIGCRAFT_CLI`（本技能刷新脚本使用） |
| 覆盖保护 | `convert`/`run`：`--out` 与 `--in` 相同 → exit 2，需 `--in-place`；`--in-place` 配不同输出也是用法错误。`export -o`/`render -o` 指向输入文件 → exit 2。`connect publish` 按设计改写设计文件 |
| 字体 | CLI 用内置字体 + 已安装系统字体（首次排文本时索引一次）；`--no-system-fonts` 或 `FIGCRAFT_NO_SYSTEM_FONTS=1` 只用内置字体（CI 可复现） |
| 无窗口 | `info`/`diff`/`export`/`convert`/`render`/`run`/`commands`/`perf` 都不需要打开应用窗口，也不需要应用在运行 |

## 子命令

### `info <file> [--json]`

查看文档概况：页数、节点数、顶层 frame（id/type/name/尺寸）、样式/变量/图片计数；`--json` 字段包括 `file,name,pages,nodes,styles,variables,images,missingFonts,notes` 及每页 `frames/topLevel`。损坏修复与导入时丢弃的内容以 `note:` 行写 stderr（`--json` 进 `notes`）；缺失字体列在 `missingFonts [{family, layers, shownIn}]`。

输入文件支持：`.figcraft`、`.json`（FigCraft JSON 或 Figma REST API `GET /v1/files/:key` 响应；图片从同目录 `images/<imageRef>.png|jpg` 读取，否则占位）、`.fig`（尽力导入，`info` 列出未导入内容）、`.sketch`、`.xd`、`.penpot`、`.svg`、图片、相机 RAW。

```powershell
figcraft-cli info app.figcraft --json
```

### `diff <a> <b> [--json]`

按类别比较两个文件计数：图层（含按类型）、fills、strokes、effects、layout grids、auto layout、export settings、prototype interactions/flows、variable bindings、style links、styles、variables、collections、modes、images、comments。计数不同则 **exit 1**；相同输出 `same counts`。`--json` 含 `a`、`b` 的 counts + loader notes、`same`、`changed {kind: {a,b}}`。

用途：round-trip CI 检查（`convert a.fig out.fig && diff a.fig out.fig`）。注意：**计数相等不代表内容完全一致**，只能发现丢/增了什么类别。

### `export <file> -o <out> …`

```text
figcraft-cli export <file> -o <out>
  [--format png|jpg|svg|webp|pdf|xml|fig|jam|penpot|mp4|webm]
  [--scale N] [--page NAME] [--node ID|NAME]
  [--bleed LENGTH] [--crop-marks] [--bleed-marks] [--cmyk] [--output-intent]
  [--vd-compat bestEffort|exact|ignore] [--strict]
  [--layout flat|flutter|ios|android]
  [--no-system-fonts] [--automation-read-root DIR]… [--automation-write-root DIR]…
```

**输出路径规则**

- `-o` 是**文件夹**：为所选页的每个顶层 frame 各写一个文件（按 frame 名，如 `Home.png`；无 frame 则每个顶层图层一个）。非法字符 `/\:*?"<>|` 与控制字符替换为 `_`，首尾空格和点去掉，Windows 设备名（`CON` 等）前加 `_`，名称限 100 字符/200 UTF-8 字节；重名追加 ` 2`、` 3`…。`--node` 时写一个以该图层命名的文件。
- `-o` 带**图片扩展名**：写一个文件——页面合成图，或配合 `--node` 的单层图。
- 格式优先级：`--format` → `<out>` 扩展名 → `png`。`--scale` 默认 1，范围 (0, 64]（`2`/`2x` 可写）。`--page` 默认第一个非 divider 页（名字以 `-` 开头的空页视为 divider）。`.fig`/`.jam`/`.penpot` 总是导出整个文档并忽略 `--page`。
- `--node` 可为任意页图层 id（`12`/`0:12`）或名称（先所选页精确匹配，再全文档精确，再所选页忽略大小写子串首个匹配）。

**格式要点**

| 格式 | 说明 |
| --- | --- |
| `png`/`jpg`/`webp` | 位图；`--scale` 生效 |
| `svg` | 矢量；文本/描边等选项见 MCP `export`（CLI 暴露基础项） |
| `pdf` | 无 `--node` 时每顶层 frame 一页（按阅读顺序，页面尺寸= frame 点数）；形状/文本/渐变保持矢量、文本可选可点链接、阴影模糊为位图；有 frame 的页面每 frame 一页，无 frame 则整页一页 |
| `xml` | Android Vector Drawable；`--vd-compat bestEffort|exact|ignore`（默认 bestEffort 近似并给 note，exact 省略并给 note，ignore 不提示地丢弃某些特性） |
| `fig` | 整个文件 → `.fig`（实验性，尽力而为；未包含内容以 `note:` 行列出） |
| `jam` | 白板（board）→ FigJam 文件（实验性，0.21；设计文件会被拒绝，应导出 `.fig`；无法表达的对象降级为普通图层并有 note，`--strict` 会拒绝） |
| `penpot` | 整个文件 → Penpot 2.x 归档（`manifest.json` + 每文件/页/形状 JSON；页面、frame、组、形状、布尔、文本、填充描边阴影模糊、flex/grid、组件变体、tokens、原型交互）；不能表示的在 note 列出 |
| `mp4` / `webm` | 页面 Motion 时间线 → H.264 MP4 / VP9 WebM（0.21）；含页面音轨（MP4=AAC、WebM=Opus）；无动画、>3600 帧、总像素 >20 亿、单边 >8192px 会被拒绝；桌面端后台线程导出 |

**PDF 印刷选项**

- `--bleed <LENGTH>`：points 或带单位（`3mm`、`0.125in`、`9pt`），最大 2in；把页面扩大 bleed 并显示 frame 边缘外内容。
- `--crop-marks`、`--bleed-marks`：在 bleed 外画细线标记；同时设置 MediaBox/BleedBox/TrimBox。
- `--cmyk`：CMYK（含图片），简单公式 `K = 1 − max(R,G,B)` 等，DeviceCMYK。
- `--output-intent`：隐含 `--cmyk`，写入 FigCraft 自带转换 ICC profile 作为 output intent（描述转换而非印厂，仍需按印厂 profile 打样）。

**`--strict`**：仅对会报告丢失/改变的格式有效：`fig`、`jam`、`penpot`、`xml`、`mp4`、`webm`（0.21 文档）。任何丢失/改变 → 不写/不替换目标，exit 1，原因写一行 `error:`；文件夹中任一文件有损则整个 drawable 文件夹都不写。对其它格式或 `xml --vd-compat ignore` 使用 `--strict` 是用法错误（exit 2）。注意：只检查写出端报告，不检查输入导入时丢了什么。

**`--layout flat|flutter|ios|android`**（0.21；0.20.0 已实测可用）

- 把图层/`--node` 按应用工程目录结构导出 PNG，名称转 lower snake case（`Home Icon` → `home_icon`）：
  - `flutter`：`name.png`、`2.0x/name.png`、`3.0x/name.png`
  - `ios`：`name.imageset/` 下 `name.png`、`name@2x.png`、`name@3x.png`、`Contents.json`
  - `android`：`drawable-mdpi/`…`drawable-xxxhdpi/`（1x/1.5x/2x/3x/4x）
  - `flat`（默认）：普通导出
- `<out>` 必须是文件夹（图片/`.fig`/`.jam`/`.penpot` 名 → 用法错误），不能同时给 `--format`/`--scale`。一次最多 1000 个文件，超出报错 exit 1。等价 `file.exportLayers {layout}`。

**深层限制**：SVG/PDF/XML 导出若导出根之下可见后代超过 256 层，直接报错且保留原目标文件不写不完整文件；用 `--node` 选内层或减少嵌套。

```powershell
figcraft-cli export app.figcraft -o exports/ --scale 2
figcraft-cli export app.figcraft -o hero.svg --node "Hero"
figcraft-cli export app.figcraft -o screens.pdf --page "Screens"
figcraft-cli export app.figcraft -o poster.pdf --node "Poster" --bleed 3mm --crop-marks --cmyk
figcraft-cli export app.figcraft -o icons/ --layout ios
figcraft-cli export retro.figcraft -o retro.jam
figcraft-cli export promo.figcraft --page Intro -o intro.mp4 --scale 2
```

### `convert <in> <out> [--in-place] [--strict] [--library <path>]…`

按扩展名转换。

- **输入**：`.figcraft`、`.json`（FigCraft 或 REST JSON）、`.fig`、`.sketch`（48+）、`.xd`、`.penpot`（2.x）、`.svg`（导入为可编辑 frame；未导入项以 note 列出）、`.png/.jpg/.webp/.gif/.tif/.bmp`（作为图片图层）、相机 RAW（`.rw2/.cr2/.cr3/.nef/.arw/.raf/.orf/.dng` 等，按机内白平衡+中性曲线显影为图片图层；只保留显影后的图，不保留 RAW）。
- **输出**：`.figcraft`、`.json`（FigCraft JSON 美化输出）、`.svg`、`.png/.jpg/.webp`（当前页 1x 含背景渲染）、`.pdf`（当前页 frame 每 frame 一页，0.21）、`.fig`、`.jam`（board，0.21）、`.penpot`。
- `--strict`：对 `.fig`/`.jam`/`.penpot` 输出，有丢失/改变则失败不写；对 `.figcraft` 输出（全保留）或其它输出是用法错误（除非给了 `--library`）。
- `--library <path>`（可重复）：给 REST JSON 导入链接组件库：把每个 `.figcraft` 库启用（等价 `library.add`），再 `library.relink` 把匹配 key 的 frame 变成库组件实例；stderr 打印 `library: linked N frame(s), M unlinked`。库不可读 → exit 2 不写；`--strict` 时仍有未链接 frame → exit 1 不写；`<out>` 不能是某个 `--library` 文件（即使 `--in-place`）。

### `render <file> -o <out.png> [--scale N] [--page NAME]`

把**整页**（含页面背景）渲染为 png/jpg/webp。`--page` 规则同 `export`。超大页面自动缩到 16384px 内。实测 `--scale 2` 对 320×200 页面输出 640×400。

### `run <script.json|script.jsonl> [--in FILE] [--out FILE] [--in-place] [--strict]`

在无头会话（新文档或 `--in` 打开的文件）里按序执行命令；**整个脚本的文档修改合成一个 undo step**。每步 stdout 输出一行 JSON，脚本结束后统一打印（不会包含被后续步骤撤回的中间状态）：

```json
{"command":"frame.create","ok":true,"result":{"id":2},"step":0}
```

**脚本格式**：JSON 数组 `[{"command": id, "params": {...}}]`、对象 `{"commands":[...]}`、或 JSON Lines（每行一步；空行和 `//` 注释行跳过）。步骤键只允许 `command`、`params`、`as`（多写或写了命令文档不接受的参数会失败并点名）。`ids`/`id` 总是被接受。

**引用**：步骤用 `"as":"card"` 命名，后续任意位置写 `{"$ref":"card"}` 会被替换成该步结果里的 `id`；`{"$step": n}` 按 0 起始位置引用。`"field"` 取其它字段或斜杠路径（列表用 0 起始下标）：

```json
{"$ref": "copy", "field": "ids/0"}
```

`edit.duplicate {map:true}` 返回 `map`（原 id 字符串 → 副本 id，含所有后代）；复制卡片内某层用 `{"$ref":"copy","field":"map/6"}`。同一批里 `as` 重名、引用未来步骤/不存在名字、`field` 结果没有该字段等会导致整批失败回滚（错误点名具体步骤/路径）。

**失败处理**：顶层步骤失败时，CLI 只打印该步的一行（`ok:false`、`error`、`rolledBack:true`），stderr 打印 `error: step N (command) failed: …` 和 `the script's document changes were rolled back`，跳过 `--out` 写盘并 exit 1；但**之前步骤里 `file.saveAs` 等已经写出的文件会留在磁盘上**。若想跳过失败继续：把一组步骤放进 `command.batch` 并设 `"onError":"continue"`（失败步骤单独回滚，结果变成每步一个对象）。

**其它**：`--out` 按扩展名保存（同 `convert`）；`--strict` 在 `--out` 为 `.fig`/`.penpot`/`.figcraft` 时有损则打印结果行但不写文件并 exit 1。脚本可先用 `file.newFromTemplate {template}`：先 `template.list` 拿精确 id（0.20 实测 id：`mobile-app`、`landing-page`、`dashboard`、`design-system`、`wireframe-kit`、`social-posts`、`slides`、`icon-set`）。

```json
[
  {"command": "frame.create", "params": {"preset": "iPhone 16", "x": 0, "y": 0, "name": "Home"}},
  {"command": "node.create", "params": {"type": "text", "parent": 2, "x": 24, "y": 64, "text": "Welcome", "props": {"fontSize": 32}}},
  {"command": "layout.add", "params": {"ids": [2], "direction": "vertical"}}
]
```

> 新文档第一页 id=1，所以首个图层 id=2。也可以不靠这个约定，用 `"as"` + `$ref`。

### `--automation-read-root DIR` / `--automation-write-root DIR`

`info/diff/export/convert/render/run` 与 `mcp` 共用。每个旗标可重复，**文件夹必须已存在**。读：在任一 read 或 write root 内；写：只在 write root 内；其余一律拒绝（`automation path rejected: …`）。不给任何 root 时按启动用户权限读写。路径解析：相对路径按进程 cwd 转绝对，再解析链接；不存在的文件解析其最近的已存在父目录；`..` 逃逸、设备名（`CON`/`NUL`/`COM1`）、ADS（`a.png:x`）、UNC/设备路径（除非 root 在同一 share）等会被拒。相对路径不确定性高，**优先绝对路径**。

```powershell
figcraft-cli render in/doc.figcraft -o out/ok.png --automation-read-root in --automation-write-root out
```

### `commands [--json] [--filter TEXT]`

列出全部引擎命令及 label、快捷键、undoable 标记、参数文档；`--json` 输出数组 `[{id,label,menu,params,shortcut,undoable}]`（0.20 实测 716 条 / 66 命名空间）。`--filter` 只在 id/label/参数文本中做子串筛选（不是正则）。权威命令表永远以运行时的本命令为准。

### `mcp [OPTIONS]`

stdio MCP 服务器。三种后端：打开窗口（默认，需在应用里允许 AI agents）、`--headless`（进程内无窗口会话）、`--attach PORT`（已弃用，驱动 `figcraft --control PORT` 的窗口）。关键旗标：

- `--headless`：永远不用打开窗口；要求 `--automation-read-root` 与 `--automation-write-root`。
- `--when-closed launch|headless|error`：允许 AI agents 使用窗口但应用未开时的行为（不设则用应用设置，默认启动应用）。
- `--attach <PORT>`：已弃用；不接受 automation roots（由被附加的应用负责沙盒）；`--timeout SECONDS` 1–600 默认 60。
- `--automation-read-root` / `--automation-write-root`：可重复、必须存在；非 `--attach` 模式两者都必填。
- `--automation-allow-server URL`：允许受限会话向指定 `ws://`/`wss://` 服务器（不带 query/key）发布或加入 `collab.join/publish/share`；可重复。
- `--no-system-fonts`：CI 一致渲染。

详见 `references/mcp-and-agent.md` 与官方 `docs/mcp.md`。

### `plugin publish <folder> --server ws://host:port/[?key=KEY] [--key KEY]`

把插件文件夹（`figcraft-plugin.json`、`main` 指向模块、可选 `assets/`）作为新版本发布到 `figcraft-server` 的插件目录；打印名称、版本、体积、SHA-256。key 推荐走 `FIGCRAFT_SERVER_KEY` 环境变量（不进 shell 历史和进程列表，永不打印）；bundle 发送前与服务器端都会校验。

### `connect publish <file.figcraft> [--mappings FILE] [--dry-run]`

把代码仓库的组件映射（默认当前目录 `figcraft.connect.json`，由 Dev Mode 的 Export code connections 或 `codeConnect.export` 产生）写回设计文件：每个 link 把同名组件/组件集按语言连到代码组件并替换旧 link；文件原子保存（写出整个或不变），带版本历史。对不上的 link（无同名组件、坏模板、坏语言）打印 warning 并跳过；**一个都没连上则不保存并 exit 1**。`--dry-run` 只报告不保存。支持 automation roots。放在仓库里可在 CI 运行：

```powershell
figcraft-cli connect publish ../design/ui.figcraft --mappings figcraft.connect.json
```

### `perf [--layers N[,N...]] [--instances N[,N...]]`

用合成文档做基准（默认 `1000,10000` 层；层数钳制 10–2,000,000，>100,000 封顶）并输出 Markdown 表：构建/规范化、保存/加载、1440×900 渲染、hit test/hover、单层编辑、undo/redo、拖拽预览、`document.inspect`、全选移动等。`--instances`（默认 2000，`0` 跳过）测组件事务（约 300 组件、变量、样式、四层嵌套、带覆盖的实例）。用 release 构建才有意义。

## 桌面应用自身命令行

`figcraft [--control PORT] [--fresh] [files…] [figcraft://join?…]`

- 打开给定文件/邀请链接，并恢复上次会话的窗口和标签（除非 Preferences ▸ Start on Home screen）；`--fresh` 本次不恢复（`session.restore` 仍可恢复），启动时按住 Shift 同效（Wayland 无法检测）。
- `--control PORT`：开控制通道（仅 127.0.0.1，每启动一个 token），供 `mcp --attach` 或脚本用；可同时带 `--automation-read-root` / `--automation-write-root` / `--automation-allow-server`。

## 格式支持矩阵（v0.21.0 文档）

| 方向 | 格式 |
| --- | --- |
| 导入/读取 | `.figcraft`、`.json`（FigCraft 或 Figma REST API 文件 JSON）、`.fig`（best effort）、`.jam`（FigJam，best effort，0.21 文档）、`.sketch`（48+，best effort）、`.xd`（Adobe XD，best effort）、`.penpot`（2.x，best effort）、`.svg`（可编辑 frame）、`.png/.jpg/.webp/.gif/.tif/.bmp`（图片图层）、相机 RAW（桌面） |
| 导出/写出 | `.figcraft`、`.json`、`.svg`、`.png/.jpg/.webp`、`.pdf`（0.21 `convert` 可输出；0.20 CLI `export` 可输出）、`.xml`（Android Vector Drawable，仅 `export`）、`.fig`、`.jam`（0.21）、`.penpot`、`.mp4`/`.webm`（仅 `export`，0.21） |
| 不支持（重要） | PDF 导入；Figma JS 插件；生成式图像；`.fig` 仅为尽力导入导出（无真实 Figma 文件验证） |

`export` 的额外导出选项（JPG 质量、PNG/JPG/WebP 的 ICC/colorProfile、SVG 文本转曲/ID/描边简化等）在 CLI 没有全部旗标，用 MCP `export` 或 `file.export` 命令。
