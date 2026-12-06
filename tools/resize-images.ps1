<#
  Resize the pictures in _incoming/ for the website.

  For each image in _incoming/ (png, jpg, jpeg, gif or bmp) it writes two JPEGs to assets/img/:
    <name>.jpg        at most 1600px wide (never enlarged)
    <name>-thumb.jpg  800px wide, for the project cards
  <name> is the original file name in lowercase, with spaces and odd characters turned into "-".
  Files that already exist in assets/img/ are skipped, so it is safe to run again.
  The originals in _incoming/ are never changed.

  Run it from anywhere:
    powershell -ExecutionPolicy Bypass -File tools/resize-images.ps1

  At the end it prints a line for each picture that you can paste into a project's
  "images" list in assets/data/data.js (fill in the alt text).
#>
param(
  [int]$MaxWidth = 1600,
  [int]$ThumbWidth = 800,
  [int]$Quality = 80
)
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot          # the repo folder
$source = Join-Path $root "_incoming"
$dest = Join-Path $root "assets\img"
if (-not (Test-Path $source)) { Write-Host "No _incoming folder found at $source. Nothing to do."; exit 0 }
New-Item -ItemType Directory -Force $dest | Out-Null

# the JPEG encoder, set to the chosen quality
$jpeg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$params = New-Object Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([long]$Quality)

# Turns a photo the right way up if the camera saved a rotation flag (EXIF orientation).
function Set-Upright($img) {
  if ($img.PropertyIdList -notcontains 0x0112) { return }
  switch ([int]$img.GetPropertyItem(0x0112).Value[0]) {
    3 { $img.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone) }
    6 { $img.RotateFlip([Drawing.RotateFlipType]::Rotate90FlipNone) }
    8 { $img.RotateFlip([Drawing.RotateFlipType]::Rotate270FlipNone) }
  }
}

# Saves a resized copy as JPEG. Transparent areas become white.
function Save-Resized($img, [int]$width, [string]$path) {
  $height = [int][Math]::Round($img.Height * $width / $img.Width)
  $bmp = New-Object Drawing.Bitmap $width, $height
  $g = [Drawing.Graphics]::FromImage($bmp)
  $g.Clear([Drawing.Color]::White)
  $g.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $attrs = New-Object Drawing.Imaging.ImageAttributes
  $attrs.SetWrapMode([Drawing.Drawing2D.WrapMode]::TileFlipXY)   # no dark edge lines
  $g.DrawImage($img, (New-Object Drawing.Rectangle 0, 0, $width, $height), 0, 0, $img.Width, $img.Height, [Drawing.GraphicsUnit]::Pixel, $attrs)
  $bmp.Save($path, $jpeg, $params)
  $g.Dispose(); $bmp.Dispose(); $attrs.Dispose()
  return @{ width = $width; height = $height }
}

function Get-Relative([string]$path) { return $path.Substring($root.Length + 1).Replace("\", "/") }

$files = Get-ChildItem $source -File | Where-Object { $_.Extension -match '^\.(png|jpe?g|gif|bmp)$' } | Sort-Object Name
if (-not $files) { Write-Host "No pictures in _incoming. Nothing to do."; exit 0 }

$snippets = @()
foreach ($file in $files) {
  $name = ($file.BaseName.ToLower() -replace '[^a-z0-9]+', '-').Trim('-')
  $full = Join-Path $dest "$name.jpg"
  $thumb = Join-Path $dest "$name-thumb.jpg"
  $img = [Drawing.Image]::FromFile($file.FullName)
  try {
    Set-Upright $img
    $thumbSize = $null
    foreach ($job in @(@{ path = $full; width = [Math]::Min($MaxWidth, $img.Width) }, @{ path = $thumb; width = [Math]::Min($ThumbWidth, $img.Width) })) {
      $rel = Get-Relative $job.path
      if (Test-Path $job.path) {
        Write-Host "skipped  $rel (already exists)"
        if ($job.path -eq $thumb) { $t = [Drawing.Image]::FromFile($thumb); $thumbSize = @{ width = $t.Width; height = $t.Height }; $t.Dispose() }
        continue
      }
      $size = Save-Resized $img $job.width $job.path
      $kb = [Math]::Round((Get-Item $job.path).Length / 1KB)
      $limit = $(if ($job.path -eq $thumb) { 100 } else { 250 })
      $warn = $(if ($kb -gt $limit) { "  WARNING: over $limit KB, try a lower -Quality" } else { "" })
      Write-Host ("wrote    {0} ({1}x{2}, {3} KB) from {4}{5}" -f $rel, $size.width, $size.height, $kb, $file.Name, $warn)
      if ($job.path -eq $thumb) { $thumbSize = $size }
    }
    $snippets += ('{{ src: "{0}", thumb: "{1}", width: {2}, height: {3}, alt: "" }}' -f (Get-Relative $full), (Get-Relative $thumb), $thumbSize.width, $thumbSize.height)
  } finally {
    $img.Dispose()
  }
}

Write-Host ""
Write-Host "For assets/data/data.js (width and height are the thumbnail's; write the alt text yourself):"
$snippets | ForEach-Object { Write-Host "  $_" }
