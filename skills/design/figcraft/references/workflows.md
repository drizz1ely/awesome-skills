# FigCraft 工作流配方

本文件所有配方都在 **Windows + figcraft-cli 0.20.0** 上实际跑通（2026-12-17），输出尺寸/返回值按实测记录。命令目录以运行时 `figcraft-cli commands --json` 为准；0.21 新增命令见 `pitfalls.md` 的版本差异一节。

运行方式：

```powershell
$CLI = "C:\Program Files\ArtCraft\FigCraft\figcraft-cli.exe"
& $CLI run recipe.json --out out.figcraft
```

脚本可写成 JSON 数组、`{"commands":[...]}` 或 JSON Lines；每步用 `"as"` 命名，后续用 `{"$ref":"名字"}` 引用，避免猜 id。整脚本的文档修改合成一个 undo step，失败整批回滚。

## 1. 卡片：auto layout + 文本 + 色块

实测输出：`info` 显示 1 页 / 4 节点 / 1 个顶层 frame `Card 320×200`；`render --scale 2` 得到 640×400 PNG；`export -o 文件夹` 得到 `Card.png`。

```json
[
  {"command": "node.create", "as": "card", "params": {
    "type": "frame", "name": "Card", "x": 100, "y": 100, "width": 320, "height": 200,
    "props": {"layout": {"mode": "vertical"}, "gap": 12, "padding": 24,
              "fill": "#FFFFFF", "cornerRadius": 16}}},
  {"command": "node.create", "params": {
    "type": "text", "parent": {"$ref": "card"}, "text": "Ada Lovelace",
    "props": {"fontSize": 24, "fontStyle": "Bold", "fill": "#111111"}}},
  {"command": "node.create", "params": {
    "type": "rectangle", "parent": {"$ref": "card"}, "name": "Swatch",
    "width": 48, "height": 24, "props": {"fill": "#7048E8", "cornerRadius": 6}}}
]
```

要点：

- 子项在 auto layout 里由 `gap`/`padding`/`mainAlign`/`crossAlign` 定位，**不要设 x/y**（设了返回 ok 但不移动）。
- 文本不设样式时是 Inter Regular 12px 黑色、宽高 hug；这里显式给了 24px/Bold。
- 需要子项横向撑满：在 auto layout 父级下给子项 `"sizingH": "fill"`；没有 auto layout 父级会报 `Fill needs an auto layout parent`。

## 2. 组件、变体、属性、实例

实测（0.20.0）：

- `component.combineVariants {ids:[a,b]}` 返回新组件集 id；集名取**第一个组件名**（本例 `Button`），第一个组件被改名为 `Property 1=Default`，第二个保留 `State=Hover`。
- 组件集自动带 20px 内边距（绝对边界从 `x:-20, y:-20` 开始）和紫色虚线框；需要正式名称就 `node.set {ids:[set], props:{name:"Button / State"}}`。
- 实例 `mainComponentName` 是变体名（`Property 1=Default`），实例名是组件集名（`Button`）。
- 文本属性覆盖生效：实例内文本从 `Button` 变为 `Buy now`。

```json
[
  {"command": "node.create", "as": "a", "params": {
    "type": "component", "name": "Button", "x": 0, "y": 0, "width": 120, "height": 40,
    "props": {"fill": "#333333", "cornerRadius": 8}}},
  {"command": "node.create", "as": "b", "params": {
    "type": "component", "name": "State=Hover", "x": 160, "y": 0, "width": 120, "height": 40,
    "props": {"fill": "#555555", "cornerRadius": 8}}},
  {"command": "component.combineVariants", "as": "set", "params": {"ids": [{"$ref": "a"}, {"$ref": "b"}]}},
  {"command": "node.set", "params": {"ids": [{"$ref": "set"}], "props": {"name": "Button / State"}}},

  {"command": "node.create", "as": "comp", "params": {
    "type": "component", "name": "Btn", "x": 0, "y": 200, "width": 160, "height": 48,
    "props": {"fill": "#3366FF", "cornerRadius": 10}}},
  {"command": "node.create", "as": "label", "params": {
    "type": "text", "parent": {"$ref": "comp"}, "text": "Button", "x": 20, "y": 14,
    "props": {"fontSize": 16, "fill": "#FFFFFF"}}},
  {"command": "component.addProperty", "params": {
    "id": {"$ref": "comp"}, "name": "label", "type": "text", "layer": {"$ref": "label"}}},
  {"command": "instance.create", "as": "inst", "params": {
    "component": {"$ref": "comp"}, "x": 220, "y": 200}},
  {"command": "instance.setProperties", "params": {
    "ids": [{"$ref": "inst"}], "properties": {"label": "Buy now"}}},
  {"command": "node.get", "params": {"id": {"$ref": "inst"}}}
]
```

