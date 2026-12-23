---
name: github-star-lists
description: >-
  整理 GitHub 星标（Star）项目的 User Lists 分组：技能被调用后先用 question 工具弹「轻量整理」或「深度整理」选择。轻量整理保留现有清单，只把归类不合理的仓库挪到已有清单的正确位置；深度整理把全部星标重新规划成新清单（新建/重命名/删旧/按需取关）。流程：备份快照 → 确认决策 → 归类 → 聊天里出审阅表 → 脚本批量写入 → 独立校验 → 汇报与回滚说明。
  Use when the user wants to reorganize, re-plan, rebuild, clean up, recategorize or audit their GitHub starred repositories' lists/groups
  (e.g. "整理 GitHub star 分组", "星标分组过时了", "重新规划 GitHub lists", "把 star 项目重新分类", "清理星标清单", "GitHub star lists 重建", "轻量整理 star 清单").
  Also use when merging/splitting existing lists, filing unlisted stars, fixing a few misclassified stars, or unstarring stale stars as part of the cleanup.
  Not for: starring/unstarring single repos as a standalone request; managing issue labels/milestones; repo bookmarks outside GitHub.
license: Apache-2.0
compatibility: Requires `gh` CLI logged in (token scopes must include `user` and `repo`) and Node.js 18+. Windows PowerShell 5.1 works; use node for JSON (do not parse big JSON with PowerShell).
metadata:
  pattern: pipeline
  domain: github-star-lists
  version: "1.1.0"
---

# GitHub 星标清单整理

两种模式，每一步都有硬门禁。**核心原则：先备份、再过目、后动手；写入前后各对一次账。**

- **轻量整理**：保留现有清单的数量/名称/描述，只把已归入清单、但归类不合理的仓库挪到已有清单里的正确位置；不建新清单、不重命名、不删旧清单、不取关；未归类的 star 不动。
- **深度整理**：把全部星标重新规划成 8~10 个新清单（新建、全量归类、写完校验后删旧清单，按需取关），也就是本技能最初做的事。

工作目录默认 `~/.cache/gh-star-lists`（下文 `<dir>`）。命令都在技能目录根下执行（或把 `scripts/` 换成技能绝对路径）。

## Step 0 — 模式选择（强制第一步）

技能被调用后**第一件事**就是用 `question` 工具弹出模式选择，只问这一个问题，不要先跑 snapshot、也不要先问分类决策：

| 选项（按此顺序） | label | 说明 |
| --- | --- | --- |
| 1 | `轻量整理 (Recommended)` | 保留现有清单，只把归类不合理的仓库挪到正确清单；不建/不删清单、不取关，改动小 |
| 2 | `深度整理` | 全部 star 重新规划分类，新建清单、全量归类、校验后删旧清单，可顺带取关；改动大，有备份可回滚 |

- 选项 1 必须是第一个、label 末尾带 `(Recommended)`（全局提问偏好）。
- 用户如果在请求里已经明确说了「轻量」或「深度」，直接进入对应分支，不再重复问。
- 选定后只走对应分支。两个分支共用 Step 1。

## Step 1 — 快照（只读，两模式共用）

```bash
node scripts/snapshot.mjs --dir <dir>
```
输出 JSON 摘要：`stars`、`lists[]`、`sumListItems`、`unlisted`、`staleListMembers`、`scopes`、`hasUserScope`。
产物：`<dir>/backup-<date>.json`（旧清单成员 + 星标全量）和 `<dir>/inventory.tsv`（`idx\tname\tlang\toldLists\tdescription`，给分类用）。
**门禁**：`stars` == `starTotalCount`；`hasUserScope` 为 true，否则回硬前置。

### 硬前置（scope）

1. 直接跑 `snapshot.mjs`：未登录时它以退出码 3 报错；不要另外先跑 `gh auth status`。
2. 看 snapshot 输出的 `scopes` / `hasUserScope`（内部读 `GET /user` 的 `x-oauth-scopes` 响应头，跨平台，不依赖 grep）。
   **必须包含 `user`**（`createUserList` / `updateUserListsForItem` / `deleteUserList` 都要求；`repo` 用于 `removeStar`）。缺了就让用户在他自己的终端执行（这是交互式设备码流程，**agent 不能代跑**）：
   ```
   gh auth refresh -h github.com -s user
   ```
   用户说"执行了"后**重新跑一遍 snapshot 复核 `hasUserScope`**，别只听口头。

---

