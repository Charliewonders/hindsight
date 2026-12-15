# Hindsight

**Seal a prediction today. Open it later. Prove you called it.**

Hindsight is a Gno.land realm for sealed predictions. You write what you think will happen, and only a fingerprint of it goes on the chain. Nobody can read it, and you can't change it. When the day comes, you open it, the realm checks it word for word, and other people judge whether you called it. A public board ranks the best forecasters, and it also counts the predictions people never dared to open.

- **Live realm (Gno.land mainnet):** `https://gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight`
- **Also on the Onyx testnet:** `https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight` (add `?net=testnet` to the seal maker's address to use it)
- **Seal maker:** `https://charliewonders.github.io/hindsight/`
- **Built for:** Gnome Tavern Hackathon, December 2026

## Why it is built this way

| Problem | What Hindsight does |
|---|---|
| People claim "I knew it" after the fact | The fingerprint is on chain, with a block timestamp, before the event. |
| A sealed text could be guessed if it is short ("yes") | The fingerprint mixes in a random 24-character secret made in your browser. |
| Authors could quietly edit their prediction | Opening only succeeds if the text and secret give exactly the sealed fingerprint. |
| Authors could open only the ones that came true | A prediction left closed more than 7 days after its date shows as **Kept closed** and counts against its author on the board. |
| One person could rig the verdict | Authors can't judge their own predictions, each address votes once, and a verdict needs at least 3 votes. |
| Someone else could open your prediction | Only the wallet that sealed it can open it, even with the key file. |

## How to use it

1. Open the **seal maker** page. Type a public topic, your private prediction and the opening date.
2. Click **Seal it**. Your browser makes a secret and the fingerprint, and the board clatters your words into it. Nothing is sent anywhere.
3. Click **Download my key** and keep the file. It also stays saved in your browser.
4. Click **Seal it on Gno.land**. The realm's Actions page opens with everything filled in. Connect the Adena wallet and approve.
5. On the day, go back to the seal maker. Your departures board counts down to it; click **Open it on Gno.land**. Or use the realm's Actions page with the text and secret from your key file.
6. Anyone can visit the prediction's page and click **Mark as right** or **Mark as wrong**.

## Realm API

All writes are crossing functions (`cur realm`) and use `cur.Previous().Address()` as the caller.

| Function | What it does |
|---|---|
| `Seal(fingerprint, topic string, opensAt int64) int` | Stores a sealed prediction and returns its id. The fingerprint is hex `sha256(secret + ":" + text)`, the topic is public (80 bytes max), and `opensAt` is Unix seconds, between 5 minutes and 5 years from now. Each author can have at most 50 unopened predictions. |
| `Open(text, secret string) int` | Finds the prediction by fingerprint, checks the caller is its author and the time has come, then stores the text. Returns the id. |
| `Judge(id int, verdict string)` | Records `"right"` or `"wrong"` from someone other than the author, one vote per address. |
| `Fingerprint(text, secret string) string` | The same hash, for tools and tests. Calling it on a node sends your text to that node, so the seal maker computes it locally instead. |
| `Count() int`, `Get(id int) (Prediction, bool)` | Read helpers. |

Render paths: home (`""`), `p/<id>`, `u/<address>`, `board`, `all`.

User text is escaped with `gno.land/p/nt/markdown/sanitize/v0`, so a topic or prediction can't inject links or HTML into the page.

## Statuses

The statuses are Sealed, Ready to open, Kept closed, Awaiting verdict, Called it and Missed. A tie, or fewer than 3 votes, stays Awaiting verdict.

## Project layout

```
realm/              the Gno realm (deployed to Gno.land)
  hindsight.gno     state, Seal, Open, Judge
  render.gno        the pages gnoweb shows
  hindsight_test.gno
web/                the seal maker (static page, no server, no tracking)
scripts/
  gnodev-local.cmd  start a local chain with the realm (Windows)
  local-flow.sh     seal, open and judge on the local chain with test keys
DEPLOY.md           deploy steps
```

## Run it locally

You need the Gno toolchain (`gno`, `gnodev`, `gnokey`) from [github.com/gnolang/gno](https://github.com/gnolang/gno). Use the `chain/mainnet` branch to match the testnet.

```sh
cd realm
gno test . -v        # 9 tests: flow, ties, kept closed, validation, limits, escaping, pages, status icons
gnodev .             # local chain and website at http://127.0.0.1:8888/r/charliewonders/hindsight
```

The seal maker is a plain static page. Serve the `web/` folder with any static server and add `?gnoweb=http://127.0.0.1:8888&realm=/r/charliewonders/hindsight` to the URL to point it at your local chain.

On Windows, `gno` has path bugs when it downloads packages. `scripts/gnodev-local.cmd` works around them by running from inside the gno source tree's `examples` folder.

## Privacy

- The seal maker makes no network requests apart from loading its fonts. It has no analytics. Its Content Security Policy blocks all connections (`connect-src 'none'`).
- Your prediction and secret stay in your browser's local storage and in the key file you download, until you choose to open.
- Opening publishes the text and the secret. That is the point: anyone can then check the fingerprint themselves.

## License

MIT. Not made by or affiliated with Gno.land.
