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

## Human-touch gate (hard rule, 7 Dec): "Would a template make this?"

| Element | Template would make it? | What it is now |
|---|---|---|
| Hero headline | No | Split-flap tiles that clatter into place, on a full grid padded with blank tiles |
| Hero lead and black button beside the board | **Yes, failed** | The button moved inside the board with board microcopy: "No refunds. No edits. No take-backs." The longer explanation sits below as plain text |
| Bare board rectangle | **Yes, failed** | A "Departures" header with a hand-drawn station clock showing your device's time (it moves once a minute, so nothing animates), and four screw heads that fix every board to the wall |
| "On this device" section title | **Yes, failed** | "Your departures", plus a line saying why to download keys: "so a cleared browser can't strand you" |
| Empty-state note | **Yes, failed** | "Nothing sealed yet. This sample shows where yours will wait for its day." |
| Board rows | No | Date and time first (as on station signs), plus a live countdown |
| Seal moment | No | Your words clatter into the first 16 characters of the fingerprint |

**The human touch, in one line:** it's a station departure board for your predictions, with a real clock, screws in the wall and a sense of humour about having no take-backs.


**Screens gate: APPROVED by the owner on 7 Dec 2026 (version 3, commit f1950f4).**
