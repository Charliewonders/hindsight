# Hindsight: final steps to the finish line

Written 15 Dec 2026. Follow in order. Every step has the link and the exact text.

**Deadline: 18 Dec 2026, 01:00 UTC** (DoraHacks shows 18 Dec 02:00 UTC+1, which is the same moment). Aim to finish everything by 17 Dec.

**Where things stand**

- Testnet: live at https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight
- Mainnet: deployed 15 Dec (block 2293584). It is **waiting for approval** by the Gno.land team, so https://gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight shows "not found" until they enable it. Nothing more to deploy.
- Website: https://charliewonders.github.io/hindsight/ (backup: https://hindsight-liart.vercel.app, blocked in Nigeria)
- Code: https://github.com/Charliewonders/hindsight
- DoraHacks build: half-filled form, blocked only by the missing video link.
- A watcher emails you when GNOT enters or leaves the deploy address (runs while the Claude app is open; stops itself after 31 Dec).

---

## Step 1. Record the demo video (today)

Full script with every sentence: https://github.com/Charliewonders/hindsight/blob/main/VIDEO-SCRIPT.md

**Before recording, open these 5 tabs in Chrome (the browser with Adena, set to the Onyx testnet):**

1. https://charliewonders.github.io/hindsight/
2. https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight
3. A prediction page from tab 2 (click any prediction there)
4. https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight:board
5. https://github.com/Charliewonders/hindsight

**Record:** press **Windows + Shift + R**, drag a box over the whole Chrome window, click **Start**. Stop with the **Stop** button, then click the **Save** icon and save to Desktop as `hindsight-demo.mp4`.

| Time | Do on screen | Say |
|---|---|---|
| 0:00 | Tab 1, top of the page | "Everyone says 'I knew it' after the fact. Hindsight makes you prove it. You seal a prediction today, and you open it on the day you pick." |
| 0:15 | Scroll to **What will you call?**, click **Bitcoin at the end of 2027** | "Pick a topic or write your own. The topic is public. The prediction stays secret." |
| 0:25 | Type `Bitcoin closes 2027 above 150,000 US dollars.` Date: 31 Dec 2027, 12:00 | "I write my call and choose when it opens." |
| 0:40 | Click **Seal it**, open **What gets sent** | "My browser mixes my words with a random secret and makes a SHA-256 fingerprint. Only the fingerprint, the topic and the date leave my computer." |
| 0:58 | Click **Download my key** | "This key is the only way to open it later, so I save it." |
| 1:08 | Click **Seal with Adena**, approve in Adena | "Then I seal it with my Adena wallet." |
| 1:20 | Scroll to **Your sealed calls** | "It's on Gno.land now. Nobody can read it, and I can't change a word." |
| 1:30 | Tab 2 | "The realm is the app. Its pages render straight from the chain." |
| 1:40 | Tab 3 | "When its day comes I open it. The realm recomputes the fingerprint and accepts only an exact match. Then others vote: called it or missed." |
| 2:00 | Tab 4, point at **Kept closed** | "And you can't hide your misses. A prediction left closed more than seven days counts against you." |
| 2:15 | Tab 5, scroll past the tests | "One Gno realm, nine tests, open source, live on testnet and submitted to mainnet. Call it now. Prove it later." |

Made a mistake? Pause 3 seconds and say the sentence again. Rules: no fake screens, real UI only, keep it under 3 minutes.

## Step 2. Upload to YouTube

1. Open https://studio.youtube.com, click **Create** (top right), then **Upload videos**, choose `Desktop\hindsight-demo.mp4`.
2. Title: `Hindsight: seal a prediction, prove you called it (Gnome Tavern, Gno.land)`
3. Description:
   ```
   Hindsight: seal a prediction today, open it later, prove you called it. Built on Gno.land for the Gnome Tavern hackathon.
   Try it: https://charliewonders.github.io/hindsight/
   Code: https://github.com/Charliewonders/hindsight
   ```
4. Click **No, it's not made for kids**, then **Next** three times.
5. Visibility: **Unlisted**. Click **Save**. Click the copy icon next to the video link.

