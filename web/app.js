// Hindsight seal maker. Everything here runs in your browser: no network
// calls, no analytics. Signing goes through your Adena wallet extension, or
// through a link to the Gno.land website if Adena is not available.
"use strict";

// Set REALM to the deployed path, for example "/r/g1abc.../hindsight".
// For local testing: ?gnoweb=http://127.0.0.1:8888&realm=/r/charliewonders/hindsight
const DEFAULTS = {
  gnoweb: "https://onyx.testnets.gno.land",
  realm: "/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight",
};
const STORE = "hindsight:keys";
const MIN_LEAD_MS = 10 * 60 * 1000;
const MAX_LEAD_MS = 5 * 365 * 24 * 3600 * 1000;

const config = (() => {
  const q = new URLSearchParams(location.search);
  const c = { ...DEFAULTS };
  const g = q.get("gnoweb");
  if (g && /^https?:\/\/[a-z0-9.:-]+$/i.test(g)) c.gnoweb = g;
  const r = q.get("realm");
  if (r && /^\/r\/[a-z0-9_\/]+$/i.test(r)) c.realm = r;
  return c;
})();

const $ = (id) => document.getElementById(id);
const oneLine = (s) => s.replace(/\r\n|\r|\n|\t/g, " ").replace(/ {2,}/g, " ").trim();
const realmURL = (suffix) => config.gnoweb + config.realm + suffix;
const helpLink = (fn, args) => {
  const qs = new URLSearchParams(args).toString();
  return realmURL("$help&func=" + fn + (qs ? "&" + qs : "")) + "#func-" + fn;
};

// Adena wallet: sign straight from this page (docs.adena.app, DoContract).
const CHAIN = { chainId: "onyx-1", rpcUrl: "https://rpc.onyx.testnets.gno.land:443" };
const pkgPath = () => "gno.land" + config.realm;
function waitForAdena(ms = 2000) {
  return new Promise((resolve) => {
    if (window.adena) return resolve(window.adena);
    const t0 = Date.now();
    const iv = setInterval(() => {
      if (window.adena || Date.now() - t0 > ms) { clearInterval(iv); resolve(window.adena || null); }
    }, 100);
  });
}
class WalletError extends Error {
  constructor(kind, detail) { super(detail || kind); this.kind = kind; }
}
async function connectAdena(adena) {
  // Ask for Onyx by name first, then the active network. Some Adena installs
  // answer 9000 to one form and not the other; an existing connection is fine.
  let est = null;
  for (const args of [["Hindsight", ["onyx-1"]], ["Hindsight"]]) {
    try { est = await adena.AddEstablish(...args); } catch (e) { est = { code: 9000, message: e.message }; }
    if (est && (est.code === 0 || est.code === 4001)) return est;
  }
  return est;
}
async function callRealm(func, args) {
  const adena = await waitForAdena();
  if (!adena) throw new WalletError("missing");
  const est = await connectAdena(adena);
  const acc = await adena.GetAccount();
  if ((!acc || acc.code !== 0) && est && est.code !== 0 && est.code !== 4001) throw new WalletError("refused", "Adena code " + est.code + ": " + est.message);
  if (!acc || acc.code !== 0 || !acc.data || !acc.data.address) throw new WalletError("locked", acc && acc.message);
  const res = await adena.DoContract({
    messages: [{ type: "/vm.m_call", value: { caller: acc.data.address, send: "", pkg_path: pkgPath(), func, args } }],
    memo: "",
    networkInfo: CHAIN,
  }, { isVisibleResult: false });
  if (!res || res.code !== 0) { if (res) res.message = "Adena code " + res.code + ": " + res.message; }
  if (!res || res.code !== 0) throw new WalletError(/reject|cancel/i.test(res && (res.type + res.message)) ? "cancelled" : "failed", res && res.message);
  return res.data || {};
}
function walletMessage(err) {
  switch (err.kind) {
    case "missing": return "Adena isn't in this browser. Install it from adena.app, reload this page, or use the Gno.land page link below.";
    case "locked": return "Adena is locked or has no account. Open Adena, unlock it, then try again.";
    case "refused": return "Adena didn't connect (" + err.message + "). In Adena open Settings, Change Network, turn on Testnet Mode and pick Onyx, then try again.";
    case "cancelled": return "You cancelled in Adena. Nothing was sent.";
    default: return "Gno.land didn't accept it: " + (err.message || "unknown error") + ". Check you have test GNOT from faucet.gno.land, then try again.";
  }
}
function setStatus(node, kind, text) {
  node.replaceChildren();
  node.className = "msg with-ic" + (kind === "ok" ? " okc" : kind === "bad" ? " badc" : "");
  if (kind) node.append(icon(kind === "ok" ? "i-check" : kind === "bad" ? "i-alert" : "i-lock"));
  node.append(document.createTextNode(text));
}
async function withWallet(button, statusNode, busyText, func, args, doneText) {
  if (button.getAttribute("aria-busy") === "true") return null;
  button.setAttribute("aria-busy", "true");
  setStatus(statusNode, "wait", busyText);
  try {
    const data = await callRealm(func, args);
    setStatus(statusNode, "ok", doneText);
    return data;
  } catch (e) {
    setStatus(statusNode, "bad", e instanceof WalletError ? walletMessage(e) : "Something went wrong in the wallet: " + e.message);
    return null;
  } finally {
    button.removeAttribute("aria-busy");
  }
}

