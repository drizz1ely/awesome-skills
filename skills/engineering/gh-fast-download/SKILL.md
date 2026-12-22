---
name: gh-fast-download
description: >-
  GitHub 资源加速下载技能。当 curl/wget/git 从 GitHub 下载 Release 安装包、raw 文件或 codeload 压缩包时出现失败、超时、卡住，
  或速度低于 50KB/s（尤其国内网络未挂代理），按本技能执行「镜像前缀池并行测速选线 → 断点续传下载 → 低速换线 → sha256 校验」的固定流程。
  Use when a download from github.com, raw.githubusercontent.com, codeload.github.com or release-assets.githubusercontent.com
  fails, hangs, times out, or is slower than 50 KB/s; or when the user asks to download a GitHub release asset, installer,
  or repository archive through a China-accessible mirror. Keywords: GitHub 下载慢, GitHub 下不动, Release 下载失败,
  raw 文件下载失败, git clone 慢, gh-proxy, 镜像加速, 断点续传, 换线路, sha256 校验.
  Not for: 非 GitHub 域名; 包管理器内部请求（pip/npm/cargo 的 git+https 依赖）; 需要登录态的私有仓库浏览。
license: Apache-2.0
compatibility: 需要 curl 7.68+（用到 --parallel）。Windows 用 PowerShell 5.1+，macOS/Linux 用 bash。git 仅 clone 场景需要。无需安装其他依赖。
metadata:
  pattern: pipeline
  domain: github-download-acceleration
  version: "1.0.0"
  upstream: https://github.com/ziyuanhuishequ/release-downloader (Apache-2.0，仅移植调度思路，未复制代码)
---

# GitHub 加速下载

## 核心认知

GitHub 在国内的可用路径有两类，必须分清：

- **镜像网页**（kkgithub、gh-proxy.at9.net 等）只解决「打开页面」，用它下大文件通常只有一条连接且被限速。
- **前缀型加速线路**（`https://gh-proxy.org/https://github.com/...`）才是下载用的。下载请求**不要经过镜像网页**，而是「线路前缀 + GitHub 原地址」。

所以本技能只做一件事：**把下载地址拼到可用前缀上，按实测速度选；失败或真停滞时换线，慢但仍在增长就继续；最后校验完整性**。

## 何时进入 / 何时不进入

进入（满足任一）：

- 目标 host ∈ `github.com` / `raw.githubusercontent.com` / `codeload.github.com` / `objects.githubusercontent.com` / `release-assets.githubusercontent.com`
- 且满足任一：原命令退出码非 0；15 秒内无字节增长；平均速度 < 50KB/s；文件 > 1MB 且预估耗时明显不合理

不进入：

- 文件 < 1MB（多一次握手不划算）
- 非 GitHub 域名
- 已有可用代理且速度正常
- `pip install git+https://…` / `npm install` / `cargo` 的 git 依赖——这些请求由包管理器自己发出，本技能拦不到（见 [失败矩阵](references/failure-matrix.md) 尾注）

## 流水线（顺序执行，不许跳步）

### Step 0 — 分类目标

| 目标形态 | 示例 | 地址怎么拼 | 是否支持 Range |
| --- | --- | --- | --- |
| Release 资产 | `github.com/o/r/releases/download/v1/x.exe` | 前缀 + 原地址 | 是（206） |
| raw 文件 | `raw.githubusercontent.com/o/r/main/path` | 前缀 + 原地址 | 是 |
| codeload 包 | `codeload.github.com/o/r/tar.gz/refs/tags/v1` | 前缀 + 原地址 | **否**，镜像回 200 整包 |
| 仓库克隆 | `github.com/o/r.git` | 前缀 + 原地址 | git 自行协商 |
| API 元数据 | `api.github.com/repos/o/r/releases/tags/v1` | **不拼前缀**，直连 | — |

目标不是 GitHub 域名 → 立刻退出本技能，用原来的下载方式。

### Step 1 — 测速选线（Gate A）

用一条 `curl --parallel` 同时打 4 个候选（3 条镜像 + 直连），上限 10 秒，只看「谁真的在给字节」：

```powershell
$url = '<完整 GitHub 地址>'
$ps  = @('https://gh-proxy.org/','https://gh-proxy.com/','https://ghfast.top/')
curl.exe -s --parallel --parallel-max 4 --max-time 10 -r 0-262143 `
  -o NUL -o NUL -o NUL -o NUL `
  -w "%{http_code}|%{size_download}|%{time_total}|%{speed_download}|%{url_effective}`n" `
  ($ps[0]+$url) ($ps[1]+$url) ($ps[2]+$url) $url
```

判定规则：

- 只接受 `http_code` 为 `206` 或 `200` 且 `size_download > 0` 的结果
- 剔除 `000`（不通）、`429`（限流）、`403`（该线路拒绝该类型）、`200` 但 `content_type` 是 `text/html`（错误页）
- 在剩下的里面取 `speed_download` **最大**的一条作为 `$prefix`；直连胜出则 `$prefix = ''`

**Gate A**：一条可用线路都没有 → 停止，报告「所有线路当前不可用」，不要继续尝试下载。

完整命令与 bash 版本见 [命令手册](references/commands.md)，线路清单与实测状态见 [线路池](references/routes.md)。

### Step 2 — 下载（分轮执行，进度优先）

**不要用「20 秒低于 50KB/s 就杀」的阈值。** 实测 71.8MB 的 Git for Windows 安装包：镜像先给 6.9MB/20s，随后掉到 ~14KB/s，但**仍在持续给字节**；按 50KB/s 熔断会把这个本可下完的文件判死（实际续传 686 秒完成）。正确做法是「只杀停滞，不杀慢速」：

```powershell
$prefix = 'https://gh-proxy.org/'   # Gate A 选出的
$out    = 'C:\path\file.exe'
$before = if (Test-Path $out) { (Get-Item $out).Length } else { 0 }
$t0     = Get-Date
$args = @('-sS','-L','--fail','--connect-timeout','10','--max-time','120',
          '--speed-limit','1024','--speed-time','30','-o',$out)
