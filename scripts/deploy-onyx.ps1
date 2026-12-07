# Deploys the Hindsight realm to the Gno.land Onyx testnet with your own key.
# You type your recovery phrase and password yourself. Nothing is sent anywhere else.
$ErrorActionPreference = "Stop"
$gnokey  = "$env:USERPROFILE\tools\bin\gnokey.exe"
$keyname = "hindsight"
$addr    = "g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym"
$pkgpath = "gno.land/r/$addr/hindsight"

$list = & $gnokey list 2>$null | Out-String
if ($list -notmatch $addr) {
  Write-Host ""
  Write-Host "STEP 1 of 2: import your Adena wallet into gnokey (one time only)." -ForegroundColor Yellow
  Write-Host "Type your 12 recovery words when asked, then make a password for gnokey." -ForegroundColor Yellow
  Write-Host "Press Enter for any other question." -ForegroundColor Yellow
  & $gnokey add --recover $keyname
  $list = & $gnokey list | Out-String
  if ($list -notmatch $addr) {
    Write-Host "That recovery phrase gives a different address than $addr. Run gnokey delete $keyname and try again with the right words." -ForegroundColor Red
    exit 1
  }
}

Write-Host ""
Write-Host "STEP 2 of 2: deploying $pkgpath to Onyx. Type your gnokey password when asked." -ForegroundColor Yellow
& $gnokey maketx addpkg `
  -pkgpath $pkgpath -pkgdir "$PSScriptRoot\..\realm" `
  -gas-fee 1000000ugnot -gas-wanted 80000000 -max-deposit 50000000ugnot `
  -broadcast -chainid onyx-1 -remote https://rpc.onyx.testnets.gno.land:443 `
  $keyname
Write-Host ""
Write-Host "If you see OK! above, open: https://onyx.testnets.gno.land/r/$addr/hindsight" -ForegroundColor Green
