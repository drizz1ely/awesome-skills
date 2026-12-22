# 线路池与实测状态

## 用法

- 本文件是**候选清单**，不是可信结论：镜像每小时都在变，用之前必须按 [commands.md](commands.md#2-测速4-路并行10-秒) 现场测速。
- 默认阶梯：`gh-proxy.org` → `gh-proxy.com` → `ghfast.top` → 直连（`''`）。
- 三条都失败时，再从下面「备用」里挑，最多再试 3 条；**总计换线不超过 3 次**（见 SKILL.md 熔断）。

## 实测状态（2026-12-13，本机网络，256KB Range 探测 + 4MB 持续探测）

| 线路 | 前缀 | 状态 | 备注 |
| --- | --- | --- | --- |
| gh-proxy.org | `https://gh-proxy.org/` | ✅ 可用 | 206 支持 Range；4MB 持续 ≈348KB/s、6.7MB 单连接 ≈273KB/s；**71.8MB 大文件会中途掉速到 ~14KB/s，但可续传完成（686s，均速 107KB/s）**；**并发受限**：4 段并发总速仅 79KB/s（勿分片）；codeload 可下但忽略 Range |
| gh-proxy.com | `https://gh-proxy.com/` | ✅ 可用 | 206 支持 Range；持续 ≈34KB/s（偏慢） |
| ghfast.top | `https://ghfast.top/` | ✅ 可用 | 206 支持 Range；持续 ≈165KB/s；**codeload 直接 403** |
| 直连 | `''` | ⚠️ 半可用 | 资产地址 302 跳 `release-assets.githubusercontent.com`，很慢/常失败；codeload 直连约 29KB/s |
| cors.isteed.cc | `https://cors.isteed.cc/` | ⚠️ 限流 | 返回 429，可作为最后兜底 |
| ghproxy.net | `https://ghproxy.net/` | ❌ | 探测超时（15s 无响应） |
| gh.llkk.cc | `https://gh.llkk.cc/` | ❌ | 探测超时 |
| github.moeyy.xyz | `https://github.moeyy.xyz/` | ❌ | 探测超时 |
| ghproxy.cc | `https://ghproxy.cc/` | ❌ | 连接被拒 |
| hub.gitmirror.com | `https://hub.gitmirror.com/` | ❌ | 连接被拒 |
| ghp.ci | `https://ghp.ci/` | ❌ | 域名已不存在（NXDOMAIN） |
| hub.fastgit.xyz | `https://hub.fastgit.xyz/` | ❌ | 连接被拒 |
| bgithub.xyz | `https://bgithub.xyz/` | ❌ | 连接被拒 |
| gh-proxy.net | `https://gh-proxy.net/` | 未测 | 备用 |
| ghproxy.cfd | `https://ghproxy.cfd/` | 未测 | 备用 |
| ghproxy.homeboyc.cn | `https://ghproxy.homeboyc.cn/` | 未测 | 备用 |
| gh.xxooo.cf | `https://gh.xxooo.cf/` | 未测 | 备用 |
| gitproxy.click | `https://gitproxy.click/` | 未测 | 备用 |
| ghfile.geekbang.fun | `https://ghfile.geekbang.fun/` | 未测 | 备用 |
| gh.api.99988866.xyz | `https://gh.api.99988866.xyz/` | 未测 | 备用 |
| gh.ddlc.top | `https://gh.ddlc.top/` | 未测 | 备用 |
| ghproxy.markxu.icu | `https://ghproxy.markxu.icu/` | 未测 | 备用 |
| cors.eu.org | `https://cors.eu.org/` | 未测 | 前缀型反代，备用 |
| dgithub.xyz | `https://dgithub.xyz/` | 未测 | 备用 |

## 刷新候选清单

上游项目把线路维护在 `routes.json`，12 小时更新一次。**直连 raw 在本机超时**，所以走已经验证可用的前缀：

```powershell
curl.exe -s "https://gh-proxy.org/https://raw.githubusercontent.com/ziyuanhuishequ/release-downloader/main/routes.json" |
  ConvertFrom-Json | Select-Object -ExpandProperty routes | Format-Table name, prefix
```

```bash
curl -s 'https://gh-proxy.org/https://raw.githubusercontent.com/ziyuanhuishequ/release-downloader/main/routes.json' \
  | grep -o '"prefix": *"[^"]*"'
```

拿到新清单后：**替换上表的候选前缀，但状态列要重新实测**，不要沿用旧结论。

## 两类镜像别混淆

`routes.json` 里的 `routes` 是**文件下载前缀**（`前缀 + 原地址`），本技能只用这一类。
`sites` 是**整站网页镜像**（如 kkgithub、gh-proxy.at9.net），只解决「打开 GitHub 页面」，用来下大文件通常只有一条连接且被限速——**不要用它下载**。

## 能力矩阵（实测）

| 目标 | gh-proxy.org | gh-proxy.com | ghfast.top |
| --- | --- | --- | --- |
| Release 资产 | 206 ✔ Range | 206 ✔ Range | 206 ✔ Range |
| `raw.githubusercontent.com` | 200 ✔ | 200 ✔ | 200 ✔ |
| `codeload.github.com` | 200 ✔ 但**忽略 Range** | 200 ✔ 但**忽略 Range** | **403** |
| `api.github.com` | 未验证 | 未验证 | 未验证 |

结论：**API 元数据只走直连**（本机验证可用，且返回 `digest`）；镜像只拿来搬文件。

## 安全提醒

以上全部是第三方公益/商业反代：它们能看到你的请求，也能改你收到的字节。所以：

- 只用于公开仓库的公开资源
- 永远发 `api.github.com` 直连拿到的 `sha256` 做校验（见 SKILL.md Step 4）
- 没有哈希可比时必须标记 `unverified`
- 安全敏感的目标（钱包、驱动、编译器）优先官方渠道