变体命名约定：主组件名写 `State=Default` / `State=Hover` 这类 `属性=值`，`combineVariants` 才能识别属性；没有 `=` 的组件会被改名为 `Property 1=Default`。属性类型可用 `boolean|text|instanceSwap|variant|slot`；绑定用 `component.bindProperty {layer, property, field}`。

## 3. 变量与 Light/Dark 模式

实测：`variable.createCollection {modes:["Light","Dark"]}` 返回 `VariableCollectionId:1`；`variable.create` 返回 `VariableID:1`；节点 fill 绑 `{"$var": {"$ref":"bg"}}` 后 `boundVariables.fill = VariableID:1`；`variable.setMode {collection, mode:"Dark"}` 后同一节点解析为 `#111111`，并记录 `variableModes`。

```json
[
  {"command": "variable.createCollection", "as": "col", "params": {"name": "Theme", "modes": ["Light", "Dark"]}},
  {"command": "variable.create", "as": "bg", "params": {
    "collection": {"$ref": "col"}, "name": "bg", "type": "color",
    "values": {"Light": "#FFFFFF", "Dark": "#111111"}}},
  {"command": "node.create", "as": "rect", "params": {
    "type": "rectangle", "name": "Surface", "width": 200, "height": 120,
    "props": {"fill": {"$var": {"$ref": "bg"}}}}},
  {"command": "variable.setMode", "params": {"mode": "Dark", "collection": {"$ref": "col"}}},
  {"command": "node.get", "params": {"id": {"$ref": "rect"}}}
]
```

- 节点 `props` 里只有 `fill`/`stroke` 支持 `$var`；其它字段（间距、圆角、字号等）用 `variable.bind`。
- `variable.list` 返回集合、模式 id 与每个模式的值；模式 id 形如 `VariableCollectionId:1/mode2`，跨文件不要硬编码。
- 样式同理：`style.create` → `style.apply`，节点上记录 `styleLinks`。

## 4. 从模板开始

`template.list`（0.20.0 实测 8 个精确 id）：

| id | 名称 | 用途 |
| --- | --- | --- |
| `mobile-app` | Mobile app | 4 屏 trail 应用 + 组件 + 原型流 |
| `landing-page` | Landing page | 1440 宽响应式产品页 |
| `dashboard` | Dashboard | 1440×960 图表/表格分析页 |
| `design-system` | Design system starter | 2 页：颜色/文本样式、Light/Dark 变量、按钮输入卡片 |
| `wireframe-kit` | Wireframe kit | 灰度组件 + 2 个示例屏 |
| `social-posts` | Social posts | 社交图 |
| `slides` | Slides | 演示稿 |
| `icon-set` | Icon set | 图标集 |

```json
[
  {"command": "file.newFromTemplate", "params": {"template": "dashboard"}},
  {"command": "node.find", "params": {"limit": 5}}
]
```

实测 `dashboard` 模板生成 185 个节点，`node.find {limit:5}` 返回前 5 个 id。模板 id 必须精确，否则报 `` `template` must be an id from `template.list` ``。

## 5. 白板（board）

```json
[
  {"command": "file.newBoard", "params": {"name": "Brainstorm"}},
  {"command": "board.sticky", "as": "a", "params": {"x": 100, "y": 100, "text": "Idea A"}},
  {"command": "board.sticky", "as": "b", "params": {"x": 320, "y": 100, "text": "Idea B", "color": "blue"}},
  {"command": "board.connector", "params": {"from": {"$ref": "a"}, "to": {"$ref": "b"}, "label": "leads to"}},
  {"command": "board.shape", "params": {"shape": "diamond", "x": 220, "y": 260, "text": "Ship?"}}
]
```

