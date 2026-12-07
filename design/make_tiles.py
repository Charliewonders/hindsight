"""Builds the three Hindsight direction style tiles (Design Director v2, section 3).
Run: python -I design/make_tiles.py   (writes design/directions/a.html, b.html, c.html)
"""
import pathlib

OUT = pathlib.Path(__file__).parent / "directions"
FP = "2fe8e9c74ba836646290b68bc4c86174abe13c270c4b69f1bf0ef007e35d5807"  # sample fingerprint

ICON = {
    "lock": '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    "target": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    "cross": '<path d="M6 6l12 12M18 6L6 18"/>',
    "alert": '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.2v.3"/>',
    "spin": '<path d="M12 3a9 9 0 1 0 9 9"/>',
}


def icon(name, cls="ic"):
    return (f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICON[name]}</svg>')


BASE_CSS = """
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--canvas);color:var(--ink);font:400 var(--t2)/1.55 var(--text);font-variant-numeric:tabular-nums}
::selection{background:var(--tint);color:var(--ink)}
a{color:var(--action);text-decoration-thickness:2px;text-underline-offset:.2em}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px;border-radius:var(--r)}
.wrap{max-width:72rem;margin:0 auto;padding:0 20px}
.tilebar{background:var(--section);color:var(--body);font-size:var(--t1)}
.tilebar .wrap{display:flex;flex-wrap:wrap;gap:4px 16px;align-items:center;min-height:52px;padding-top:8px;padding-bottom:8px}
.tilebar b{color:var(--ink)}
.sample{font-size:var(--t1);color:var(--body)}
.ic{width:20px;height:20px;flex:none}
.status{display:inline-flex;align-items:center;gap:8px;font-weight:700}
.sheet{padding-top:56px;padding-bottom:72px}
.sheet h2{font:700 var(--t1)/1.3 var(--text);color:var(--body);margin:0 0 16px}
.grid{display:grid;gap:24px}
@media(min-width:900px){.grid{grid-template-columns:1fr 1fr}}
.card{background:var(--card);border-radius:var(--r);padding:24px}
.card h3{font:700 var(--t3)/1.2 var(--display);margin:8px 0 12px;letter-spacing:var(--track3)}
.meta{color:var(--body);font-size:var(--t1);margin:0}
.verdict{display:flex;flex-wrap:wrap;gap:4px 16px;white-space:nowrap;margin-top:16px;color:var(--body);font-size:var(--t1)}
.btns{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.btnlabel{display:block;font-size:var(--t1);color:var(--body);margin-top:6px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:var(--r);font:700 var(--t2)/1 var(--text);border:2px solid var(--action);background:var(--action);color:var(--action-ink);cursor:pointer;text-decoration:none}
.btn.is-hover{background:var(--action-hover);border-color:var(--action-hover)}
.btn.is-focus{outline:3px solid var(--ink);outline-offset:3px}
.btn.is-pressed{background:var(--action-hover);border-color:var(--action-hover);transform:translateY(1px)}
.btn.is-disabled{background:var(--section);border-color:var(--section);color:var(--body);cursor:not-allowed;text-decoration:line-through;text-decoration-thickness:2px}
.btn.secondary{background:transparent;color:var(--action)}
.btn.tertiary{background:transparent;border-color:transparent;color:var(--action);text-decoration:underline;padding:0 8px}
.field label{display:block;font-weight:700;margin:0 0 6px}
.field input{width:100%;min-height:48px;font:inherit;color:var(--ink);background:var(--canvas);border:2px solid var(--hairline);border-radius:var(--r);padding:10px 12px}
.field input[aria-invalid=true]{border-color:var(--danger)}
.err{display:flex;gap:8px;align-items:flex-start;color:var(--danger);font-weight:700;font-size:var(--t1);margin:8px 0 0}
.err .ic{margin-top:1px}
.spec{display:grid;gap:18px}
.spec p{margin:0}
.spec .k{display:block;font-size:var(--t1);color:var(--body)}
.s4{font:700 var(--t4)/1 var(--display);letter-spacing:var(--track4)}
.s3{font:700 var(--t3)/1.2 var(--display);letter-spacing:var(--track3)}
.s2{font-size:var(--t2)}
.s1{font-size:var(--t1)}
.sig{margin-top:12px;color:var(--body);font-size:var(--t1);max-width:40rem}
@media(prefers-reduced-motion:no-preference){.btn{transition:background-color .15s ease-out}}
"""


