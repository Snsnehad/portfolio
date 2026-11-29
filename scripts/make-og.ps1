# Regenerates public/og.png (1200x630 social card) from og-card.html.
# Needs the dev server running (npm run dev) and Microsoft Edge installed.
$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { Write-Error 'Microsoft Edge not found'; exit 1 }

$out = Join-Path $PSScriptRoot '..\public\og.png' | Resolve-Path -ErrorAction SilentlyContinue
if (-not $out) { $out = Join-Path (Resolve-Path (Join-Path $PSScriptRoot '..\public')) 'og.png' }
$profileDir = Join-Path $env:TEMP 'portfolio-og-edge'

$p = Start-Process -FilePath $edge -PassThru -Wait -WindowStyle Hidden -ArgumentList @(
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1200,630', '--virtual-time-budget=8000', "--user-data-dir=$profileDir",
  "--screenshot=$out", 'http://localhost:5173/og-card.html'
)
Remove-Item -Recurse -Force $profileDir -ErrorAction SilentlyContinue
if (Test-Path $out) { Write-Output "Wrote $out" } else { Write-Error 'Screenshot failed: is the dev server running?'; exit 1 }
