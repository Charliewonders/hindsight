# Deploys the Hindsight realm to Gno.land MAINNET (gnoland-1) with your own key.
# This spends real GNOT: under 0.1 GNOT of gas, plus a storage deposit of about
# 3 to 5 GNOT that stays locked while the realm exists. The deposit is capped at 8 GNOT.
# You type your gnokey password yourself. Nothing is sent anywhere else.
$ErrorActionPreference = "Stop"
$gnokey  = "$env:USERPROFILE\tools\bin-mainnet\gnokey.exe"
$keyname = "hindsight"
$addr    = "g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym"
$pkgpath = "gno.land/r/$addr/hindsight"
$remote  = "https://rpc.gno.land:443"

if (-not (Test-Path $gnokey)) { Write-Host "gnokey for mainnet not found at $gnokey" -ForegroundColor Red; exit 1 }

$list = & $gnokey list 2>$null | Out-String
if ($list -notmatch $addr) {
  Write-Host "The key '$keyname' for $addr isn't in gnokey on this computer." -ForegroundColor Red
  Write-Host "Run scripts\deploy-onyx.ps1 once first: it imports the same key you used on the testnet." -ForegroundColor Red
  exit 1
}

Write-Host ""
Write-Host "Your mainnet balance:" -ForegroundColor Yellow
& $gnokey query "bank/balances/$addr" -remote $remote
Write-Host "You need at least 6 GNOT (6000000ugnot). If the line above shows less, stop here." -ForegroundColor Yellow

Write-Host ""
Write-Host "About to publish $pkgpath on Gno.land MAINNET." -ForegroundColor Yellow
Write-Host "Mainnet paths are permanent, and this spends real GNOT." -ForegroundColor Yellow
$go = Read-Host "Type DEPLOY to continue, or anything else to stop"
if ($go -cne "DEPLOY") { Write-Host "Stopped. Nothing was sent."; exit 0 }

& $gnokey maketx addpkg `
  -pkgpath $pkgpath -pkgdir "$PSScriptRoot\..\realm" `
  -gas-fee 100000ugnot -gas-wanted 80000000 -max-deposit 8000000ugnot `
  -broadcast -chainid gnoland-1 -remote $remote `
  $keyname
Write-Host ""
Write-Host "If you see OK! above, open: https://gno.land/r/$addr/hindsight" -ForegroundColor Green
Write-Host "Then add these two lines to the top of your DoraHacks build Details:" -ForegroundColor Green
Write-Host "Mainnet deployment link: https://gno.land/r/$addr/hindsight"
Write-Host "Mainnet realm or package path: $pkgpath"