实测：`file.newBoard` 返回 `{index:1, kind:"board"}`；`board.sticky` 返回 `{id, text}`（文本是独立子层 id）；`board.connector` 返回 `{id, label}`。白板命令 0.20 有 31 条（0.21 文档到 48 条，含 `board.mermaid`）。

## 6. 原型跳转

```json
[
  {"command": "node.create", "as": "home", "params": {
    "type": "frame", "name": "Home", "x": 0, "y": 0, "width": 390, "height": 844,
    "props": {"fill": "#FFFFFF"}}},
  {"command": "node.create", "as": "detail", "params": {
    "type": "frame", "name": "Detail", "x": 460, "y": 0, "width": 390, "height": 844,
    "props": {"fill": "#FFFFFF"}}},
  {"command": "node.create", "as": "cta", "params": {
    "type": "rectangle", "name": "CTA", "parent": {"$ref": "home"},
    "x": 24, "y": 740, "width": 342, "height": 56,
    "props": {"fill": "#3366FF", "cornerRadius": 12}}},
  {"command": "proto.interaction.add", "params": {
    "id": {"$ref": "cta"},
    "trigger": {"type": "onClick"},
    "action": {"type": "navigate", "dest": {"$ref": "detail"}}}}
]
```

实测返回 `{index:0}`。`trigger` 支持 `onClick|onHover|onPress|onDrag|mouseEnter|mouseLeave|mouseDown|mouseUp|afterDelay {ms}|keyPress {key}`；`action` 还支持 `back`、`scrollTo`、`openOverlay`、`closeOverlay`、`openUrl`、`changeTo`、`setVariable`、`setVariableMode`、`conditional`。多屏流程可用 `proto.flow.add`/`proto.present` 演示。

## 7. 设计审计与代码读取

实测（0.20.0）：

- `design.audit {scope:"page"}` 返回 `score`、`counts{high,medium,low}`、`findings[]`（rule/message/node/path/severity/fixable/suggestion）、`limit`、`truncated`、`unchecked`。示例中标题 700 字重被报 `type.weight`（low），`suggestion.fontWeight=600`，`score` 仍为 100。
- `inspect.code {id, language:"css"}` 返回可直接用的 CSS（flex/gap/padding/radius/background）。
- `inspect.properties {ids}` 返回 Design 面板式分组（Layout/Typography/Fills）。

```json
[
  {"command": "design.audit", "params": {"scope": "page"}},
  {"command": "design.assert", "params": {"scope": "page", "minScore": 90}},
  {"command": "inspect.code", "params": {"id": 2, "language": "css"}},
  {"command": "inspect.properties", "params": {"ids": [2]}}
]
```

`inspect.code` 语言（0.20.0）：`css|html|react|leptos|vue|tailwind|swiftui|compose|arkui|flutter|uno|raw`（默认 `css`；`raw` 取组件的 code connect 模板）。`design.rules` 列出全部规则与 3 个预设（`recommended|strict|accessibility`）；`design.fix` 可自动修 `fixable:true` 的问题。CI 用 `design.assert`，失败 exit 1。

## 8. 导出流水线（CLI）

实测命令与结果：

```powershell
& $CLI render out\t8.figcraft -o out\t8_render.png --scale 2        # 640×400
& $CLI export out\t8.figcraft -o out\t8_frames                      # out\t8_frames\Card.png
& $CLI export out\t8.figcraft -o out\t8.pdf --format pdf            # 单文件
& $CLI export out\t8.figcraft -o out\t8.svg --format svg --node Card
& $CLI convert out\t8.figcraft out\t8_conv.penpot
& $CLI diff out\t8.figcraft out\t8.figcraft --json                  # same:true
```

