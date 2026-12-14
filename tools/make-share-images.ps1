<#
  Make the favicon PNGs and the link preview pictures.

  Reads assets/icons/favicon.svg (the icon: a wave of five dots over four panpipes, written by hand;
  edit that file to change it) and writes:
    assets/icons/favicon-32.png        32px copy of the SVG, for browsers without SVG favicons
    assets/icons/apple-touch-icon.png  180px square copy, for phone home screens
    assets/og/<view>.jpg               1200x630 link preview for each view (from tools/og/template.html)

  It starts a small web server on this computer and a hidden Microsoft Edge window, takes the
  pictures, then closes both. Nothing is installed and nothing is sent anywhere.
  Existing files are replaced. Run it again after changing favicon.svg, the headline, a view's
  title, the dot field or either template.

    powershell -ExecutionPolicy Bypass -File tools/make-share-images.ps1
    powershell -ExecutionPolicy Bypass -File tools/make-share-images.ps1 -IconsOnly

  -IconsOnly makes the two PNGs and leaves the link previews alone.
  Note (untested): the previews were last made before the dot field's rings started to turn.
  The template stops the dots twinkling but not the rings turning, so a full run may catch the
  rings partway round and change all five previews. Check them after a full run.
#>
param([int]$Port = 8765, [int]$DebugPort = 9555, [int]$Quality = 86, [switch]$IconsOnly)
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$base = "http://localhost:$Port/PORTFOLIO/"
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw "Microsoft Edge was not found." }
New-Item -ItemType Directory -Force (Join-Path $root "assets\icons"), (Join-Path $root "assets\og") | Out-Null

# ---- a small web server for the repo, in the background ----
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
$server = [PowerShell]::Create()
[void]$server.AddScript({
  param($listener, $root)
  $types = @{ ".html" = "text/html; charset=utf-8"; ".js" = "text/javascript"; ".css" = "text/css"; ".woff2" = "font/woff2";
              ".svg" = "image/svg+xml"; ".png" = "image/png"; ".jpg" = "image/jpeg" }
  while ($listener.IsListening) {
    try { $ctx = $listener.GetContext() } catch { break }
    $res = $ctx.Response
    try {
      $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath) -replace '^/PORTFOLIO/?', ''
      $file = Join-Path $root $rel
      if (Test-Path $file -PathType Container) { $file = Join-Path $file "index.html" }
      if (Test-Path $file -PathType Leaf) {
        $bytes = [IO.File]::ReadAllBytes($file)
        $ext = [IO.Path]::GetExtension($file).ToLower()
        if ($types.ContainsKey($ext)) { $res.ContentType = $types[$ext] }
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
      } else { $res.StatusCode = 404 }
    } catch { $res.StatusCode = 500 }
    $res.Close()
  }
}).AddArgument($listener).AddArgument($root)
$serverRun = $server.BeginInvoke()

