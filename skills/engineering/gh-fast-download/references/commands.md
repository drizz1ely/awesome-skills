# 命令手册

约定：`$url` 是**完整 GitHub 原地址**（不要带任何镜像前缀），`$prefix` 是 Step 1 选出的线路前缀（直连为 `''`），`$out` 是本地路径。

所有命令都在 Windows PowerShell 5.1 和 curl 8.x 上实测过；bash 版本在 macOS/Linux 上用 `/dev/null` 替代 `NUL`。

---

## 1. 取元数据（直连 api.github.com）

```powershell
$owner = 'notepad-plus-plus'; $repo = 'notepad-plus-plus'; $tag = 'v8.9.9.1'
$meta = curl.exe -s --fail -H "Accept: application/vnd.github+json" `
  "https://api.github.com/repos/$owner/$repo/releases/tags/$tag" | ConvertFrom-Json
$meta.assets | Select-Object name, size, digest | Format-Table -AutoSize
```

```bash
curl -s --fail -H 'Accept: application/vnd.github+json' \
  "https://api.github.com/repos/$OWNER/$REPO/releases/tags/$TAG" \
  | grep -o '"name": *"[^"]*"\|"size": *[0-9]*\|"digest": *"[^"]*"' | paste - -
```

- 匿名额度 60 次/小时；只在需要校验时调用一次，别对每个文件都调。
- 可选 token：`-H "Authorization: Bearer $env:GITHUB_TOKEN"`（Windows）/ `-H "Authorization: Bearer $GITHUB_TOKEN"`（bash）。
- **token 只能加在这一条命令上。** 任何 `$prefix + $url` 的请求都不能带它。
- 返回 404：仓库/版本不存在或私有；403：额度用尽；401：token 失效。

## 2. 测速（4 路并行，≤10 秒）

```powershell
$ps = @('https://gh-proxy.org/','https://gh-proxy.com/','https://ghfast.top/')
curl.exe -s --parallel --parallel-max 4 --max-time 10 -r 0-262143 `
  -o NUL -o NUL -o NUL -o NUL `
  -w "%{http_code}|%{size_download}|%{time_total}|%{speed_download}|%{url_effective}`n" `
  ($ps[0]+$url) ($ps[1]+$url) ($ps[2]+$url) $url
```

输出每行形如 `206|262144|1.22|91273|https://gh-proxy.org/...`。取 `speed_download` 最大的可用线路。

```bash
for p in '' 'https://gh-proxy.org/' 'https://gh-proxy.com/' 'https://ghfast.top/'; do
  printf '%s => ' "${p:-direct}"
  curl -s -o /dev/null --max-time 10 -r 0-262143 \
    -w '%{http_code} %{size_download} %{time_total} %{speed_download}\n' "${p}${URL}"
done
```

bash 版是顺序的（最坏 40 秒）。想并行就各自后台跑再等：

```bash
{ for p in '' 'https://gh-proxy.org/' 'https://gh-proxy.com/' 'https://ghfast.top/'; do
    ( curl -s -o /dev/null --max-time 10 -r 0-262143 \
      -w "%{http_code} %{size_download} %{speed_download} ${p:-direct}\n" "${p}${URL}" ) &
  done; wait; }
```

> 探测用 256KB：太小会被「首包爆发」骗，太大浪费时间。镜像常见「前几 MB 很快、之后被限速」，所以探测速度只用来**排序**，不用来决定是否放弃；正式下载靠「本轮新增字节」判断（见 §3.1）。

## 3. 下载（续传 + 停滞熔断）

单轮命令：

```powershell
$prefix = 'https://gh-proxy.org/'
$args = @('-sS','-L','--fail','--connect-timeout','10','--max-time','120',
          '--speed-limit','1024','--speed-time','30','-o',$out)
if ((Test-Path $out) -and (Get-Item $out).Length -gt 0) { $args += @('-C','-') }
curl.exe @args ($prefix + $url)
"exit=$LASTEXITCODE"
```

`-sS`：静默 + 只报错误，避免几百行 `% Total` 淹没 Agent 输出。

**阈值为什么是 1KB/s 而不是 50KB/s**：实测 Git for Windows 71.8MB 安装包，`gh-proxy.org` 前 20 秒给了 6.9MB，随后掉到约 14KB/s，但字节仍在稳定增长；最终用续传在 686 秒内下完，`sha256` 与官方 digest 一致。若按 50KB/s 熔断，这个本可成功的下载会被判死。**只杀停滞，不杀慢速。**

```bash
curl -L --fail --connect-timeout 10 --max-time 120 \
  --speed-limit 1024 --speed-time 30 \
  -C - -o "$OUT" "${PREFIX}${URL}"
```

