#!/usr/bin/env bash
# Runs the full Hindsight flow on a LOCAL gnodev chain with throwaway test keys.
# Never point this at the testnet or mainnet.
#   GNOKEY  path to gnokey
#   KEYHOME gnokey home holding local test keys alice, bob, carol, dave
#   PASS    password of those local test keys
#   WAIT    seconds to wait before opening (default 330, the realm needs 5 minutes)
set -euo pipefail
PKG="gno.land/r/charliewonders/hindsight"
REMOTE="tcp://127.0.0.1:26657"
WAIT="${WAIT:-330}"

call() { # who func args...
  local who="$1" fn="$2"; shift 2
  local a=()
  for x in "$@"; do a+=(-args "$x"); done
  printf '%s\n' "$PASS" | "$GNOKEY" maketx call -pkgpath "$PKG" -func "$fn" "${a[@]}" \
    -gas-fee 1000000ugnot -gas-wanted 50000000 -broadcast -chainid dev -remote "$REMOTE" \
    -home "$KEYHOME" -insecure-password-stdin "$who" 2>&1 | grep -E "^\(|OK!|Error|panic|GAS USED" | head -4
}
# gnodev makes a block only when a transaction succeeds, and gnokey checks a call
# against the last block's time. After a wait, send 1ugnot from dave to dave so the
# chain clock moves forward before the next call.
tick() {
  local addr
  addr=$("$GNOKEY" list -home "$KEYHOME" | grep " dave " | grep -o 'g1[a-z0-9]*' | head -1)
  printf '%s
' "$PASS" | "$GNOKEY" maketx send -send 1ugnot -to "$addr"     -gas-fee 1000000ugnot -gas-wanted 2000000 -broadcast -chainid dev -remote "$REMOTE"     -home "$KEYHOME" -insecure-password-stdin dave 2>&1 | grep -E "OK!|Error" | head -1
}
fp() { printf '%s' "$2:$1" | sha256sum | cut -d' ' -f1; } # text secret

now=$(date +%s)
soon=$((now + 300 + 20))
TEXT1="Gno.land mainnet passes 1,000 deployed realms before July 2027"
SECRET1="demo-secret-0001-local"
TEXT2="A team from Lagos wins a major global hackathon in 2027"
SECRET2="demo-secret-0002-local"
TEXT3="It snows in London on Christmas Day 2027"
SECRET3="demo-secret-0003-local"

echo "== alice seals a prediction that opens in about 5 minutes"
call alice Seal "$(fp "$TEXT1" "$SECRET1")" "Gno.land growth by mid 2027" "$soon"
echo "== bob seals two long-term predictions"
call bob Seal "$(fp "$TEXT2" "$SECRET2")" "Hackathon winners in 2027" "$(date -d '2027-12-31 12:00 UTC' +%s)"
call bob Seal "$(fp "$TEXT3" "$SECRET3")" "London weather, Christmas 2027" "$(date -d '2027-12-25 12:00 UTC' +%s)"

echo "== alice tries to open too early (should fail)"
call alice Open "$TEXT1" "$SECRET1" || true
echo "== waiting $WAIT seconds for the opening time"
sleep "$WAIT"
tick
echo "== bob tries to open alice's prediction (should fail)"
call bob Open "$TEXT1" "$SECRET1" || true
echo "== alice opens with a changed word (should fail)"
call alice Open "${TEXT1/1,000/2,000}" "$SECRET1" || true
echo "== alice opens it for real"
call alice Open "$TEXT1" "$SECRET1"
echo "== three people judge it"
call bob Judge 1 right
call carol Judge 1 right
call dave Judge 1 wrong
echo "== done"
