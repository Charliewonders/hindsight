# Gnome Tavern submission kit

Deadline: **18 Dec 2026, 01:00 UTC** (Thu 17 Dec, 5:00 pm Pacific). Submit by 16 Dec to leave room for problems.

Submitting is yours to do: on [the hackathon page](https://dorahacks.io/hackathon/gnome-tavern/detail), click **Submit Build** while logged in.

## Checklist (all required by the rules)

- [x] Realm live on the Gno.land testnet (deployed 7 Dec 2026, tx LDFDBB/FeC9VW2AWisFtAm6F1wr1z4hhtoWrfZGRMEw=)
- [x] Realm live on Gno.land mainnet (deployed at block 2293584, approved by the Gno.land team)
- [x] Public GitHub repo with this README
- [ ] Demo video uploaded (YouTube unlisted or public), link below
- [x] Name does not start with "Gno" (Hindsight is fine)
- [ ] At least one real prediction sealed, opened and judged on the testnet, so judges see a full example

## Fields to paste

**Name:** Hindsight

**One-line description:** Seal a prediction today, open it later, and prove you called it, on Gno.land.

**Deployment link:** `https://gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight` (mainnet; testnet copy at `https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight`)

**Seal maker:** `https://charliewonders.github.io/hindsight/`

**Repository:** `https://github.com/Charliewonders/hindsight`

**Demo video:** `<YouTube link>`

**Tags:** Gno.land, Social, Crypto / Web3

**Description:**

> Everyone says "I knew it" after the fact. Hindsight makes them prove it.
>
> You write a prediction, for example "Bitcoin closes 2027 above 150k". Your browser mixes it with a random secret and turns it into a SHA-256 fingerprint. Only that fingerprint, a public topic and an opening date go on Gno.land. Nobody can read the prediction, and you can't change it.
>
> On the day, you open it: the realm recomputes the fingerprint from your text and secret and only accepts an exact match. Then anyone else marks it right or wrong. With 3 or more votes, the majority decides: Called it or Missed. The Called-it board ranks forecasters.
>
> No hiding misses: a prediction left closed more than 7 days after its date shows as Kept closed and counts against its author.
>
> Built as one Gno realm whose `Render` pages are the app (home, prediction pages, people pages and the board), plus a static seal maker page that makes the fingerprint locally and hands the transaction to gnoweb's Actions page and the Adena wallet. Writes use `cur realm` with `cur.Previous()`, all user text is escaped with `p/nt/markdown/sanitize`, and 9 Gno tests cover the flow, ties, kept-closed records, validation, limits, escaping, every page and the drawn status icons.

## What judges score, and where we show it

| Criterion | Weight | Where Hindsight shows it |
|---|---|---|
| Technical quality | 40% | Commit and reveal checked on chain, fingerprint lookup so no ids to remember, author-only open, one vote per address, kept-closed honesty rule, escaped rendering, 9 tests. |
| User appeal | 20% | New Year timing, a shareable "called it" moment, a seal maker anyone can use, statuses with icons and words. |
| Creativity | 20% | Sealed predictions with a public honesty record; no other entry on the first page of builds does this. |
| Docs and demo | 20% | README with design reasons, DEPLOY.md, a 2-minute video that shows a real seal, open and verdict. |
