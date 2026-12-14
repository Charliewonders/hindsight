# Deploying Hindsight

Deploying puts the realm on the Gno.land testnet (Onyx, chain id `onyx-1`) under your own address. The transaction is signed by **your** wallet, so these steps are yours. Claude never sees your recovery phrase or password.

Cost: free. You pay testnet coins from the faucet, not money. The deploy locks a small storage deposit, also in test coins.

## Before you start (once)

1. Install the **Adena** wallet extension from [adena.app](https://adena.app) in Chrome or Edge.
2. Click the Adena icon, then **Create new wallet**. Write the recovery phrase on paper. Never paste it into a chat, a file or an email.
3. In Adena, open the network menu (top of the wallet) and choose the **Gno.land testnet** (Onyx, `onyx-1`).
4. Copy your address (it starts with `g1`).
5. Go to [faucet.gno.land](https://faucet.gno.land), choose the current testnet, paste your address and click to request coins.
6. Send Claude your `g1...` address. Claude runs `scripts/set-address.sh g1...`, which puts your address into the realm path and the seal maker, re-runs the tests and commits.

## Deploy the realm with the Playground (recommended, no terminal)

1. Open [play.gno.land](https://play.gno.land).
2. Delete the sample file. Create the files `gnomod.toml`, `hindsight.gno` and `render.gno`, and paste in the contents of the same files from the `realm/` folder. Skip `hindsight_test.gno`.
3. Click **Deploy**.
4. Set the package path to `gno.land/r/<your g1 address>/hindsight`, exactly as written in `realm/gnomod.toml`.
5. Choose the testnet as the network, click **Deploy**, then approve in the Adena pop-up.
6. Wait about 10 seconds, then open `https://latest.testnets.gno.land/r/<your g1 address>/hindsight`. You should see the Hindsight home page with **0 sealed**.

If the page says the package is unknown after a minute, look it up at `https://gpas.latest.testnets.gno.land` by its exact path to see why.

## Deploy to Gno.land mainnet (required for judging)

Since 11 December every Gnome Tavern build must also be on mainnet (`gnoland-1`) by 18 December, 01:00 UTC. Use the **same Adena account** that deployed on the testnet: free mainnet GNOT is only sent to that address.

**Cost:** real GNOT. Gas is under 0.1 GNOT. The storage deposit is about 3 to 5 GNOT and stays locked while the realm exists. Have at least 6 GNOT before you start.

**Safety:** your recovery phrase was shown on screen once before. Anyone who saw it could move GNOT out of this account. Deploy soon after the GNOT arrives, and keep only what the deploy needs in this account.

1. Check your mainnet balance: in Adena, switch the network to **Gno.land mainnet**. Your balance is on the main screen. It is 0 until the organisers' GNOT arrives (16 Dec, 13:00 UTC, only for builds submitted on DoraHacks before 16 Dec, 01:00 UTC).
2. Open [play.gno.land](https://play.gno.land). Create `gnomod.toml`, `hindsight.gno` and `render.gno` with the contents of the same files in `realm/`, exactly as in the testnet steps above.
3. Click **Deploy**. Set the package path to `gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight`. Mainnet paths are permanent, so check it twice.
4. Choose **Mainnet** as the network, click **Deploy**, then check the fee in the Adena pop-up and approve.
5. Wait about 10 seconds, then open https://gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight. You should see the Hindsight home page with **0 sealed**.
6. On DoraHacks, go to My BUIDLs, your build, Edit, Details. Add these two lines at the very top, then save:

```
Mainnet deployment link: https://gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight
Mainnet realm or package path: gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight
```

7. Tell Claude it is live. Claude sets `DEFAULT_NET` in `web/net.js` to `"mainnet"`, so the website seals and judges on mainnet, and republishes it. Until then, any page opens on mainnet by adding `?net=mainnet` to its address.

If you use gnokey instead of the Playground, `scripts/deploy-mainnet.ps1` checks your balance, asks you to type DEPLOY, and caps the deposit at 8 GNOT.

## Or deploy with gnokey (terminal)

Onyx rejects transactions from gnokey older than v1.7.1 ("non-canonical encoding"). Build gnokey from current `master`. `gnokey add --recover` shows the recovery phrase on screen as you type it, so never screenshot that window. `scripts/deploy-onyx.ps1` runs the whole deploy on Windows.

Only if you prefer a terminal. You import your own key, and the password prompt is typed by you.

```sh
gnokey add --recover mykey          # you type your recovery phrase yourself
cd realm
gnokey maketx addpkg \
  -pkgpath "gno.land/r/<your g1 address>/hindsight" \
  -pkgdir . \
  -gas-fee 10000000ugnot -gas-wanted 50000000 \
  -max-deposit 5000000ugnot \
  -broadcast -chainid onyx-1 -remote https://rpc.latest.testnets.gno.land:443 \
  mykey
```

## Publish the seal maker (GitHub Pages, free)

1. On GitHub, create a **public** repository called `hindsight` under your account (the contest needs a public repo anyway).
2. Push this folder to it (Claude can do this once you say yes).
3. In the repository, open **Settings**, then **Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**. The included workflow (`.github/workflows/pages.yml`) publishes the `web/` folder on every push to `main`.
4. After about a minute the page is live at `https://charliewonders.github.io/hindsight/`.

## Check it works on the testnet

1. Open the seal maker, seal a test prediction that opens in 10 minutes, and approve in Adena.
2. Refresh the realm page: **1 sealed**, with the topic under **Opening soon**.
3. After 10 minutes, click **Open it on Gno.land** on the seal maker and approve.
4. Ask two or three friends (or a second and third Adena account funded from the faucet) to click **Mark as right** on the prediction page. Three votes give a verdict.

## Testnet resets

The rules warn the testnet can be reset. If that happens, repeat **Deploy the realm**. Predictions sealed on the old chain are gone, so seal them again from your key files' text.
