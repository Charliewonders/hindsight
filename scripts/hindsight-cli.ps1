# Seal or open a Hindsight prediction from its key file, signed with your gnokey key.
# Usage: hindsight.ps1 seal   or   hindsight.ps1 open
param([Parameter(Mandatory=$true)][ValidateSet("seal","open")][string]$Action)
$ErrorActionPreference = "Stop"
$gnokey  = "$env:USERPROFILE\tools\bin\gnokey.exe"
$keyname = "hindsight"
$pkgpath = "gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight"

Add-Type -AssemblyName System.Windows.Forms
$dlg = New-Object System.Windows.Forms.OpenFileDialog
$dlg.Title = "Pick your Hindsight key file"
$dlg.InitialDirectory = "$env:USERPROFILE\Downloads"
$dlg.Filter = "Hindsight key (hindsight-key-*.txt)|hindsight-key-*.txt|All text files|*.txt"
if ($dlg.ShowDialog() -ne "OK") { Write-Host "No file picked."; exit 1 }

$k = @{}
foreach ($line in Get-Content -LiteralPath $dlg.FileName -Encoding UTF8) {
  if ($line -match '^(topic|opensAt|prediction|secret|fingerprint): (.*)$') { $k[$matches[1]] = $matches[2] }
}
if (-not $k.fingerprint) { Write-Host "That is not a Hindsight key file." -ForegroundColor Red; exit 1 }

$common = @("-gas-fee","1000000ugnot","-gas-wanted","30000000","-broadcast","-chainid","onyx-1","-remote","https://rpc.onyx.testnets.gno.land:443")
if ($Action -eq "seal") {
  Write-Host "Sealing '$($k.topic)'. Type your gnokey password when asked." -ForegroundColor Yellow
  & $gnokey maketx call -pkgpath $pkgpath -func Seal -args $k.fingerprint -args $k.topic -args $k.opensAt @common $keyname
} else {
  Write-Host "Opening '$($k.topic)'. Type your gnokey password when asked." -ForegroundColor Yellow
  & $gnokey maketx call -pkgpath $pkgpath -func Open -args $k.prediction -args $k.secret @common $keyname
}
Write-Host ""
Write-Host "If you see OK! above, it worked: https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight" -ForegroundColor Green