if ($before -gt 0) { $args += @('-C','-') }   # 有残留才续传
curl.exe @args ($prefix + $url)
$code  = $LASTEXITCODE
$after = if (Test-Path $out) { (Get-Item $out).Length } else { 0 }
"exit=$code delta=$($after - $before)"
```

`-sS` 只报错误、不刷进度条；`--speed-limit 1024 --speed-time 30` 只在**连续 30 秒不足 1KB/s**（真停滞）时中止，慢速下载不会被误杀。

每一轮结束后按 `delta` 决策：

| 情况 | 动作 |
| --- | --- |
| 退出码 `0` | 完成，进入 Step 3 |
| `delta > 0` 且本轮均速 ≥ 50KB/s | 同一线路继续下一轮，换线次数不变 |
| `delta > 0` 但均速 < 50KB/s | 记为「慢速一轮」；**连续两轮**都这样才换线路，已下字节一律保留 |
| `delta = 0` | 本轮无进展，换下一线路；累计 3 次换线仍无进展就停止 |
| 退出码 `33` | 该线路不支持 Range → 换线路；codeload 场景只能删掉重下 |
| 退出码 `56` | 连接重置 → 保留文件，换线路续传 |

自动换线循环（可直接复制）见 [命令手册 §3.1](references/commands.md#31-自动换线循环推荐直接复制)。预计剩余时间 > 10 分钟时先告知用户，不要静默硬等。

### Step 3 — 内容体检（Gate B）

下载「成功」不等于拿到文件，镜像返回错误页时 curl 一样退出 0：

```powershell
curl.exe -s -o NUL -r 0-0 -w "%{http_code}|%{content_type}`n" ($prefix + $url)
```

**Gate B** 通过条件：`206`/`200` 且 `content_type` 不含 `text/html`；本地文件大小 > 0，且与预期大小（若有）一致。任一不满足 → 删掉这个文件、换线路重下，不许把它当成果。

### Step 4 — 完整性校验（Gate C）

优先用 GitHub API 的 `sha256`（`api.github.com` 目前返回 `assets[].digest`）。**token 只发给 api.github.com，绝不发给任何镜像。**

```powershell
$a = (curl.exe -s --fail -H "Accept: application/vnd.github+json" `
      "https://api.github.com/repos/$owner/$repo/releases/tags/$tag" | ConvertFrom-Json).assets |
     Where-Object name -eq $asset
$hash = (Get-FileHash -Algorithm SHA256 $out).Hash.ToLower()
"size=$((Get-Item $out).Length)/$($a.size) digest=$($a.digest) local=sha256:$hash"
```

- `sha256:<hash>` 与 `digest` 一致 → **verified**
- 不一致 → 把文件改名为 `<name>.untrusted`，报告失败，**不得声称下载成功**
- API 拿不到 digest/元数据 → 只做大小校验，并在汇报里标明 **unverified（无哈希可比）**

Windows 安装包可再做一次签名检查（`Get-AuthenticodeSignature`）。`Valid` 是额外的可信证据，但**不能替代 sha256**（签名只证明发布者，不证明字节完整）；`NotSigned` 在开源项目里很常见，不代表恶意。

### Step 5 — 汇报（Gate D）

必须回报以下字段，让调用方（或用户）能判断这次下载是否可信：

```
url:       https://github.com/git-for-windows/git/releases/download/v2.56.1.windows.2/Git-2.56.1.2-64-bit.exe
route:     gh-proxy.org
bytes:     75244576  (expected 75244576)
sha256:    sha256:4666c082...  verified
elapsed:   686.5 s   avg 107 KB/s   resumed: true
```

缺 `verified` 结论的汇报视为未完成。

## 熔断与预算（硬性）

- 测速最多 10 秒
- 最多换 **3** 条线路；3 条都失败 → 停下并如实报告，回到原任务，**不要循环 20 条线路把任务拖死**
- 只有「无进展 / 连续失败」才熔断；「慢但有进展」继续
- 批量下载：同一仓库/同一时间窗口只测一次速度，5 分钟内复用结果
- 估算耗时 > 10 分钟时，先告知用户预估时长，不静默硬等

## 安全红线

1. **不加 `-k`/`--insecure`**；不用 http。
2. **Token 只出现在 `api.github.com` 请求上**，任何镜像 URL 都不带 Authorization（上游项目在这里有已知缺陷，本技能不重复它）。
3. **不执行下载回来的文件**；只下载、校验、交给用户。
4. 没有哈希可校验时，明确标记 `unverified`，不要用「成功」二字糊过去。
5. 这些镜像都是第三方公益服务，可能篡改内容或随时关闭；对安全敏感的目标，优先用官方渠道 + 官方哈希。

## 需要更细的内容时

- [references/commands.md](references/commands.md) — 每类目标的完整命令（Windows PowerShell + bash）、自动换线循环、实验性多连接配方
- [references/routes.md](references/routes.md) — 20 条线路快照、本机实测状态、线路池刷新方法
- [references/failure-matrix.md](references/failure-matrix.md) — 症状 → 含义 → 动作对照表