`-C -` 只在本地已有部分文件时才加（bash 里可用 `[ -f "$OUT" ] && RESUME='-C -'`）。

退出码处理：

| 退出码 | 含义 | 动作 |
| --- | --- | --- |
| 0 | 成功 | 进入体检/校验 |
| 28 | 超时 / 30 秒不足 1KB/s（真停滞） | 看本地文件是否变大：变大 → 同线路续传；没变大 → 换线 |
| 33 | 该线路不支持 Range | 换线路；codeload 场景从 0 重下 |
| 56 | 连接被重置 | 保留文件，换线续传 |
| 22 | `--fail` 命中 4xx/5xx | 查 HTTP 码：403/429 换线，404 停止 |
| 23/37 | 本地写入失败/路径问题 | 检查磁盘、权限、路径长度 |

### 3.1 自动换线循环（推荐直接复制）

适合 Release 资产（支持 Range）。每轮最多 120 秒，按「本轮新增字节」判断，而不是按瞬时速度：

```powershell
$routes = @('https://gh-proxy.org/','https://gh-proxy.com/','https://ghfast.top/','')
$ri = 0; $slow = 0; $switches = 0
$deadline = (Get-Date).AddMinutes(30)     # 总预算，按文件大小调整
$done = $false

while ((Get-Date) -lt $deadline) {
  $prefix = $routes[$ri]
  $before = if (Test-Path $out) { (Get-Item $out).Length } else { 0 }
  $t0 = Get-Date
  $args = @('-sS','-L','--fail','--connect-timeout','10','--max-time','120',
            '--speed-limit','1024','--speed-time','30','-o',$out)
  if ($before -gt 0) { $args += @('-C','-') }

  curl.exe @args ($prefix + $url)
  $code  = $LASTEXITCODE
  $after = if (Test-Path $out) { (Get-Item $out).Length } else { 0 }
  $delta = $after - $before
  $sec   = [math]::Max(1, ((Get-Date) - $t0).TotalSeconds)
  $bps   = $delta / $sec
  "route=$($prefix -replace '/$','') exit=$code delta=$delta bps=$([math]::Round($bps/1KB))KB/s size=$after"

  if ($code -eq 0) { $done = $true; break }

  if ($delta -gt 0) {
    if ($bps -lt 51200) { $slow++ } else { $slow = 0 }
    if ($slow -ge 2 -and $ri -lt $routes.Count - 1) {   # 连续两轮 <50KB/s 才换
      $ri++; $switches++; $slow = 0
    }
  } elseif ($ri -lt $routes.Count - 1) {                 # 零进展，立刻换
    $ri++; $switches++
  }

  # 已到候选末位且仍零进展 → 收工；若仍在增长则继续用最后一条线路，直到总预算耗尽
  if ($delta -le 0 -and $ri -ge $routes.Count - 1) { break }
}

if (-not $done) { "NOT COMPLETE: size=$((Get-Item $out -ErrorAction SilentlyContinue).Length) (partial kept)" }
```

循环结束后：

- `$done = $true` 才进入 Step 3/4
- 未完成则报告「部分文件保留在 `$out`，可稍后 `-C -` 续传」，**不要**把 `.part` 当成品
- 对于 codeload 包不要用这个循环（不支持 Range，`-C -` 必失败），直接单连接整包下载

## 4. 校验

```powershell
$a = (curl.exe -s --fail -H "Accept: application/vnd.github+json" `
      "https://api.github.com/repos/$owner/$repo/releases/tags/$tag" | ConvertFrom-Json).assets |
     Where-Object name -eq $asset
