# product-from-zero

从 0 到 1 构建新产品或新模块的 Agent Skill。核心是六道闸门：

**需求冻结 → 三份文档 → UI 签字 → 垂直切片 → 分阶段实现 → 验收交付**

只用于 0→1。已有项目的迭代、优化、重构、修 bug 属于 1→2，不要用这个 skill。

## 目录结构

```
product-from-zero/
├── SKILL.md                    # 入口：准入检查、闸门摘要、执行协议
├── references/
│   ├── gates-personal.md       # 个人版六道闸门（默认）
│   ├── gates-full.md           # 发布版七道闸门
│   ├── gate-checklists.md      # 每道闸门的检查清单
│   └── prompt-templates.md     # 12 个交互模板
├── assets/                     # 文档模板（SPEC/PRD/ARCH/DESIGN/TASKS/...）
└── scripts/
    └── scaffold_docs.py        # 一键创建 docs/ 与 AGENTS.md
```

## 项目产出目录

所有产出放 `docs/`，扁平存放；阶段进度由 `docs/PROJECT_STATE.md` 记录。

```
<项目根>/
├── AGENTS.md                    # 运行时入口（例外，放根目录）
├── src/                         # G5 代码
└── docs/
    ├── SPEC.md                  # 个人版：需求 + 技术 + 验收
    ├── PRD.md                   # 发布版
    ├── ARCHITECTURE.md          # 发布版
    ├── DESIGN.md
    ├── TASKS.md
    ├── RUN.md
    ├── PROJECT_STATE.md
    ├── BACKLOG.md
    ├── CHANGELOG.md
    ├── BRIEF.md                 # 仅发布版
    ├── CODING.md
    ├── ACCEPTANCE.md
    └── prototype/               # .figcraft 源 + 评审 HTML + 预览 PNG
```

## 安装到 Claude Code

把整个 `product-from-zero` 目录复制到用户级 skills 目录：

```bash
cp -r ./product-from-zero ~/.claude/skills/
```

Windows PowerShell 等价写法（把路径换成你实际的下载位置）：

```powershell
Copy-Item -Recurse .\product-from-zero "$env:USERPROFILE\.claude\skills\"
```

安装后重启会话，用 `/product-from-zero` 调用。

> 只放在下载目录时，Claude Code 不会自动发现它；那份副本适合审阅和修改。

## 使用方式

1. 新建或进入一个空项目目录。
2. 调用 `/product-from-zero`。
3. Skill 会先做准入检查，确认是 0→1 而不是 1→2。
4. 默认走个人版六道闸门；如果要做发布版，告诉它"要发布给别人用"。

## 脚手架

```bash
python scripts/scaffold_docs.py <项目目录> --mode personal
python scripts/scaffold_docs.py <项目目录> --mode full
```

- 创建 `docs/` 与 `docs/prototype/`
- 复制模板到 `docs/`
- 生成项目级 `AGENTS.md`
- 默认不覆盖已存在文件；需要覆盖时加 `--force`
- 含"需求已冻结 / 已确认 / 已交付"标记的文档受保护，需 `--force-frozen` 才覆盖

## 设计模式

本 skill 组合了四种模式：

- **Pipeline**：六道闸门，每道有硬闸门，不可跳过
- **Inversion**：G1 先访谈再产出，不根据一句话直接生成需求
- **Generator**：`assets/` 模板保证文档结构一致
- **Reviewer**：`references/gate-checklists.md` 统一验收标准

## 维护

- 改流程：编辑 `references/gates-personal.md` / `gates-full.md`
- 改检查项：编辑 `references/gate-checklists.md`
- 改文档结构：编辑 `assets/*.template.md`
- 改 SKILL.md 后，保持 `description` 里的"仅用于 0→1"边界不变