def sheet(d):
    return f"""
<section class="sheet wrap" aria-label="Style tile parts">
  <div class="grid">
    <div>
      <h2>A prediction card</h2>
      <div class="card">
        <span class="status">{icon('lock')} Sealed</span>
        <h3>Bitcoin price at the end of 2027</h3>
        <p class="meta">Opens 31 Dec 2027, 12:00 UTC. By g1tq49…zzhv.</p>
        <p class="sample">Sample</p>
      </div>
      <div class="card" style="margin-top:16px">
        <span class="status" style="color:var(--ok)">{icon('target')} Called it</span>
        <h3>Gno.land growth by mid 2027</h3>
        <p class="meta">"Gno.land mainnet passes 1,000 deployed realms before July 2027."</p>
        <div class="verdict"><span>2 right</span><span>1 wrong</span><span>The text matches its seal</span></div>
        <p class="sample">Sample</p>
      </div>
    </div>
    <div>
      <h2>Buttons, in every state</h2>
      <div class="card">
        <div class="btns">
          <span><a class="btn" href="#">Seal it</a><span class="btnlabel">Default</span></span>
          <span><a class="btn is-hover" href="#">Seal it</a><span class="btnlabel">Hover</span></span>
          <span><a class="btn is-focus" href="#">Seal it</a><span class="btnlabel">Focus</span></span>
          <span><a class="btn is-pressed" href="#">Seal it</a><span class="btnlabel">Pressed</span></span>
          <span><span class="btn is-disabled" aria-disabled="true">Seal it</span><span class="btnlabel">Disabled</span></span>
          <span><span class="btn" aria-busy="true">{icon('spin')} Sealing</span><span class="btnlabel">Loading</span></span>
        </div>
        <div class="btns" style="margin-top:20px">
          <span><a class="btn secondary" href="#">Download my key</a><span class="btnlabel">Secondary</span></span>
          <span><a class="btn tertiary" href="#">Load a key file</a><span class="btnlabel">Tertiary</span></span>
        </div>
      </div>
      <h2 style="margin-top:32px">A form field with an error</h2>
      <div class="card field">
        <label for="t-{d['id']}">Topic, everyone sees this</label>
        <input id="t-{d['id']}" aria-invalid="true" aria-describedby="e-{d['id']}" placeholder="Bitcoin price at the end of 2027">
        <p class="err" id="e-{d['id']}">{icon('alert')} Add a short public topic, for example: Bitcoin price at the end of 2027.</p>
      </div>
    </div>
  </div>
  <h2 style="margin-top:40px">Type: the only four sizes</h2>
  <div class="card spec">
    <p><span class="k">Display, {d['dname']} 700, {d['t4label']}</span><span class="s4">Prove it later.</span></p>
    <p><span class="k">Title, {d['dname']} 700, {d['t3label']}</span><span class="s3">Gno.land growth by mid 2027</span></p>
    <p><span class="k">Body, {d['tname']} 400 and 700, {d['t2label']}</span><span class="s2">Only a fingerprint goes on the chain, so nobody can read your prediction and you <b>can't change it</b>.</span></p>
    <p><span class="k">Small, {d['tname']} 400, {d['t1label']}</span><span class="s1">Opens 31 Dec 2027, 12:00 UTC. 0123456789</span></p>
  </div>
</section>"""