## Step 3. Finish the DoraHacks submission

If the form was closed, open https://dorahacks.io/hackathon/gnome-tavern/detail and click **Submit Build** again.

1. Logo: click **Upload Logo**, choose `Desktop\hindsight-logo.png`.
2. Name: `Hindsight`. Tagline: `Seal a prediction today, open it later, and prove you called it, on Gno.land.`
3. Links: **+ GitHub Repo** `https://github.com/Charliewonders/hindsight`, **+ Website** `https://charliewonders.github.io/hindsight/` (the GitHub icon on it is fine), **+ Video** your YouTube link.
4. Tags (**Edit Tags**): remove **Other**, add **Social** and **Smart Contracts**.
5. Description: these 3 lines at the very top, then the text from https://github.com/Charliewonders/hindsight/blob/main/SUBMISSION.md under "Description:".
   ```
   Mainnet deployment link: https://gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight
   Mainnet realm or package path: gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight
   Testnet deployment link: https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight
   ```
6. Click **Create**. If asked, choose **Gnome Tavern Hackathon | Gno.land** and **Submit**.
7. Open it in a private window (Ctrl+Shift+N) to check every link opens without login.

## Step 4. Ask the Gno.land team to approve the mainnet package

1. Open https://discord.gg/gnoland, click **Accept Invite**, log in.
2. Click the channel **#gnome-tavern-hackathon** and send:
   ```
   Hi team, Hindsight is deployed to mainnet and waiting for approval: gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight (tx in block 2293584). Could an approver enable it? Thanks.
   ```
3. Ignore anyone who DMs you. Real staff answer in the channel and never ask for a recovery phrase.

## Step 5. When mainnet is approved: switch the website to mainnet

Check https://gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight. When it shows the Hindsight page with "0 sealed":

1. Open https://github.com/Charliewonders/hindsight/edit/main/web/net.js (log in to GitHub as Charliewonders).
2. Find the line `const DEFAULT_NET = "testnet";` and change it to `const DEFAULT_NET = "mainnet";`
3. Click **Commit changes**, then **Commit changes** again. GitHub Pages updates in about 2 minutes.
4. Open https://charliewonders.github.io/hindsight/ and press **Ctrl+F5**. In Adena, switch the network to **Mainnet** and seal one real prediction (costs well under 1 GNOT).

Until approval, leave the site on testnet. It works there and the judges can test it.

## Step 6. Make your GNOT safe (after Step 5, or by 18 Dec at the latest)

Your old recovery phrase was exposed and is also stored in gnokey on this computer.

1. In Chrome, click your profile picture (top right), then **Add**, and create a new profile.
2. In the new profile, open https://adena.app, install Adena, click **Create new wallet**. Write the new phrase on paper only. Never photograph or paste it.
3. In the new Adena, switch to **Mainnet** and copy your new `g1...` address.
4. In your old Chrome profile, open Adena, **Send**, **GNOT**, paste the new address, amount **47**, approve. About 2 GNOT stay for later actions on the deploy address.
5. After the hackathon, remove the key from this computer. In PowerShell:
   ```powershell
   & "$env:USERPROFILE\tools\bin-v181\gnokey.exe" delete hindsight
   ```
6. Delete the screenshot from 7 Dec that showed your words (Pictures\Screenshots, the Recycle Bin, and any phone or cloud backup).

## Step 7. After the deadline

- Results and payouts follow the DoraHacks page: https://dorahacks.io/hackathon/gnome-tavern/detail
- If you win, the organisers require KYC by **22 Dec**. Watch your email and DoraHacks messages (envelope icon, top right of DoraHacks).
- You can still update the video on DoraHacks before the deadline (your build, **Edit**, Video link).

## If something breaks

- Website won't load in Nigeria: use https://charliewonders.github.io/hindsight/ (not Vercel).
- Adena won't connect to the Playground: use Chrome, unlock Adena first, turn off other wallet extensions at `chrome://extensions`.
- Mainnet still not approved by 17 Dec: post again in #gnome-tavern-hackathon and say the deploy transaction is in block 2293584. The deploy itself is on chain before the deadline either way.