## 轻量整理

先读懂现有分类体系：`backup-*.json` 里每个清单的 `name` / `description` + `inventory.tsv` 的 `oldLists` 列。**分类体系就是现有清单本身**——不建新清单、不重命名、不删旧清单、不取关。

### L1 — 找错配，写 moves.json

逐条检查已归入清单的星标（`oldLists` 不是 `UNLISTED`）。只挑**明显放错**的：仓库的核心用途明确属于另一个**已有**清单。跨界的、说不清的就别动（宁缺毋滥）。
写 `<dir>/moves.json`：

```json
{
  "moves": [
    { "repo": "owner/repo", "to": "📚 学习资料", "reason": "一句话原因", "from": "☕ Java / 后端" }
  ]
}
```
- `to` 必须是现有清单的**完整名称**（含 emoji，精确匹配）。
- `from` 可选，写当前清单用于防呆；多清单归一时不写或写 `"A + B"`。
- 不在任何清单里的星标（`UNLISTED`）轻量模式不动，只在输出里列出。
- 当前在**多个清单**里的仓库：给每个写一条 move（`to` 选一个最终清单），脚本会把它从所有旧清单移除、只留目标清单（归一到严格唯一）；不写 move 会校验失败并逐个报出。

### L2 — 生成并校验 plan

```bash
node scripts/light-plan.mjs --dir <dir> --moves <dir>/moves.json --md
```
- 从最新 `backup-*.json` 生成完整 `<dir>/plan.json`（与深度整理同一 schema，成员只差这几处 move），并校验每条 move（仓库已 star、在现有清单里、目标清单存在、不重复、`from` 一致等）。
- **门禁**：`status` 为 `VALID`（退出码 0）；`INVALID` 时按 stderr 的 `Problem:` 改 `moves.json` 重跑，**此时不会写出 plan.json**。
- `changes` 为 0：告诉用户没有需要调整的，**到此结束，不要跑 apply**。
- `--md` 的 `--- LIGHT REVIEW ---` 之后是可直接贴聊天的拟调整表：`仓库 | 语言 | 原清单 → 新清单 | 理由`，后面附「未归类（保持不动）」清单。

### L3 — 审阅（Gate：用户点头才能继续）

把 `LIGHT REVIEW` 整段贴到聊天里，用 `question` 工具确认「按此执行 / 调整 / 取消」。用户要改就改 `moves.json`（删掉某条或改 `to`），重跑 L2 并贴新版。**不要在用户确认前跑 apply。**

### L4 — 预演 + 执行（复用 apply.mjs）

```bash
node scripts/apply.mjs --plan <dir>/plan.json --dry-run     # 先看会做什么
node scripts/apply.mjs --plan <dir>/plan.json              # 真正执行
```
轻量 plan 的清单名与现有清单完全一致、`unstar` 为空：apply 不会新建/删除清单、不会取关，但仍会过第 3 阶段校验门禁（每清单 `totalCount` 必须 == plan）。
**门禁**：退出码 0 且 stderr 显示 `verify: ... total N | planned N` 一致。失败看退出码（2=门禁失败旧清单未动；3=缺 scope；4=API 错），失败可直接重跑（幂等）。

### L5 — 独立校验

```bash
node scripts/verify.mjs --plan <dir>/plan.json
```
- 快照摘要里 `unlisted` 为 0 时**不要**加 `--allow-inbox`；`unlisted > 0`（轻量默认不动未归类 star）时加 `--allow-inbox`。
- **门禁**：`"ok": true` 且退出码 0。有 `problems` 按单修复（比如多清单残留、过期成员，需要深度整理来清）。

### L6 — 汇报

聊天里给：改了哪几个仓库（原清单 → 新清单）、各清单数量前后、未归类 star（未动）、校验结论（引用 `stars/lists/members`）、备份路径、回滚办法。

---

## 深度整理

### 决策前置（仅深度整理；先问，别猜）

进入流水线前，先用 `question` 工具问一轮（每题第一个选项 = 推荐答案）：