def page(d):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hindsight direction {d['letter']}: {d['name']}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{d['fonts']}&display=swap">
<style>
:root{{{d['vars']}--r:8px;}}
{BASE_CSS}
{d['css']}
</style>
</head>
<body>
<div class="tilebar"><div class="wrap"><b>Direction {d['letter']} of 3: {d['name']}</b><span>{d['idea']}</span></div></div>
{d['hero']}
{sheet(d)}
</body>
</html>
"""


# ---------- A: Departure board ----------
def flaps(s):
    return "".join(f'<span class="flap">{c.upper()}</span>' for c in s)


A = dict(
    id="a", letter="A", name="Departure board",
    idea="Predictions are departures: each has a time it opens and a status, like a station board.",
    fonts="family=Big+Shoulders+Display:wght@700&family=Public+Sans:wght@400;700",
    dname="Big Shoulders Display", tname="Public Sans",
    t4label="96px", t3label="28px", t2label="17px", t1label="14px",
    vars="--canvas:#E8EBE7;--section:#DCE1DB;--card:#F3F5F2;--ink:#14201A;--body:#3A4842;--action:#14201A;--action-hover:#2E3E36;--action-ink:#F3F5F2;--support:#E9B949;--tint:#F1DCA4;--hairline:#7E8B84;--danger:#A1281E;--ok:#1E6B45;--board:#16231D;--board-ink:#E9B949;--board-soft:#A9B7AF;"
         "--display:'Big Shoulders Display',Impact,sans-serif;--text:'Public Sans','Segoe UI',sans-serif;--t1:.875rem;--t2:1.0625rem;--t3:1.75rem;--t4:clamp(3.5rem,9vw,6rem);--track3:0;--track4:-.005em;",
    css="""