$local = Get-Item $out
"size=$($local.Length) expected=$($a.size)"
$hash = (Get-FileHash -Algorithm SHA256 $out).Hash.ToLower()
if ($a.digest) {
  if ("sha256:$hash" -ne $a.digest) { Rename-Item $out "$out.untrusted"; throw "sha256 不符：$hash" }
  "verified sha256:$hash"
} else {
  "unverified (API 无 digest)，只核对大小"
}
```

```bash
HASH=$(sha256sum "$OUT" | cut -d' ' -f1)   # macOS 用 shasum -a 256
[ "sha256:$HASH" = "$DIGEST" ] && echo verified || { mv "$OUT" "$OUT.untrusted"; echo mismatch; }
```

Windows 安装包附加检查（可选）：

```powershell
$sig = Get-AuthenticodeSignature $out
"sig=$($sig.Status) signer=$($sig.SignerCertificate.Subject)"
```

`Valid` + 发布者可识别 = 好迹象；但**签名不替代 sha256**（已签名的旧版本也可能被替换，哈希能发现）。`NotSigned` 对很多开源工具是正常的。

## 5. raw 文件

```powershell
curl.exe -L --fail --retry 3 --retry-delay 2 -o $out ($prefix + $url)
```

raw 一般几 KB 到几 MB，不必续传；校验就是「内容不是 HTML、大小非 0」。

## 6. codeload 压缩包（重点：不能用 `-C -`）

```powershell
curl.exe -L --fail --retry 3 --retry-delay 2 -o $out ($prefix + $url)
```

- 实测 gh-proxy.org / gh-proxy.com 对 codeload **回 200 整包**（忽略 Range）→ 加 `-C -` 会得到退出码 33，只能整包重下
- ghfast.top 对 codeload 直接 **403**
- 直连 codeload 有时可达但很慢，可作为最后兜底

## 7. 仓库克隆

```powershell
git clone --depth 1 ($prefix + 'https://github.com/owner/repo.git') $out
```

- 首次在某条线路上使用时，先确认它能跑 git smart HTTP（失败会报 `not found` / `early EOF`）
- 失败则改用 codeload：`curl -L "$prefix + https://codeload.github.com/owner/repo/tar.gz/refs/tags/v1.2.3"`，再本地解压
- 克隆不走 `-C -`，中断就重来（浅克隆代价低）

## 8. 批量下载

同一仓库的多个文件：

1. 只测速 **一次**，5 分钟内复用 `$prefix`
2. 逐个下载，每个都体检 + 校验
3. 任一文件 sha256 不符 → 单独报错，不拖累其它文件

## 9. 多连接配方（实验性，默认**不要**用）

**为什么默认禁用**：本机实测同一个 6.7MB 安装包，`gh-proxy.org` 单连接 273KB/s；
切成 4 段并发（Start-Job）总速只有 79KB/s，耗时 86.8 秒 vs 单连接 25.2 秒——**镜像对并发连接有额外限制，分片反而更慢**。
所以必须先做并发 A/B，证明「并发总速 > 单路 1.5 倍」才启用。

### 9.1 先做 10 秒 A/B（不花大文件成本）

```powershell
# 同一线路打 4 路，各要 512KB，10~12 秒上限
$u = $prefix + $url
curl.exe -s --parallel --parallel-max 4 --max-time 12 -r 0-524287 `
  -o NUL -o NUL -o NUL -o NUL `
  -w "%{size_download}|%{speed_download}`n" $u $u $u $u
```

把 4 行 `speed_download` 相加，再和 Step 1 里这条线路的单路速度比：

- 总速 ≥ 单路 × 1.5 → 值得分片
- 总速 < 单路 × 1.5（多数镜像属于此类）→ **放弃分片，回到单连接**
- 有任何一行 `000` 或 `size_download` 明显偏小 → 放弃分片

### 9.2 分片下载（仅在 9.1 通过时）

```powershell
$n    = 4
$size = [int64]$a.size                 # 总字节数，必须准确（来自 API 或 content-range）
$part = [math]::Ceiling($size / $n)
$jobs = @()
for ($i = 0; $i -lt $n; $i++) {
  $s = $i * $part
  $e = [math]::Min($size - 1, ($i + 1) * $part - 1)
  $jobs += Start-Job -ArgumentList $s, $e, $out, $i, $prefix, $url -ScriptBlock {
    param($s, $e, $o, $i, $p, $u)
    & curl.exe -sS -L --fail --max-time 900 -r "$s-$e" -o "$o.p$i" ($p + $u)
  }
}
$jobs | Wait-Job | Out-Null
# 校验每段长度，任何一段不足就整体作废
for ($i = 0; $i -lt $n; $i++) {
  $s = $i * $part; $e = [math]::Min($size - 1, ($i + 1) * $part - 1)
  if ((Get-Item "$out.p$i").Length -ne ($e - $s + 1)) { throw "第 $i 段长度不符，作废" }
}
cmd /c copy /b "$out.p0+$out.p1+$out.p2+$out.p3" "$out"
Remove-Item "$out.p*" -ErrorAction SilentlyContinue
# 必须再做 Step 4 的 sha256 校验；不符就删掉整包，退回单连接
```

失败回退：任一段失败 / 拼接后哈希不符 → 删除全部 `.p*` 和整包，退回单连接下载（不要保留半成品）。
`Start-Job` 每个作业要起一个 PowerShell 进程，固定开销约 1~3 秒；2MB 以下的小文件做分片纯亏。

## 10. 常见组合（一句话版）

```powershell
# 下 Release 安装包（最常用）
$prefix='https://gh-proxy.org/'; $url='https://github.com/o/r/releases/download/v1/x.exe'; $out="$env:TEMP\x.exe"
curl.exe -sS -L --fail --connect-timeout 10 --max-time 120 --speed-limit 1024 --speed-time 30 -o $out ($prefix+$url)
# 大文件请用 §3.1 的循环，而不是单跑这一条
```