function newSecret() {
  const bytes = crypto.getRandomValues(new Uint8Array(18));
  let s = btoa(String.fromCharCode(...bytes));
  return s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function fingerprint(text, secret) {
  const data = new TextEncoder().encode(secret + ":" + text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function fmt(date) {
  return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}
function fmtUTC(date) {
  return date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";
}

function loadKeys() {
  try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch { return []; }
}
function saveKeys(keys) {
  try { localStorage.setItem(STORE, JSON.stringify(keys)); } catch { /* private mode: file download still works */ }
}

function keyFile(k) {
  return [
    "HINDSIGHT KEY",
    "Keep this file safe. Anyone who has it can read your prediction. Only your own wallet can open it on the chain.",
    "",
    "topic: " + k.topic,
    "opens: " + new Date(k.opensAt * 1000).toISOString(),
    "opensAt: " + k.opensAt,
    "prediction: " + k.text,
    "secret: " + k.secret,
    "fingerprint: " + k.fingerprint,
    "realm: " + k.realm,
    "",
  ].join("\n");
}

function parseKeyFile(txt) {
  const k = {};
  for (const line of txt.split(/\r?\n/)) {
    const m = line.match(/^(topic|opensAt|prediction|secret|fingerprint|realm): (.*)$/);
    if (m) k[m[1]] = m[2];
  }
  if (!k.prediction || !k.secret || !k.fingerprint || !k.opensAt) return null;
  return {
    topic: k.topic || "Untitled",
    text: k.prediction,
    secret: k.secret,
    fingerprint: k.fingerprint.toLowerCase(),
    opensAt: Number(k.opensAt),
    realm: k.realm || config.realm,
  };
}

function download(k) {
  const blob = new Blob([keyFile(k)], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  const slug = k.topic.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "prediction";
  a.download = "hindsight-key-" + slug + ".txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function showError(field, errEl, msg) {
  const f = $(field), e = $(errEl);
  if (msg) {
    f.setAttribute("aria-invalid", "true");
    e.textContent = msg;
    e.hidden = false;
  } else {
    f.removeAttribute("aria-invalid");
    e.hidden = true;
    e.textContent = "";
  }
  return !msg;
}

function opensFromForm() {
  const d = $("date").value, t = $("time").value || "12:00";
  if (!d) return null;
  const local = new Date(d + "T" + t);
  return isNaN(local) ? null : local;
}

function updateUTCHint() {
  const when = opensFromForm();
  $("utcHint").textContent = when ? "That is " + fmtUTC(when) + "." : "";
}

const SVGNS = "http://www.w3.org/2000/svg";
function icon(name) {
  const svg = document.createElementNS(SVGNS, "svg");
  svg.setAttribute("class", "ic");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVGNS, "use");
  use.setAttribute("href", "#" + name);
  svg.append(use);
  return svg;
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
// Board date, for example "31 Dec 27".
function boardDate(d) {
  const parts = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "2-digit" }).formatToParts(d);
  const get = (t) => (parts.find((p) => p.type === t) || {}).value || "";
  return get("day") + " " + get("month") + " " + get("year");
}

function boardTime(d) {
  return new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(d);
}
// Matches the realm's OpenGrace: after 7 days unopened it counts as Kept closed.
const GRACE_MS = 7 * 24 * 3600 * 1000;
function inTime(ms) {
  const m = Math.floor(ms / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (d >= 2) return "in " + d + " days";
  if (h >= 2) return "in " + h + " hours";
  if (m >= 2) return "in " + m + " minutes";
  return "in under 2 minutes";
}
function graceLeft(ms) {
  return ms > 0 ? "Open it " + inTime(ms).replace("in ", "within ") : "Past its 7 days, counts as kept closed";
}

function renderKeys() {
  const keys = loadKeys();
  const list = $("keys");
  list.replaceChildren();
  $("noKeys").hidden = keys.length > 0;
  const now = Date.now();
  keys.sort((a, b) => a.opensAt - b.opensAt);
  for (const k of keys) {
    const li = el("li", "brow");
    const when = new Date(k.opensAt * 1000);
    const ready = now >= k.opensAt * 1000;
    const whenCell = el("span", "bwhen");
    whenCell.append(el("span", "bcell bdate", boardDate(when)), el("span", "btime", boardTime(when)));
    const topic = el("span", "bcell btopic", k.topic);
    const stat = el("span", "bstat" + (ready ? " ready" : ""));
    stat.append(icon(ready ? "i-unlock" : "i-lock"), document.createTextNode(ready ? "Ready to open" : "Sealed"),
      el("span", "bleft", ready ? graceLeft(k.opensAt * 1000 + GRACE_MS - now) : "Opens " + inTime(k.opensAt * 1000 - now)));
    const actions = el("div", "bacts");
    let openStatus = null;
    if (ready) {
      const open = el("button", "btn", "Open with Adena");
      open.type = "button";
      open.setAttribute("aria-label", "Open " + k.topic + " with Adena");
      openStatus = el("p", "msg with-ic bmsg");
      openStatus.setAttribute("role", "status");
      open.addEventListener("click", () => withWallet(open, openStatus, "Waiting for Adena. Approve the request there.",
        "Open", [k.text, k.secret], "Opened. It's public now, and others can mark it right or wrong."));
      const alt = el("a", "btn tertiary", "Gno.land page");
      alt.href = helpLink("Open", { text: k.text, secret: k.secret });
      alt.target = "_blank";
      alt.rel = "noopener";
      alt.setAttribute("aria-label", "Open " + k.topic + " on the Gno.land page instead");
      actions.append(open, alt);
    }
    const dl = el("button", "btn secondary", "Download key");
    dl.type = "button";
    dl.setAttribute("aria-label", "Download key for " + k.topic);
    dl.addEventListener("click", () => download(k));
    const rm = el("button", "btn tertiary", "Remove");
    rm.type = "button";
    rm.setAttribute("aria-label", "Remove " + k.topic + " from this device");
    rm.addEventListener("click", () => {
      if (!confirm("Remove this key from this browser? You can only open the prediction with a saved key file after this.")) return;
      saveKeys(loadKeys().filter((x) => x.fingerprint !== k.fingerprint));
      renderKeys();
    });
    actions.append(dl, rm);
    li.append(whenCell, topic, stat, actions);
    if (openStatus) li.append(openStatus);
    list.append(li);
  }
}

// Split-flap tiles. Like a real Solari board, a tile clatters through a few
// characters on its drum before it lands on the one it is heading for.
const DRUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function tile(ch) {
  const t = el("span", "t");
  t.append(el("i", null, ch));
  return t;
}
function setTile(t, ch) {
  t.firstChild.textContent = ch;
  t.classList.remove("tick");
  void t.offsetWidth; // restart the drop
  t.classList.add("tick");
}
function clatter(tiles, targets, { start = 0, stagger = 45, spins = 6, step = 60 } = {}) {
  const timers = [];
  if (reduceMotion()) {
    tiles.forEach((t, i) => { t.firstChild.textContent = targets[i]; });
    return timers;
  }
  tiles.forEach((t, i) => {
    const target = targets[i];
    if (target === " ") return;
    const n = spins + (i % 3);
    for (let k = 1; k <= n; k++) {
      const ch = k === n ? target : DRUM[(Math.random() * DRUM.length) | 0];
      timers.push(setTimeout(() => setTile(t, ch), start + i * stagger + k * step));
    }
  });
  return timers;
}

// The station clock in the board's corner shows the time on your device.
// It moves once a minute, like a real one between jumps, so nothing animates.
function tickClock() {
  const d = new Date();
  const m = d.getMinutes(), h = d.getHours() % 12;
  $("handM").setAttribute("transform", "rotate(" + m * 6 + " 20 20)");
  $("handH").setAttribute("transform", "rotate(" + (h * 30 + m / 2) + " 20 20)");
  $("nowTime").textContent = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(d);
  setTimeout(tickClock, 60000 - (d.getSeconds() * 1000 + d.getMilliseconds()));
}

// The hero is a full board: words wrap onto rows, and every row is padded
// with blank tiles so the grid is complete, like a real Solari board.
let heroCols = 0;
function buildHeroBoard(animate = true) {
  const h1 = $("heroTitle"), box = $("heroTiles");
  const words = h1.textContent.toUpperCase().split(/\s+/);
  // Measure one tile to see how many columns fit.
  box.replaceChildren();
  const probe = el("span", "trow probe");
  probe.append(tile("W"), tile("W"));
  box.append(probe);
  const [t1, t2] = probe.children;
  const pitch = t2.getBoundingClientRect().left - t1.getBoundingClientRect().left;
  const cols = Math.max(4, Math.floor((box.clientWidth + (pitch - t1.offsetWidth)) / pitch));
  heroCols = cols;
  const lines = [];
  let line = "";
  for (const w of words) {
    const next = line ? line + " " + w : w;
    if (next.length <= cols || !line) line = next; else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  box.replaceChildren();
  const tiles = [], targets = [];
  for (const l of lines) {
    const row = el("span", "trow");
    const padded = l.padEnd(cols, " ");
    for (const ch of padded) {
      const t = tile(animate && !reduceMotion() ? " " : ch);
      tiles.push(t); targets.push(ch); row.append(t);
    }
    box.append(row);
  }
  h1.classList.add("tiled");
  if (animate) clatter(tiles, targets, { start: 250, stagger: 30 });
}
let heroResize;
addEventListener("resize", () => {
  clearTimeout(heroResize);
  heroResize = setTimeout(() => buildHeroBoard(false), 150);
});

// The signature moment: 16 tiles show the start of your words, then clatter,
// left to right, into the first 16 characters of the fingerprint.
const FLAPS = 16;
let flipTimers = [];
function flipToFingerprint(text, fp) {
  const box = $("flaps");
  flipTimers.forEach(clearTimeout);
  const letters = text.toUpperCase().replace(/[^A-Z0-9]/g, " ").padEnd(FLAPS, " ").slice(0, FLAPS);
  const target = fp.slice(0, FLAPS).toUpperCase();
  box.replaceChildren();
  const cells = [];
  for (let i = 0; i < FLAPS; i++) {
    const c = tile(letters[i]);
    cells.push(c);
    box.append(c);
  }
  flipTimers = clatter(cells, target.split(""), { start: 600, stagger: 70, spins: 5 });
}

let current = null;

async function onSeal(ev) {
  ev.preventDefault();
  const topic = oneLine($("topic").value);
  const text = oneLine($("text").value);
  const when = opensFromForm();
  const now = Date.now();

  const okTopic = showError("topic", "topicErr",
    !topic ? "Add a short public topic, for example: Bitcoin price at the end of 2027." :
    new TextEncoder().encode(topic).length > 80 ? "Keep the topic under 80 characters." : "");
  const okText = showError("text", "textErr",
    !text ? "Write your prediction. Nobody sees it until you open it." :
    new TextEncoder().encode(text).length > 280 ? "Keep the prediction under 280 characters." : "");
  const okDate = showError("date", "dateErr",
    !when ? "Pick the day it opens." :
    when.getTime() < now + MIN_LEAD_MS ? "Pick a time at least 10 minutes from now." :
    when.getTime() > now + MAX_LEAD_MS ? "Pick a date within 5 years." : "");
  if (!okTopic) return $("topic").focus();
  if (!okText) return $("text").focus();
  if (!okDate) return $("date").focus();

  const secret = newSecret();
  const fp = await fingerprint(text, secret);
  const opensAt = Math.floor(when.getTime() / 1000);
  current = { topic, text, secret, fingerprint: fp, opensAt, realm: config.realm };

  const keys = loadKeys().filter((k) => k.fingerprint !== fp);
  keys.push(current);
  saveKeys(keys);
  renderKeys();

  $("fpOut").textContent = fp;
  $("fpFull").textContent = fp;
  $("topicOut").textContent = topic;
  $("opensOut").textContent = fmt(when) + " (" + fmtUTC(when) + ")";
  $("sealLink").href = helpLink("Seal", { fingerprint: fp, topic, opensAt: String(opensAt) });
  $("keySaved").hidden = true;
  setStatus($("sealStatus"), "", "");
  $("result").hidden = false;
  $("result").focus({ preventScroll: true });
  $("result").scrollIntoView({ block: "start" });
  flipToFingerprint(text, fp);
}

function init() {
  const d = $("date");
  d.value = "2027-12-31";
  const today = new Date();
  d.min = today.toISOString().slice(0, 10);
  d.max = new Date(today.getTime() + MAX_LEAD_MS).toISOString().slice(0, 10);
  updateUTCHint();
  $("date").addEventListener("input", updateUTCHint);
  $("time").addEventListener("input", updateUTCHint);
  $("text").addEventListener("input", () => {
    const n = new TextEncoder().encode($("text").value).length;
    $("textCount").textContent = n + " of 280 characters";
  });
  $("sealForm").addEventListener("submit", onSeal);
  $("downloadKey").addEventListener("click", () => {
    if (!current) return;
    download(current);
    $("keySaved").hidden = false;
  });
  $("keyFile").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const k = parseKeyFile(await file.text());
    if (!k || k.fingerprint !== await fingerprint(k.text, k.secret)) {
      $("loadStatus").textContent = "That file is not a valid Hindsight key.";
      return;
    }
    const keys = loadKeys().filter((x) => x.fingerprint !== k.fingerprint);
    keys.push(k);
    saveKeys(keys);
    renderKeys();
    $("loadStatus").textContent = "Key loaded: " + k.topic;
  });
  $("sealAdena").addEventListener("click", async () => {
    if (!current) return;
    const k = current;
    const data = await withWallet($("sealAdena"), $("sealStatus"), "Waiting for Adena. Approve the request there.",
      "Seal", [k.fingerprint, k.topic, String(k.opensAt)], "Sealed on Gno.land. It opens on its day, and your board below counts down to it.");
    if (data) { k.sealedTx = data.hash || "sent"; saveKeys(loadKeys().map((x) => x.fingerprint === k.fingerprint ? k : x)); renderKeys(); }
  });
  $("boardLink").href = realmURL(":board");
  buildHeroBoard();
  tickClock();
  renderKeys();
  setInterval(renderKeys, 60000); // countdowns change once a minute
}

// Every link to another website opens in a new tab, so nobody loses this page.
document.addEventListener("click", (ev) => {
  const a = ev.target.closest && ev.target.closest("a[href]");
  if (a && a.host && a.host !== location.host) { a.target = "_blank"; a.rel = "noopener"; }
}, true);

init();