| 问题 | 推荐默认 |
| --- | --- |
| 分类主轴 | 用途域为主 + 单独一个「📚 学习资料」；不用技术栈、不用「工具/参考/学习」角色 |
| 改动幅度 | 全量重建（新建全部清单、重新分配、删旧清单） |
| 清单数量 | 8~10 个，每个 15~30 个 |
| 是否严格唯一 | 严格唯一：一个仓库只进 1 个清单 |
| 执行方式 | 脚本 + 先出审阅表给用户改 |
| 旧清单处置 | `apply.mjs` 写入成功后直接删（有 backup 可回滚） |
| 取关 | 在审阅表里用 ✖️ 标 8~15 个候选，让用户勾选；存疑的用 ❓ |
| 命名 | 中文 + emoji 前缀（`🤖 Agent & Skills` 风格） |
| 审阅表交付 | 直接贴聊天（或按用户当轮要求） |

用户答完再动。跨界的仓库（如 `plantuml`、`kafka-console-ui`）= 你判一个最接近的，在 `flags` 里写备选，审阅表里显示 ⚠️。

### D1 — 分类，写 plan.json

读 `inventory.tsv`，把**每个星标**归入一个清单，写到 `<dir>/plan.json`（schema 见下）。分类时只用 `inventory.tsv` 的仓库名/语言/描述，不凭记忆。

```json
{
  "lists": [
    { "key": "agent", "name": "🤖 Agent & Skills", "desc": "agent 基建、skills 包、MCP", "repos": ["owner/repo", "..."] }
  ],
  "unstar": ["owner/repo"],
  "maybe": ["owner/repo"],
  "flags": { "owner/repo": "备选归属说明" }
}
```
- `lists[].name` 就是 GitHub 清单名（可带 emoji）；`key` 随便取，用于脚本内部映射。
- `unstar` 的仓库**不能**出现在任何 `repos` 里（先排除，脚本会报错）。
- `maybe` 可留在清单里；`flags` 是仓库名 → 备注字符串。

然后校验（这一步同时能生成审阅表）：

```bash
node scripts/plan-check.mjs --plan <dir>/plan.json --backup <dir>/backup-*.json --md
```
**门禁**：`status` 是 `VALID` 或 `VALID_WITH_WARNINGS`（退出码 0）。有问题按 stderr 改 plan.json 再跑。
`--md` 的 `--- REVIEW TABLE ---` 之后就是可直接贴聊天的审阅材料：按清单分组的表格（❓ 标在「标记」列、⚠️ 标记边界项），后面附「✖️ 取关候选」「❓ 存疑」「⚠️ 边界归属（现归 + 备注）」三节。**>35 个的清单会被 warning，应拆开。**

### D2 — 审阅（Gate：用户点头才能继续）

把审阅表整段贴到聊天里（已含各清单表 + ✖️/❓/⚠️ 三节），再用 `question` 工具问：大清单拆不拆、✖️ 取关是否执行、⚠️ 是否照现有方案、❓ 怎么处理。用户改哪条就改 `plan.json` 对应项，重跑 `plan-check.mjs --md` 直到 `VALID` / `VALID_WITH_WARNINGS` 并贴新版。**不要在用户确认前跑 apply。**

### D3 — 预演 + 执行

```bash
node scripts/apply.mjs --plan <dir>/plan.json --dry-run     # 先看会做什么
node scripts/apply.mjs --plan <dir>/plan.json              # 真正执行
```
apply 内部 6 个阶段，不允许改顺序：
1. 按 `name` 建清单（同名已存在则复用 → 幂等）
2. 每个仓库 `updateUserListsForItem(itemId, listIds=[该清单])` —— 等价于「归且仅归一个」
3. **校验门禁**：重新读每个清单 `totalCount`，必须逐项 == plan；不等则中止，**旧清单不动**
4. 删除所有不在 plan 里的旧清单（`--keep-old` 可跳过）
5. `removeStar` 执行 `unstar` 列表
6. 输出最终 JSON 报告，写 `<dir>/apply-log.json`

**门禁**：进程退出码 0 且第 3 阶段 stderr 显示 `verify: ... total N | planned N` 一致。失败时看退出码（2=门禁失败旧清单未动；3=缺 scope；4=API 错）。失败后可直接重跑（幂等）。

### D4 — 独立校验（不信 apply 自己的数字）

```bash
node scripts/verify.mjs --plan <dir>/plan.json
```
全量重读星标和所有清单，逐条核对：清单数、成员总数 == 星标总数（严格唯一+全覆盖的充要条件）、无过期成员、无重复归入、每清单与 plan 逐条一致、`unstar` 真的取关了。
**门禁**：`"ok": true` 且退出码 0。有 `problems` 就照单修复。

### D5 — 汇报