# ---- hidden Edge, driven over the DevTools protocol ----
$profileDir = Join-Path $env:TEMP ("share-images-" + [Guid]::NewGuid().ToString("N"))
$edgeProc = Start-Process $edge -PassThru -ArgumentList @("--headless=new", "--remote-debugging-port=$DebugPort", "--user-data-dir=`"$profileDir`"",
  "--no-first-run", "--disable-gpu", "--disable-extensions", "--hide-scrollbars", "about:blank")
$ws = $null
try {
  $tab = $null
  for ($i = 0; $i -lt 60 -and -not $tab; $i++) {
    try { $tab = Invoke-RestMethod -Method Put "http://localhost:$DebugPort/json/new?about:blank" } catch { Start-Sleep -Milliseconds 250 }
  }
  if (-not $tab) { throw "Edge did not start." }
  $ws = New-Object System.Net.WebSockets.ClientWebSocket
  $ws.ConnectAsync([Uri]$tab.webSocketDebuggerUrl, [Threading.CancellationToken]::None).Wait()
  $script:id = 0

  # Sends one command and returns its result (events in between are ignored).
  function Invoke-Cdp([string]$method, $params = @{}) {
    $script:id++
    $msg = @{ id = $script:id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress
    $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
    $ws.SendAsync([ArraySegment[byte]]$bytes, [Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).Wait()
    $buf = New-Object byte[] 65536
    while ($true) {
      $ms = New-Object IO.MemoryStream
      do {
        $r = $ws.ReceiveAsync([ArraySegment[byte]]$buf, [Threading.CancellationToken]::None).Result
        $ms.Write($buf, 0, $r.Count)
      } while (-not $r.EndOfMessage)
      $reply = [Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json
      if ($reply.id -eq $script:id) {
        if ($reply.error) { throw "$method failed: $($reply.error.message)" }
        return $reply.result
      }
    }
  }
  # Runs JavaScript in the page (waiting for promises) and returns the value.
  function Get-Value([string]$js) {
    $r = Invoke-Cdp "Runtime.evaluate" @{ expression = $js; returnByValue = $true; awaitPromise = $true }
    if ($r.exceptionDetails) { throw "Script error: $($r.exceptionDetails.exception.description)" }
    return $r.result.value
  }
  # Opens a page and waits until it and its fonts have loaded.
  function Open-Url([string]$url) {
    [void](Invoke-Cdp "Page.navigate" @{ url = $url })
    for ($i = 0; $i -lt 100; $i++) {
      Start-Sleep -Milliseconds 100
      try { if ((Get-Value "location.href + ' ' + document.readyState") -eq "$url complete") { break } } catch {}
    }
    [void](Get-Value "document.fonts.ready.then(() => window.ready || true).then(() => new Promise(r => setTimeout(() => r(true), 200)))")
  }
  function Set-Size([int]$w, [int]$h) {
    [void](Invoke-Cdp "Emulation.setDeviceMetricsOverride" @{ width = $w; height = $h; deviceScaleFactor = 1; mobile = $false })
  }
  function Save-Shot([string]$path, [int]$w, [int]$h, [string]$format) {
    $p = @{ format = $format; clip = @{ x = 0; y = 0; width = $w; height = $h; scale = 1 } }
    if ($format -eq "jpeg") { $p.quality = $Quality }
    $shot = Invoke-Cdp "Page.captureScreenshot" $p
    [IO.File]::WriteAllBytes($path, [Convert]::FromBase64String($shot.data))
    $kb = [Math]::Round((Get-Item $path).Length / 1KB)
    Write-Host ("wrote    {0} ({1}x{2}, {3} KB)" -f $path.Substring($root.Length + 1).Replace("\", "/"), $w, $h, $kb)
    return $kb
  }

  # 1. the PNG copies of favicon.svg: 32px with see-through corners, 180px filled to the corners
  Set-Size 400 400
  [void](Invoke-Cdp "Emulation.setDefaultBackgroundColorOverride" @{ color = @{ r = 0; g = 0; b = 0; a = 0 } })
  Open-Url ($base + "tools/og/icon.html?show=32")
  [void](Save-Shot (Join-Path $root "assets\icons\favicon-32.png") 32 32 "png")
  Open-Url ($base + "tools/og/icon.html?show=180&square=1")
  [void](Save-Shot (Join-Path $root "assets\icons\apple-touch-icon.png") 180 180 "png")
  [void](Invoke-Cdp "Emulation.setDefaultBackgroundColorOverride" @{})
  if ($IconsOnly) { Write-Host "skipped  assets/og/*.jpg (-IconsOnly)"; return }

  # 2. link previews: borrow the dot field from the real home page, then one picture per view
  Set-Size 1280 900
  Open-Url $base
  $dots = Get-Value "document.querySelector('.dot-field').outerHTML"
  $views = Get-Value "Object.keys(window.PORTFOLIO.lenses).join(',')"
  Set-Size 1200 630
  foreach ($v in $views.Split(",")) {
    Open-Url ($base + "tools/og/template.html?view=$v")
    [void](Get-Value ("document.querySelector('.og-dots').innerHTML = " + ($dots | ConvertTo-Json) + "; true"))
    $kb = Save-Shot (Join-Path $root "assets\og\$v.jpg") 1200 630 "jpeg"
    if ($kb -gt 150) { Write-Host "  WARNING: over 150 KB, try a lower -Quality" }
  }
}
finally {
  if ($ws) { $ws.Dispose() }
  if ($edgeProc) { Get-CimInstance Win32_Process -Filter "Name = 'msedge.exe'" | Where-Object { $_.CommandLine -like "*$profileDir*" } | ForEach-Object { try { Stop-Process -Id $_.ProcessId -Force } catch {} } }
  $listener.Stop()
  [void]$server.EndInvoke($serverRun)
  $server.Dispose()
  Start-Sleep -Milliseconds 500
  if (Test-Path $profileDir) { Remove-Item -Recurse -Force $profileDir -ErrorAction SilentlyContinue }
}