.hero{padding-top:48px}
.top{display:grid;gap:24px;align-items:end}
@media(min-width:900px){.top{grid-template-columns:1.2fr 1fr;gap:48px}}
.hero h1{font:700 var(--t4)/.95 var(--display);margin:0;letter-spacing:var(--track4);text-wrap:balance;max-width:14ch}
.lead{max-width:36rem;color:var(--body);margin:0 0 24px}
.board{background:var(--board);color:var(--board-ink);border-radius:var(--r);margin:40px 0 0;padding:20px 20px 24px}
.brow{display:grid;grid-template-columns:9rem 1fr 10rem;gap:16px;align-items:baseline;padding:10px 0}
.bhead{color:var(--board-soft);font:700 var(--t1)/1 var(--text);letter-spacing:.06em;text-transform:uppercase;padding-top:0}
.bcell{font:700 var(--t3)/1.1 var(--display);letter-spacing:.02em;text-transform:uppercase}
.bstat{display:inline-flex;gap:8px;align-items:center;font:700 var(--t2)/1 var(--text);color:var(--board-soft)}
.bstat.ok{color:#8FD3A8}
.flaps{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}
.flap{display:inline-grid;place-items:center;width:1.1em;height:1.5em;background:#22332B;border-radius:4px;font:700 var(--t3)/1 var(--display);color:var(--board-ink)}
.flaps{gap:5px;margin-top:10px}
.bnote{color:var(--board-soft);font-size:var(--t1);margin:16px 0 0}
@media(max-width:700px){.brow{grid-template-columns:1fr auto}.brow .btopic{grid-column:1/-1;order:3}.bhead .btopic{display:none}}
@media(prefers-reduced-motion:no-preference){.flap{animation:flip .5s ease-out both}.flap:nth-child(2n){animation-delay:.05s}.flap:nth-child(3n){animation-delay:.1s}}
@keyframes flip{from{transform:rotateX(90deg)}to{transform:rotateX(0)}}
""",
    hero=f"""
<header class="hero wrap">
  <div class="top">
  <h1>Call it now. Prove it later.</h1>
  <div><p class="lead">Seal a prediction for 2027 on Gno.land. Nobody can read it, you can't change it, and on the day everyone judges it.</p>
  <a class="btn" href="#">Seal a prediction</a></div>
  </div>
  <div class="board" role="table" aria-label="Sample predictions board">
    <div class="brow bhead" role="row"><span role="columnheader">Opens</span><span class="btopic" role="columnheader">Topic</span><span role="columnheader">Status</span></div>
    <div class="brow" role="row"><span class="bcell" role="cell">01 Jul 27</span><span class="bcell btopic" role="cell">Gno.land growth by mid 2027</span><span class="bstat ok" role="cell">{icon('target')} Called it</span></div>
    <div class="brow" role="row"><span class="bcell" role="cell">25 Dec 27</span><span class="bcell btopic" role="cell">London weather, Christmas 2027</span><span class="bstat" role="cell">{icon('lock')} Sealed</span></div>
    <div class="brow" role="row"><span class="bcell" role="cell">31 Dec 27</span><span class="bcell btopic" role="cell">Bitcoin price at the end of 2027
      <span class="flaps" aria-label="Fingerprint">{flaps(FP[:16])}</span></span><span class="bstat" role="cell">{icon('lock')} Sealing</span></div>
    <p class="bnote">Sample board. Signature moment: when you seal, your words flip into their fingerprint, letter by letter, like a station board.</p>
  </div>
</header>""",
)

# ---------- B: Fingerprint tiles ----------
def tiles(fp):
    out = []
    for ch in fp:
        v = int(ch, 16)
        cls = "t0" if v < 6 else ("t1" if v < 11 else "t2")
        out.append(f'<span class="tile {cls}"></span>')
    return "".join(out)


B = dict(
    id="b", letter="B", name="Fingerprint tiles",
    idea="Every prediction gets a face: its fingerprint drawn as 64 tiles, the thing you share when you call it.",
    fonts="family=Unbounded:wght@400;700&family=Manrope:wght@400;700",
    dname="Unbounded", tname="Manrope",
    t4label="88px", t3label="26px", t2label="17px", t1label="14px",
    vars="--canvas:#F0EDF3;--section:#E5E0EA;--card:#F8F6FA;--ink:#241A2B;--body:#4A3F52;--action:#5B2A6E;--action-hover:#47205A;--action-ink:#F8F6FA;--support:#8AA38B;--tint:#CDBCD8;--hairline:#8A7E94;--danger:#A3263A;--ok:#3E6B40;"
         "--display:'Unbounded','Segoe UI',sans-serif;--text:'Manrope','Segoe UI',sans-serif;--t1:.875rem;--t2:1.0625rem;--t3:1.625rem;--t4:clamp(2.75rem,7vw,5.5rem);--track3:-.02em;--track4:-.04em;",
    css="""
.hero{padding:56px 20px 8px;display:grid;gap:40px;align-items:center}
@media(min-width:900px){.hero{grid-template-columns:1.1fr .9fr}}
.hero h1{font:700 var(--t4)/1 var(--display);margin:0 0 20px;letter-spacing:var(--track4);text-wrap:balance}
.lead{max-width:34rem;color:var(--body);margin:0 0 24px}
.face{background:var(--section);border-radius:var(--r);padding:24px}
.tiles{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;max-width:400px;margin:0 auto}
.tile{aspect-ratio:1;border-radius:var(--r)}
.t0{background:var(--tint)}.t1{background:var(--support)}.t2{background:var(--action)}
.facecap{font-size:var(--t1);color:var(--body);margin:16px 0 0;text-align:center}
@media(prefers-reduced-motion:no-preference){.tile{animation:pop .4s ease-out both}.tile:nth-child(4n){animation-delay:.08s}.tile:nth-child(3n+1){animation-delay:.16s}}
@keyframes pop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
""",
    hero=f"""
<header class="hero wrap">
  <div>
    <h1>Call it now. Prove it later.</h1>
    <p class="lead">Seal a prediction for 2027 on Gno.land. Nobody can read it, you can't change it, and on the day everyone judges it.</p>
    <a class="btn" href="#">Seal a prediction</a>
  </div>
  <figure class="face" style="margin:0">
    <div class="tiles" role="img" aria-label="A sample fingerprint drawn as 64 tiles">{tiles(FP)}</div>
    <figcaption class="facecap">This prediction's fingerprint, one tile per character. Sample. Signature moment: the tiles appear as you seal, and change completely if one letter changes.</figcaption>
  </figure>
</header>""",
)

# ---------- C: The long view ----------
C = dict(
    id="c", letter="C", name="The long view",
    idea="A prediction is a point on a timeline: sealed today, opened on a date you choose, calm and on the record.",
    fonts="family=Newsreader:opsz,wght@6..72,400;6..72,700&family=Hanken+Grotesk:wght@400;700",
    dname="Newsreader", tname="Hanken Grotesk",
    t4label="96px", t3label="28px", t2label="17px", t1label="14px",
    vars="--canvas:#F1F3F6;--section:#E4E8EE;--card:#F8F9FB;--ink:#101828;--body:#3B475A;--action:#2B4ACB;--action-hover:#2240AE;--action-ink:#F8F9FB;--support:#E0A21B;--tint:#F6E3B4;--hairline:#8490A2;--danger:#B42318;--ok:#1D6B3F;"
         "--display:'Newsreader',Georgia,serif;--text:'Hanken Grotesk','Segoe UI',sans-serif;--t1:.875rem;--t2:1.0625rem;--t3:1.75rem;--t4:clamp(3.25rem,8.5vw,6rem);--track3:-.01em;--track4:-.03em;",
    css="""
.hero{padding-top:56px;padding-bottom:8px}
.hero h1{font:400 var(--t4)/1 var(--display);margin:0 0 20px;letter-spacing:var(--track4);text-wrap:balance;max-width:12ch}
.lead{max-width:36rem;color:var(--body);margin:0 0 24px}
.line{position:relative;margin:56px 0 0;padding:88px 0 40px}
.axis{position:absolute;left:0;right:0;top:100px;height:2px;background:var(--ink)}
.tick{position:absolute;top:94px;width:2px;height:14px;background:var(--ink)}
.tlab{position:absolute;top:116px;font-size:var(--t1);color:var(--body);transform:translateX(-50%);white-space:nowrap}
.dot{position:absolute;top:91px;width:20px;height:20px;border-radius:50%;transform:translateX(-50%)}
.dot.now{background:var(--ink)}
.dot.open{background:var(--support);width:24px;height:24px;top:89px}
.flag{position:absolute;top:0;right:0;text-align:right;width:min(22rem,70%)}
.flag .status{font-size:var(--t1)}
.flag b{display:block;font:700 var(--t3)/1.15 var(--display);letter-spacing:var(--track3);text-wrap:balance}
.nowlab{position:absolute;top:40px;left:0;font-size:var(--t1);color:var(--body)}
.sigc{margin-top:40px}
.mob{display:none}
@media(max-width:700px){.wide{display:none}.mob{display:block}.flag{width:75%}}
@media(prefers-reduced-motion:no-preference){.dot.open{animation:travel 1.2s ease-out both}}
@keyframes travel{from{left:10px}to{left:calc(100% - 12px)}}
""",
    hero=f"""
<header class="hero wrap">
  <h1>Call it now. Prove it later.</h1>
  <p class="lead">Seal a prediction for 2027 on Gno.land. Nobody can read it, you can't change it, and on the day everyone judges it.</p>
  <a class="btn" href="#">Seal a prediction</a>
  <div class="line" role="img" aria-label="Sample timeline: sealed on 7 December 2026, opens on 31 December 2027">
    <span class="nowlab">Sealed today</span>
    <div class="axis"></div>
    <span class="dot now" style="left:10px"></span>
    <span class="tick" style="left:25%"></span><span class="tick" style="left:50%"></span><span class="tick" style="left:75%"></span>
    <span class="tlab" style="left:10px;transform:none">Dec 2026</span>
    <span class="tlab wide" style="left:25%">Mar 2027</span><span class="tlab wide" style="left:50%">Jun 2027</span><span class="tlab wide" style="left:75%">Sep 2027</span>
    <span class="tlab" style="left:auto;right:0;transform:none">Dec 2027</span>
    <span class="dot open" style="left:calc(100% - 12px)"></span>
    <div class="flag"><span class="status">{icon('lock')} Sealed, opens 31 Dec 2027</span><b>Bitcoin price at the end of 2027</b></div>
  </div>
  <p class="sig sigc">Sample. Signature moment: you drag your opening date along the line, and the sealed prediction travels there.</p>
</header>""",
)

OUT.mkdir(parents=True, exist_ok=True)
for d in (A, B, C):
    (OUT / f"{d['id']}.html").write_text(page(d), encoding="utf-8", newline="\n")
print("wrote", [f"{d['id']}.html" for d in (A, B, C)])
