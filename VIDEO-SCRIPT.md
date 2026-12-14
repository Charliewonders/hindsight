# Demo video: how to prepare, record and upload it

Target length: about 2 minutes 30 seconds, never more than 3 minutes. Real screens only, no slides and no AI-made footage. Speak slowly and plainly.

## 1. Prepare (once, at least 1 hour before you record)

The realm on the testnet has no predictions yet, so the video needs one real prediction that is already sealed, opened and judged. Only its author can open it, and the author cannot vote, so you need three other wallet accounts to vote.

1. **Make three voter accounts.** Open Adena, click your account name at the top, then **Add account**. Do it three times. Each one gets its own `g1...` address. You do not need a new recovery phrase.
2. **Fund them.** For each new account, copy its address, open [faucet.gno.land](https://faucet.gno.land), choose the Onyx testnet, paste the address and request coins. Fund your main account too if it is low.
3. **Seal the demo prediction.** Switch Adena back to your main account (`g1jzzw...`). Open https://charliewonders.github.io/hindsight/, scroll to **Seal a prediction**, and type:
   - Topic: `Hindsight demo: sealed before the deadline`
   - Prediction: `This prediction gets opened and judged on Gno.land before the Gnome Tavern deadline.`
   - Opens on: today. At: 10 minutes from now (the realm needs at least 5).
   Click **Seal it**, click **Download my key**, then **Seal with Adena** and approve. If Adena fails, use **Seal it with PowerShell instead**.
4. **Open it.** Wait until the time passes. In **Your sealed calls** the row shows **Ready to open**. Click **Open with Adena** and approve in Adena. Note the prediction's number: on the realm it is the number after `:p/`, for example `:p/1`.
5. **Vote three times.** Switch Adena to voter account 1. Open the guide (https://charliewonders.github.io/hindsight/guide.html#judge), type the prediction's number and click **Mark as right**, then approve. (Or click **Mark as right** on the prediction's page on the realm.) Repeat with voter accounts 2 and 3. The prediction now shows **Called it**.
6. **Check the board.** Open the realm's board page. Your address is listed with one call.

## 2. Set up the recording

- **Tool:** Clipchamp (built into Windows 11, free). Open it, click **Record**, then **Screen and camera** (turn the camera off) or **Screen**. It records your voice and adds captions later. OBS Studio also works.
- **Screen:** 1920 x 1080. Chrome only, one window, maximised. Hide the bookmarks bar (Ctrl + Shift + B). Close every other tab.
- **Quiet:** Windows Focus on (no pop-ups). Phone on silent. Mute Slack, email and Discord.
- **Privacy:** never show your recovery phrase, gnokey password, email inbox or other accounts. Adena approval windows are fine to show.
- **Tabs to open in order:**
  1. https://charliewonders.github.io/hindsight/
  2. https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight
  3. The demo prediction's page: the realm address followed by `:p/` and its number
  4. The realm board: the same address followed by `:board`
  5. https://github.com/Charliewonders/hindsight
- **Do a 20-second test recording** and play it back. Check that your voice is clear and the text is readable.

## 3. Shot list and what to say

Record in one take if you can. If you make a mistake, pause for 3 seconds and repeat the sentence. You cut the mistake out later.

| Time | Do this on screen | Say this |
|---|---|---|
| 0:00 | Tab 1, top of the page. Reload it so the ticket's words turn into the fingerprint. | "Everyone says 'I knew it' after the fact. Hindsight makes you prove it. You seal a prediction today, and you open it on the day you pick." |
| 0:15 | Scroll slowly to **What will you call?** and click the chip **Bitcoin at the end of 2027**. | "Pick a topic or write your own. The topic is public. The prediction itself stays secret." |
| 0:25 | In the form, type the prediction: `Bitcoin closes 2027 above 150,000 US dollars.` Set the date to 31 Dec 2027, 12:00. | "I write my call and choose when it opens. This one opens on the last day of 2027." |
| 0:40 | Click **Seal it**. Let the words scramble into the fingerprint. Open **What gets sent**. | "My browser mixes my words with a random secret and makes a SHA-256 fingerprint. Only the fingerprint, the topic and the date leave my computer." |
| 0:58 | Click **Download my key**. Point at the secret field and click **Show**, then **Hide**. | "This key is the only way to open it later, so I save it." |
| 1:08 | Click **Seal with Adena**. Approve in the Adena window. | "Then I seal it with my Adena wallet. It costs a fraction of a test coin." |
| 1:20 | Scroll to **Your sealed calls**. The new row says **Sealed** and counts down. | "It's on Gno.land now. Nobody can read it, and I can't change a word." |
| 1:30 | Tab 2, the realm home page. Point at the counts and **Opening soon**. | "The realm is the app. Its pages render straight from the chain." |
| 1:40 | Tab 3, the demo prediction page. Point at the line **The text matches the fingerprint**, the three votes and **Called it**. | "Here is one I sealed earlier. When its day came I opened it. The realm recomputed the fingerprint and accepted only an exact match. Three people voted, and the majority says: called it." |
| 2:00 | Tab 4, the board. Point at the **Kept closed** column. | "And you can't hide your misses. A prediction left closed for more than seven days counts against you." |
| 2:15 | Tab 5, the README. Scroll past the test list. | "One Gno realm, nine tests, a seal maker that works in any browser, all open source. Call it now. Prove it later." |
| 2:30 | Stop recording. | |

## 4. Edit

1. In Clipchamp, drag the recording onto the timeline.
2. Cut the dead air at the start and end, and any mistakes.
3. Click **Captions** on the right, then **Turn on auto captions**, language English. Read them through and fix any wrong words (Gno.land, Adena, SHA-256).
4. No music. No zoom effects.
5. Click **Export**, choose **1080p**.

## 5. Upload

1. Go to [youtube.com/upload](https://www.youtube.com/upload) and pick the exported file.
2. Title: `Hindsight: sealed predictions on Gno.land`
3. Description:
   ```
   Seal a prediction today, open it on the day you pick, and prove you called it. Built for the Gnome Tavern hackathon on the Gno.land testnet.
   Seal maker: https://charliewonders.github.io/hindsight/
   Realm: https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight
   Code: https://github.com/Charliewonders/hindsight
   ```
4. Audience: **No, it's not made for kids**.
5. Visibility: **Unlisted** (or Public). Click **Save**.
6. Copy the link. Open it in a private window to check it plays without signing in.