聊天里给：各清单数量表、校验结论（引用 `stars/lists/members` 三个数）、删了哪些旧清单、取关了哪些、哪些 ❓ 先保留、备份路径、回滚办法、残留脚本目录。

## Gotchas（踩过的坑）

- **`user` scope 是硬门槛**：缺它 `createUserList` 直接 `INSUFFICIENT_SCOPES`；`gh auth refresh -s user` 必须用户在真终端里做设备码确认，你代跑会卡死，且用户说"执行了"要用 snapshot 的 `hasUserScope` 复核（曾出现说执行了但 scope 没变）。
- **取关不会把仓库移出清单**：旧清单里可能挂着已经不 star 的仓库；所以新清单只放真 star 的仓库，`unstar` 仓库先从 plan 的 `repos` 里排除再取关。
- **轻量模式的硬约束**：备份里若存在过期成员（清单里有已不 star 的仓库）→ 轻量无法清，`light-plan.mjs` 直接报 `INVALID`，改用深度整理；存在多清单仓库 → 必须给每个写一条 move 归一，否则报 `INVALID` 并列出清单。轻量模式下 `apply` 的校验门禁还要求现有清单计数 == plan，所以别跳过 snapshot 直接用旧 backup。
- **`updateUserListsForItem` 是整体替换** `listIds`：传 `[唯一 id]` 就能强制「严格唯一」，也顺带把多清单归一。
- **`lists.items` 是 union**：GraphQL 里必须 `... on Repository { nameWithOwner }`，否则报 `Selections can't be made directly on unions`（脚本已处理）。
- **introspection 限制**：单个 query 里 `__type` 内省最多 2 次，否则 `INTROSPECTION_LIMIT_EXCEEDED`。
- **不要在 PowerShell 里拼 GraphQL**：引号会被吃掉、emoji 会乱码、`ConvertFrom-Json` 解析 600KB 备份会崩。一律用 `node scripts/*.mjs`（内部 `gh auth token` + `fetch`）。`moves.json` 建议用写文件工具生成；`light-plan.mjs` 容忍 UTF-8 BOM。
- **`gh api graphql -F query=@file`** 的文件必须无 BOM（PowerShell `Set-Content -Encoding utf8` 在 PS5 带 BOM，会报 `UNKNOWN_CHAR`）。
- **删旧清单不可逆**（除非有 backup）：apply 强制先过校验门禁才删；`backup-*.json` 别删。
- **`verify.mjs --allow-inbox`**：轻量模式有未归类 star（`unlisted > 0`）时必须加；深度整理默认不用（要求全部分完）。也可用于用户明确要保留未分类收件箱时。
- **Node 24 Windows 上 fetch 之后别用 `process.exit()`**：会触发 libuv `Assertion failed: !(handle->flags & UV_HANDLE_CLOSING)` 崩溃且丢掉退出码；脚本用 `throw Exit` + `process.exitCode` 退出，维护时不要改回去。
- 审阅表只在聊天里贴（用户偏好），不落盘成交付物；工作目录里的 `inventory.tsv`/`plan.json`/`moves.json` 是中间产物。

## 回滚

从 `<dir>/backup-*.json` 的 `lists` 造一份 plan（每项 `{key, name, desc, repos: items.nodes[].nameWithOwner}`，注意过滤掉里面已不 star 的成员），`unstar: []`，跑 `plan-check.mjs` → `apply.mjs` 即可重建旧清单并删除现在的清单（轻量模式下清单名相同，等于把成员关系恢复原样）；被取关的仓库用 `addStar` mutation 加回来：

```graphql
mutation($id:ID!){ addStar(input:{starrableId:$id}){ __typename } }
```

## 脚本清单

| 脚本 | 作用 | 是否写 |
| --- | --- | --- |
| `scripts/snapshot.mjs` | 拉星标+清单全量，出 backup 和 inventory.tsv | 只读 |
| `scripts/light-plan.mjs` | 轻量模式：backup + moves.json → 校验并生成 plan.json；`--md` 出变动审阅表 | 只写本地文件 |
| `scripts/plan-check.mjs` | 校验 plan.json；`--md` 出审阅表 | 只读 |
| `scripts/apply.mjs` | 建清单→归属→门禁→删旧→取关→报告；`--dry-run` 可预演（两模式共用） | 写 GitHub |
| `scripts/verify.mjs` | 全量重读并独立对账 | 只读 |

每个脚本 `--help` 有完整参数和退出码说明。API 细节见 [references/graphql-notes.md](references/graphql-notes.md)。
