# World-class references for the screens gate

Mobbin is blocked on this account (it needs a paid plan). I looked at these live on 7 Dec 2026, through Firecrawl and the browser.

The first pass used Fatebook and Long Bets. The owner judged both "mid, not world class", and that's fair: they were picked because they're in the same category, not because they're well made. They're dropped.

## 1. Vestaboard (vestaboard.com), a split-flap product with world-class craft
- **What it does:** the board is the hero, shown full width and filmed in a real room. The headline is short and the type is thin and quiet. The object does the talking.
- **Lesson for Hindsight:** our hero is a sentence and a button, and the board sits underneath. The board should be the hero: the headline itself spelled out on flaps, at full width.

## 2. "The herd never sleeps", Elephant Skin (featured on Awwwards)
- **What it does:** a live departure board across the full width. Every character sits on its own tile, rows tick over on their own, and a status column changes as you watch.
- **Lesson for Hindsight:** our board rows set the topic as plain text in the board colour. A real board puts each character on a tile. The status should also feel live: a countdown ("Opens in 389 days") that ticks, not a fixed word.

## 3. SBB, the Swiss railway's signs and clocks (already in the brief)
- **What it does:** total clarity, one sans-serif typeface, and time as the main fact on every sign.
- **Lesson for Hindsight:** the opening time should be the loudest thing in each row, not the topic.

## What none of them has, and we keep
- **The seal moment:** your words flip into their fingerprint.
- **Proof on the chain** that the words never changed.

## 4. Open-source split-flap work (studied before rebuilding)
- **hello-mat.com "A realistic split-flap display"** (open source, by a design engineer): realism comes from tiles that really step through characters on a drum, not one rotate.
- **spite/SolariDisplay** on GitHub (CSS 3D Solari board by a well-known creative coder).
- **Applied:** every hero and seal tile now has a hinge line and clatters through characters before landing. The hero is a complete grid padded with blank tiles, like Vestaboard.

## Skill review (better-interface, 7 domains) and what was fixed
- Label in name: "Download the key for X" did not contain the visible "Download key". Now "Download key for X".
- The opening time was only in a hover tooltip. It's now shown in every row.
- Hover styles now sit behind `@media (hover:hover)`, so they don't stick on phones.
- Night board had a 1.08:1 edge against the page. It now has a hairline ring.
- The literal `#14201A` on board buttons is now the token `--board-action-ink`.
- Checked 7 Dec: keyboard Tab order is logical and every stop shows a visible ring. At a real 320px width nothing scrolls sideways. With text at 200%, nothing is clipped. Every field has a bound label and help text.
- Still not verified: a walk with a real screen reader (NVDA or VoiceOver).