- `-o` 是文件夹 → 每个顶层 frame 一个文件；`-o` 带图片扩展名 → 单文件（页面合成图，或 `--node` 单层图）。
- `--node` 接受 id（`12`/`0:12`）或名称；名称先精确匹配，再全文档精确，再忽略大小写子串。
- 应用工程目录导出：`export ... -o icons/ --layout ios|android|flutter`。实测 ios 生成 `card.imageset/{Contents.json,card.png,card@2x.png,card@3x.png}`，android 生成 `drawable-mdpi…xxxhdpi/card.png`，flutter 生成 `card.png` + `2.0x/`、`3.0x/`。
- PDF 印刷：`--bleed 3mm --crop-marks --cmyk`；CMYK 是简单公式转换，正式印刷仍需按印厂 profile 打样。
- 有损格式加 `--strict`（`.fig`/`.penpot`/`.xml`，0.21 还有 `.jam`/`.mp4`/`.webm`）→ 有丢失就不写文件、exit 1。

## 9. MCP 会话（推荐给编码 agent）

启动（headless）：

```powershell
& $CLI mcp --headless --automation-read-root C:\work\design --automation-write-root C:\work\design\out
```

一次典型会话：

1. `open_file {path:"C:\\work\\design\\app.figcraft"}` → 看 `summary`/`warnings`。
2. `design_context {scope:"page"}` 或 `inspect_document {outline:true, depth:2}` 读结构与显式属性。
3. `batch {commands:[…]}` 批量改；失败用 `onError:"continue"` 定位步骤。
4. `get_node` / `inspect.properties` 核对数值；`screenshot {ids:[frame]}` 看像素。
5. `compare_design {image:"C:\\work\\shot.png", id:frame}` 做设计↔代码视觉对比（本地比较，不上传）。
6. `export {ids:[frame], format:"png", path:"C:\\work\\design\\out\\home.png"}`；`export_assets {ids, dir}` 按内容哈希导出图片/矢量/带导出设置的图层。
7. `save_file {path:"C:\\work\\design\\app.figcraft"}` 保存原生文件（不是格式导出器）。

工具全集与参数见 `mcp-and-agent.md`；0.20.0 实测 25 个工具、8 个 prompts、3 个 resources + 2 个 templates。

## 10. 设计 → 代码 handoff

1. `inspect.code {id, language:"react"}` 取单组件代码；`inspect.componentCode` 可指定组件与框架。
2. `export_assets {ids, dir:"C:\\repo\\assets"}` 导出图片原始字节、SVG、带导出设置的图层；文件名是 SHA-256 前 16 位，`adjustments` 列出代码要补的滤镜/裁剪/旋转/透明度。
3. `component_mappings {root:"C:\\repo"}` 读仓库里设计组件→代码组件的映射；`sync_mappings {direction:"export", path}` 写回 `figcraft.connect.json`。
4. 反向写回设计文件：`figcraft-cli connect publish app.figcraft --mappings figcraft.connect.json`（`--dry-run` 只报告）；一个 link 都没连上会 exit 1 且不保存。

## 11. 调试：定位失败步骤

- CLI `run` 失败：stderr 打印 `error: step N (command) failed: …` 和回滚提示；stdout 只留失败步骤一行（`ok:false, rolledBack:true`）。
- MCP `batch` 默认整批回滚，只报问题（如 `no such node 999`）不报步骤号；调试时设 `"onError":"continue"`，返回每步 `{step, command, ok, result|error}`，失败步骤单独回滚、后续继续。
- 查询命令参数：`figcraft-cli commands --filter <id>`；`figcraft-cli commands --json` 是机器可读全集（0.20.0 为 716 条）。

## 12. CI 回归

```powershell
& $CLI convert before.figcraft after.figcraft
& $CLI diff before.figcraft after.figcraft --json   # 计数不同 → exit 1
& $CLI export after.figcraft -o shots/ --strict
& $CLI run audit.json --in after.figcraft --out checked.figcraft
```

`diff` 只比较各类别计数，**计数相等不代表内容完全一致**；它擅长发现保存/转换丢了哪类东西。视觉回归用 `render` + 图像对比，或 MCP `compare_design`。`--strict` 只检查写出端报告，不检查导入时丢了什么。
