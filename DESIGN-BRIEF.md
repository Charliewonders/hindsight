# Hindsight design brief (Design Director v2, section 11)

Facts are marked as facts. Items marked PROPOSED were researched or reasoned by Claude at the owner's request (7 Dec) and need the owner's yes.

**Product and promise:** Hindsight. Seal a prediction today, open it later, prove you called it. A Gno.land realm (its pages are rendered by gnoweb) plus a seal maker web page that makes the fingerprint in the browser.

**Audience and countries:** The Gnome Tavern judges on DoraHacks, and the Gno.land community. The hackathon is open worldwide. Language: English.

PROPOSED, in order:
1. **Gno.land builders and early users.** They already have an Adena wallet and testnet coins, and the retention prizes count real use after launch. Countries: South Korea (Onbloc, which makes the Adena wallet and GnoSwap, is in Seoul; Gno.land has held meetups there), Europe (Belgrade, Paris and Berlin meetups and team) and Japan (a Tokyo meetup). No published counts exist, so this comes from where events and partners are, not user numbers.
2. **Crypto-native prediction fans.** Polymarket's base is described as crypto-native, mostly male and aged 25 to 45. Search interest in prediction markets is highest in India, the US, Singapore, the UAE and South Korea. That measures searches, not users.
3. **Forecasting hobbyists** (the Metaculus and Fatebook crowd). They care most about honest track records, but needing a wallet is a big barrier for them until mainnet.

Honest limit: the general public is out of reach while Hindsight needs a crypto wallet. Design for group 1, and make the shareable result clear enough to pull in groups 2 and 3.

**Job to be done:** Lock in a prediction now so nobody can read it or change it, then prove later that you called it, with others judging the result.

**Personality (PROPOSED):**
- **It IS:** honest, sharp and witty. The whole point is that you can't fake a track record, and it says so with a dry wink.
- **It is NOT:** a casino, smug or cryptic. No betting energy, because no money is staked. No gloating, because misses are shown too. No crypto jargon, because a beginner must get it in five seconds.

**Competitors and references (PROPOSED):**
- **Competitors:** Polymarket and Kalshi (real-money markets: the casino feel to stay away from). Metaculus, Fatebook and Long Bets (forecasting and public predictions). None of them hides the prediction until a set date. That is Hindsight's difference.
- **Best in category:**
  - **Long Bets (Long Now Foundation):** the closest idea, a public prediction with a date and an argument. Learn its gravity and slow time, and how a single prediction gets its own page.
  - **Metaculus:** learn clear resolution states and a calm structure for many questions.
  - **Fatebook:** learn speed, making a prediction in seconds with almost no form.
- **From other fields:**
  - **Wordle's share result:** learn how one small result became something people post. This is the model for the "Called it" moment.
  - **Swiss railway (SBB) clocks and signs:** learn how time is made legible, with one iconic object and colour used with restraint.

**Existing assets, tokens or Design Law (they win conflicts):**
- No logo yet, so section 7 (brand mark) applies.
- The universal design rules: no Inter, Instrument Serif, Geist or monospace; weights 400 and 700 only; at most four type sizes; no em dashes, pills, badges or dividers; no borders around every card; one 8px radius; 44px targets; status always pairs an icon with words; motion only in the landing hero; never a pure white page.
- Never reuse an earlier entry's look. Hushlot used Fraunces + Onest, warm paper and a wax seal. Receipts used Literata + Bricolage Grotesque.

**Stack:**
- Realm: Gno. Its pages are Markdown that gnoweb renders, so their fonts and colours can't be changed.
- Seal maker: static HTML, CSS and JS, published free on GitHub Pages. Fonts come from Google Fonts. The CSP allows no network calls.
- Wallet: Adena. Testnet: Onyx (`onyx-1`).

**Constraints:**
- Deadline: 18 Dec 2026, 01:00 UTC. Aim to submit by 16 Dec.
- Free tools only. The owner is a beginner, deploys themselves and keeps their own keys.
- Judging weights: technical 40, user appeal 20, creativity 20, docs and demo 20.
- The name must not start with "Gno".

## Conflicts between the rule and existing decisions (owner to settle)

1. **Fonts:** Design Director's vetted font pairs include Instrument Serif and Geist, which the universal rules ban. My plan is to follow the universal rules and avoid both.
2. **Pure white: SETTLED.** The owner decided "never pure white" for hackathons.
3. **Emoji: SETTLED.** The owner decided "emojis are forbidden forever". All emoji were removed (commit ce2df5a). Gno.land pages do accept small SVG images, so the chosen direction can add drawn status icons there.
4. **Eye-chart version:** the current eye-chart design (commit c12e71e) was made before this rule. It breaks the rule in four places: one font family, pure #000 in dark mode, emoji, and a centered hero. It goes back through the three-directions gate.
