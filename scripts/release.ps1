# release.ps1 — 打包静态站点并发布 GitHub Release(附件 = zip)
# 用法: powershell -ExecutionPolicy Bypass -File scripts\release.ps1 [-DryRun] [-ReplaceAssets] [-Proxy socks5h://127.0.0.1:10808]
# 说明:
#  - 把运行所需文件 + README.md + LICENSE 打成 zip(顶层一个文件夹,解压不散落),输出到 release\;
#  - 版本号取自 js/app.js 的 APP_VERSION;发布说明取 CHANGELOG.md 的第一个 ## 小节;
#  - 凭据用 git 的 Windows 凭据管理器里已存的那份(与 git push 同一份),脚本不写 token;
#  - 本机访问 github 走 v2rayN 的 socks5,可用 -Proxy 覆盖;
#  - 已存在的 tag 不重建,只同步说明并检查附件;同名附件已存在时加 -ReplaceAssets 删旧重传;
#  - GitHub 会把附件名里的空格换成点。
#  (本文件含中文,必须保存为 UTF-8 with BOM —— PS 5.1 否则按 ANSI 读会解析错)
param(
    [string]$Proxy = 'socks5h://127.0.0.1:10808',
    [switch]$DryRun,
    [switch]$ReplaceAssets
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
$root = Split-Path -Parent $PSScriptRoot
$repo = 'sd5212146/ABC'
$appName = '单词通 Word Master'
$zipBase = 'WordMaster'
$topDir = 'WordMaster'
$entry = 'word.html'
$include = @('word.html', 'css', 'js', 'words', 'README.md', 'LICENSE')

# ---- 版本号 ----
$verSrc = [IO.File]::ReadAllText((Join-Path $root 'js\app.js'), [Text.Encoding]::UTF8)
$m = [regex]::Match($verSrc, "APP_VERSION\s*=\s*'([^']+)'")
if (-not $m.Success) { throw 'cannot parse APP_VERSION from js\app.js' }
$ver = $m.Groups[1].Value

# ---- 发布说明(CHANGELOG.md 第一个 ## 小节) ----
$cl = @(Get-Content (Join-Path $root 'CHANGELOG.md') -Encoding UTF8)
$start = -1; $notes = @()
for ($i = 0; $i -lt $cl.Count; $i++) {
    if ($cl[$i] -match '^##\s') {
        if ($start -lt 0) { $start = $i; continue } else { break }
    } elseif ($start -ge 0) { $notes += $cl[$i] }
}
if ($start -lt 0) { throw 'CHANGELOG.md missing ## section' }
$notesText = (($notes | Where-Object { $_.Trim() -ne '' }) -join "`n").Trim()

# ---- 打包 ----
$zipName = "$zipBase-v$ver.zip"
$relDir = Join-Path $root 'release'
if (-not (Test-Path $relDir)) { New-Item -ItemType Directory -Force -Path $relDir | Out-Null }
$stage = Join-Path $env:TEMP ('relstage_' + $zipBase + '_' + $PID)
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
$dst = Join-Path $stage $topDir
New-Item -ItemType Directory -Force -Path $dst | Out-Null
foreach ($it in $include) {
    $srcPath = Join-Path $root $it
    if (-not (Test-Path $srcPath)) { throw "missing $it" }
    Copy-Item $srcPath (Join-Path $dst $it) -Recurse
}
$zipPath = Join-Path $relDir $zipName
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression
$zip = [IO.Compression.ZipFile]::Open($zipPath, [IO.Compression.ZipArchiveMode]::Create)
$entryCount = 0
try {
    Get-ChildItem $stage -Recurse -File | ForEach-Object {
        $name = $_.FullName.Substring($stage.Length + 1).Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $name) | Out-Null
        $entryCount++
    }
} finally { $zip.Dispose() }
Remove-Item $stage -Recurse -Force
Write-Output ("built release\{0}  ({1} entries, {2:N0} bytes)" -f $zipName, $entryCount, (Get-Item $zipPath).Length)

# ---- 发布 ----
$body = "## 下载即用`n解压 ``$zipName``,双击 ``$entry`` 用浏览器打开即可(纯前端、离线可用,不需要安装任何东西)。`n`n## 更新日志`n$notesText`n`n更多说明见包内 README.md;许可证 GPL-3.0(包内 LICENSE)。"
$tag = "v$ver"
$relName = "$appName v$ver"
if ($DryRun) {
    Write-Output ("[dry-run] tag={0} name={1} asset={2} bodyLines={3}" -f $tag, $relName, $zipName, ($body -split "`n").Count)
    exit 0
}

