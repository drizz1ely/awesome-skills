# awesome-skills

精选通用、实用的 AI Agent Skills 合集。每个技能都是独立的 `SKILL.md` 目录，按分类放在 `skills/` 下，可通过 [`skills`](https://skills.sh) CLI 安装到 Claude Code、Codex、OpenCode、Cursor、GitHub Copilot 等 Agent。

## 安装

安装仓库中的全部技能：

```bash
npx skills add drizz1ely/awesome-skills
```

只查看技能列表而不安装：

```bash
npx skills add drizz1ely/awesome-skills --list
```

按名称安装部分技能：

```bash
npx skills add drizz1ely/awesome-skills \
  --skill book-extraction \
  --skill java-method-flow-analysis
```

全局安装（对所有项目生效）：

```bash
npx skills add drizz1ely/awesome-skills --global
```

## 技能列表

| 分类 | 技能 | 说明 |
| --- | --- | --- |
| `learning-knowledge` | [`book-extraction`](skills/learning-knowledge/book-extraction/SKILL.md) | 系统化榨取书籍价值，生成含核心知识点、案例、迁移矩阵、执行 SOP 的深度学习报告，支持 Markdown/PDF/Word 导出 |
| `engineering` | [`java-method-flow-analysis`](skills/engineering/java-method-flow-analysis/SKILL.md) | 分析 Java 类方法的调用链与业务流程，生成调用堆栈、体系结构、Mermaid 时序图及重构建议 |
| `engineering` | [`java-tech-doc-generator`](skills/engineering/java-tech-doc-generator/SKILL.md) | 生成或更新标准化的 Java 技术文档，覆盖功能概述、快速开始、实现方案、示例、FAQ、最佳实践等章节 |
| `engineering` | [`publish-github`](skills/engineering/publish-github/SKILL.md) | 把本地项目端到端发布到 GitHub：发布前检查、清理副本、初始化与推送、打标签、发布 Release 并核验 |
| `engineering` | [`gh-fast-download`](skills/engineering/gh-fast-download/SKILL.md) | GitHub 资源加速下载：镜像测速选线、断点续传、低速换线、sha256 校验 |
| `engineering` | [`windows-pkg-search`](skills/engineering/windows-pkg-search/SKILL.md) | Windows 软件包搜索与下载助手，支持 winget、Chocolatey、gh 兜底 |
| `design` | [`figcraft`](skills/design/figcraft/SKILL.md) | 通过 FigCraft CLI / MCP / 脚本进行 UI/UX 设计、原型、设计系统与自动化，支持导出 PNG/SVG/PDF/代码 |
| `product` | [`product-from-zero`](skills/product/product-from-zero/SKILL.md) | 从零构建新产品或新模块的闸门流程：需求冻结 → 文档 → UI 签字 → 垂直切片 → 实现 → 验收交付 |
| `bookmark` | [`github-star-lists`](skills/bookmark/github-star-lists/SKILL.md) | 整理 GitHub 星标（Star）项目的 User Lists 分组，支持轻量整理与深度整理，含快照、审阅、批量写入与独立校验 |

## 目录结构

```text
skills/
├── learning-knowledge/
│   └── book-extraction/
├── engineering/
│   ├── java-method-flow-analysis/
│   ├── java-tech-doc-generator/
│   ├── publish-github/
│   ├── gh-fast-download/
│   └── windows-pkg-search/
├── design/
│   └── figcraft/
├── product/
│   └── product-from-zero/
└── bookmark/
    └── github-star-lists/
```

每个技能目录至少包含：

- `SKILL.md`：YAML frontmatter（`name`、`description`）和技能指令
- `references/`、`assets/`、`scripts/`（可选）：技能引用的文档、模板与脚本

## 环境与依赖

- `book-extraction`：导出 PDF/Word 需要 Python 依赖 `markdown`、`python-docx`、`weasyprint` 及中文字体
- `java-method-flow-analysis`、`java-tech-doc-generator`：需要可读取的 Java 源码
- `publish-github`：需要 git、已登录且有 repo 权限的 GitHub CLI（`gh`）、Python 3.9+
- `gh-fast-download`：需要 curl 7.68+，Windows 使用 PowerShell 5.1+，macOS/Linux 使用 bash
- `windows-pkg-search`：Windows 环境，视情况需要 winget、Chocolatey 或 `gh`
- `figcraft`：需要安装 FigCraft 桌面应用及其内置 `figcraft-cli`
- `product-from-zero`：需要 git，可选脚手架脚本需要 Python 3
- `github-star-lists`：需要已登录且具备 `user`、`repo` scope 的 GitHub CLI（`gh`）与 Node.js 18+

## 安全说明

- 部分技能包含可执行脚本或会调用系统命令、网络下载，使用前请先阅读对应 `SKILL.md` 及相关脚本
- 安装前可先检查技能内容，确认符合你的使用场景
- 仓库不包含任何账号凭据或密钥；涉及登录的操作（如 `gh`、浏览器会话）由使用者自行提供并自行负责

## 许可证

本仓库采用 [MIT License](LICENSE)。各技能目录内如另有 LICENSE 或 `license` 字段（例如 `publish-github` 为 MIT、`gh-fast-download` 与 `github-star-lists` 为 Apache-2.0），以技能目录内声明为准。
