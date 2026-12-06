#!/usr/bin/env bash
# Usage: scripts/set-address.sh g1youraddress...
# Puts the deployer's address into the realm path and the seal maker.
set -euo pipefail
addr="${1:-}"
if ! [[ "$addr" =~ ^g1[02-9ac-hj-np-z]{38}$ ]]; then
  echo "Give a gno.land address: g1 followed by 38 characters" >&2; exit 1
fi
cd "$(dirname "$0")/.."
sed -i "s#^module = \".*\"#module = \"gno.land/r/$addr/hindsight\"#" realm/gnomod.toml
sed -i "s#realm: \"/r/[^\"]*\"#realm: \"/r/$addr/hindsight\"#" web/app.js
sed -i "s#https://latest.testnets.gno.land/r/<address>/hindsight#https://latest.testnets.gno.land/r/$addr/hindsight#" README.md
grep -n "module\|realm:" realm/gnomod.toml web/app.js
