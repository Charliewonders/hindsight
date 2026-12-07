# Hindsight: three directions (Design Director v2, gate 1)

Style tiles: `design/directions/a.html`, `b.html`, `c.html`. To rebuild them, run `python -I design/make_tiles.py`.

## Decisions shared by every direction (section 2)

- **The one feeling:** "I'm on the record." You feel confident and a little bold, because you can't take it back.
- **The one thing to do in five seconds:** understand "write a prediction, it stays locked until a date", and press Seal a prediction.
- **Where it sits on four scales:**
  - **Calm, not energetic:** it's about time passing. The verdict is the one loud moment.
  - **Precise, not warm:** it's a proof.
  - **Minimal, not rich:** one idea per screen.
  - **Serious with a wink:** about 60% serious and 40% playful, because the personality is honest, sharp and witty.
- **The default answer an average model would give, and why each direction avoids it:** a dark navy crypto page with a purple-to-blue gradient, Inter, "Predict the future on-chain", three icon cards (Seal, Reveal, Judge) and a glowing padlock. None of the three directions uses any of that.

## A. Departure board (recommended)

- **The idea:** this feels like a station departure board, because every prediction has a time it opens and a status, and you wait for it to arrive.
- **Signature moment:** when you seal, your words flip into their fingerprint letter by letter, like a split-flap board.
- **Type:** Big Shoulders Display (signage letters) with Public Sans (made for public information).
- **Colour:**
  - Base: cool grey-green.
  - The board: deep green with amber letters.
  - Buttons: dark green.
- **Why I recommend it:**
  - The departure board explains the product without words.
  - The flip turns the hard part (a fingerprint) into the fun part.
  - It's the furthest from Hushlot and the crypto default.
  - Swap test: put Polymarket's name on it and it no longer fits, because their product has no opening times.
- **Risk:** split-flap boards are a known motif. It stays ours only if the flip shows the real fingerprint and not decoration.

## B. Fingerprint tiles

- **The idea:** this feels like a Wordle result, because every prediction gets a face: its 64-character fingerprint drawn as 64 tiles you can share.
- **Signature moment:** the tiles appear as you seal, and change completely if one letter changes.
- **Type:** Unbounded (headlines) with Manrope.
- **Colour:** plum and sage on a lilac grey.
- **Strength:** the most shareable, and the "Called it" card posts well.
- **Risk:** it leans playful and game-like. It's close to the casino feel the brief rules out, and the tiles say nothing about time.

## C. The long view

- **The idea:** this feels like a long-term record, Long Bets style, because a prediction is a point on a timeline that runs from today to the day it opens.
- **Signature moment:** you drag your opening date along the line, and the sealed prediction travels there.
- **Type:** Newsreader with Hanken Grotesk.
- **Colour:** cobalt and marigold on cool grey.
- **Strength:** calm and serious, and the most credible.
- **Risk:** the quietest of the three, with the least wit. It would be our third serif-led entry in a row, after Hushlot and Receipts.

## Measured on the tiles (section 9)

| Check | A | B | C |
|---|---|---|---|
| Text contrast, every pair at least 4.5:1 | PASS (lowest 5.90) | PASS (lowest 5.78) | PASS (lowest 6.18) |
| Field borders at least 3:1 | PASS 3.24 | PASS 3.56 | PASS 3.07 |
| No sideways scrolling at 360px | PASS | PASS | PASS |
| Edges at least 16px from the screen on phones | PASS (20px) | PASS | PASS |
| Targets at least 44px tall | PASS | PASS | PASS |
| No text under 12px (smallest is 14px) | PASS | PASS | PASS |
| No emoji, no pure white, no pure black | PASS | PASS | PASS |
| No console errors | PASS | PASS | PASS |
| Speed (LCP, INP, CLS) | Not measured yet. That happens at the screens gate on the real page. | | |