$env:GIT_TERMINAL_PROMPT = '0'
$eap = $ErrorActionPreference
$ErrorActionPreference = 'Continue'      # git 可能往 stderr 打诊断,别让它触发 Stop
$credOut = ("protocol=https`nhost=github.com`npath=$repo.git`n`n" | git credential fill 2>$null)
$ErrorActionPreference = $eap
$tok = ($credOut | Select-String '^password=' | ForEach-Object { $_.Line.Substring(9) })
if (-not $tok) { throw 'git 凭据管理器里没有 github.com 的凭据(先 git push 一次让它记住)' }
$cfg = Join-Path $env:TEMP ('ghrel_cfg_{0}.txt' -f $PID)
Set-Content -Path $cfg -Value @(
    "proxy = `"$Proxy`""
    "header = `"Authorization: Bearer $tok`""
    'header = "Accept: application/vnd.github+json"'
    'header = "X-GitHub-Api-Version: 2022-11-28"'
) -Encoding ASCII
function GhCurl([string[]]$a) { return ((& curl.exe --config $cfg -sS --max-time 300 @a) -join "`n") }
try {
    $api = "https://api.github.com/repos/$repo"
    $relId = $null
    $ej = (GhCurl @("$api/releases/tags/$tag")) | ConvertFrom-Json
    if ($ej.id) {
        $relId = [long]$ej.id
        Write-Output ("release $tag 已存在 (id=$relId),同步说明并检查附件…")
        $pl = (@{ name = $relName; body = $body } | ConvertTo-Json -Compress)
        $pf = Join-Path $env:TEMP ("ghrel_p_{0}.json" -f $PID)
        [IO.File]::WriteAllText($pf, $pl, (New-Object System.Text.UTF8Encoding($false)))
        $null = GhCurl @('-X', 'PATCH', '-H', 'Content-Type: application/json', '--data-binary', "@$pf", "$api/releases/$relId")
        Remove-Item $pf -Force -ErrorAction SilentlyContinue
        $have = @($ej.assets | ForEach-Object { $_.name })
        if ($have -contains $zipName) {
            if (-not $ReplaceAssets) {
                Write-Output ("  asset 已存在: $zipName —— 跳过(要换包加 -ReplaceAssets 或先在网页上删掉旧附件)")
                return
            }
            $old = @($ej.assets | Where-Object { $_.name -eq $zipName })[0]
            $null = GhCurl @('-X', 'DELETE', "$api/releases/assets/$($old.id)")
            Write-Output ("  已删除旧附件: $zipName,准备重传")
        }
    } else {
        $pl = (@{ tag_name = $tag; target_commitish = 'main'; name = $relName; body = $body; draft = $false; prerelease = $false } | ConvertTo-Json -Compress)
        $pf = Join-Path $env:TEMP ("ghrel_n_{0}.json" -f $PID)
        [IO.File]::WriteAllText($pf, $pl, (New-Object System.Text.UTF8Encoding($false)))
        $raw = GhCurl @('-X', 'POST', '-H', 'Content-Type: application/json', '--data-binary', "@$pf", "$api/releases")
        Remove-Item $pf -Force -ErrorAction SilentlyContinue
        $rj = $raw | ConvertFrom-Json
        if (-not $rj.id) { throw ("create release failed: " + $raw.Substring(0, [Math]::Min(200, $raw.Length))) }
        $relId = [long]$rj.id
        Write-Output ("release $tag created: id=$relId  $($rj.html_url)")
    }
    $enc = [Uri]::EscapeDataString($zipName)
    $raw = GhCurl @('-X', 'POST', '-H', 'Content-Type: application/zip', '--data-binary', "@$zipPath", "https://uploads.github.com/repos/$repo/releases/$relId/assets?name=$enc")
    $aj = $raw | ConvertFrom-Json
    if (-not $aj.id) { throw ("asset upload failed: " + $raw.Substring(0, [Math]::Min(200, $raw.Length))) }
    Write-Output ("  asset: {0}  size={1}  state={2}" -f $aj.name, $aj.size, $aj.state)
    Write-Output 'DONE'
} finally {
    Remove-Item $cfg -Force -ErrorAction SilentlyContinue
}
