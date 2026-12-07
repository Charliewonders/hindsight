# Hindsight screens plan (Design Director v2, section 8, step 1)

Approved so far: direction A (Departure board), the Board H logo, and the system in `design/system.html`.

## Screen 1: the seal maker (web/index.html)

**The one idea:** your predictions are departures on your own board, and sealing one flips your words into its fingerprint.

Sections in order, and where the eye goes:
1. **Header:** Board H logo and HINDSIGHT on the left, "Called-it board" link on the right. Quiet.
2. **Hero:** the eye lands on "Call it now. Prove it later." (display size), then the one-line promise, then **Seal a prediction**. That's the primary action, and it jumps to the form.
3. **Your board ("On this device"):** the dark board, the page's one dark mass, so it's the second stop. Each saved key is a row with its opening date, topic, status (icon and words) and actions: Open it on Gno.land when ready, Download key, Remove. When the board is empty it shows one row marked Sample and says your seals will appear here. "Load a key file" sits under the board as a tertiary action.
4. **Seal a prediction (form):** topic, prediction (with a character count), date and time (with the UTC time spelled out), then the primary **Seal it** button.
5. **Seal ready (after sealing, the signature moment):** a board strip where 16 flaps show the start of your words and then flip, left to right, into the first 16 characters of the fingerprint. The full fingerprint sits underneath. Then two numbered steps, a real sequence: 1. Download my key (secondary), 2. Seal it on Gno.land (primary). Finally, "What gets sent" in a disclosure.
6. **How a prediction ends:** a definition list with icons: Called it, Missed, Kept closed. No cards.
7. **Why you can trust it:** a definition list of three points.
8. **Footer:** the small print and the source link.

One primary action per region: hero (Seal a prediction), form (Seal it), result step 2 (Seal it on Gno.land), board rows (Open it on Gno.land, only when ready).

## Screen 2: the realm pages on Gno.land (gnoweb)

Gno.land renders these from Markdown in its own style, which we can't change. Our part:
- Every status gets a drawn icon, an SVG `data:` image (the only image type gnoweb allows), beside its words. No emoji.
- Copy matches the seal maker: the same status names and the same verb ("Seal", "Open", "Mark as right").
