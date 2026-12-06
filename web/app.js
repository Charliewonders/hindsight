// Hindsight seal maker. Everything here runs in your browser: no network
// calls, no analytics. The page only builds links to the Gno.land website.
"use strict";

// Set REALM to the deployed path, for example "/r/g1abc.../hindsight".
// For local testing: ?gnoweb=http://127.0.0.1:8888&realm=/r/charliewonders/hindsight
const DEFAULTS = {
  gnoweb: "https://latest.testnets.gno.land",
  realm: "/r/charliewonders/hindsight",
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
  return realmURL("$help&func=" + fn + (qs ? "&" + qs : ""));
};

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

function renderKeys() {
  const keys = loadKeys();
  const list = $("keys");
  list.replaceChildren();
  $("noKeys").hidden = keys.length > 0;
  const now = Date.now();
  keys.sort((a, b) => a.opensAt - b.opensAt);
  for (const k of keys) {
    const li = document.createElement("li");
    const ready = now >= k.opensAt * 1000;
    const title = document.createElement("p");
    title.className = "k-topic";
    title.textContent = k.topic;
    const meta = document.createElement("p");
    meta.className = "k-meta";
    meta.textContent = (ready ? "📬 Ready to open since " : "🔒 Sealed until ") + fmt(new Date(k.opensAt * 1000));
    const actions = document.createElement("div");
    actions.className = "k-actions";
    if (ready) {
      const open = document.createElement("a");
      open.className = "primary";
      open.href = helpLink("Open", { text: k.text, secret: k.secret });
      open.target = "_blank";
      open.rel = "noopener";
      open.textContent = "Open it on Gno.land";
      actions.append(open);
    }
    const dl = document.createElement("button");
    dl.type = "button";
    dl.className = "secondary";
    dl.textContent = "Download key";
    dl.addEventListener("click", () => download(k));
    const rm = document.createElement("button");
    rm.type = "button";
    rm.className = "secondary";
    rm.textContent = "Remove from this device";
    rm.setAttribute("aria-label", "Remove the key for " + k.topic + " from this device");
    rm.addEventListener("click", () => {
      if (!confirm("Remove this key from this browser? You can only open the prediction with a saved key file after this.")) return;
      saveKeys(loadKeys().filter((x) => x.fingerprint !== k.fingerprint));
      renderKeys();
    });
    actions.append(dl, rm);
    li.append(title, meta, actions);
    list.append(li);
  }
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
  $("topicOut").textContent = topic;
  $("opensOut").textContent = fmt(when) + " (" + fmtUTC(when) + ")";
  $("sealLink").href = helpLink("Seal", { fingerprint: fp, topic, opensAt: String(opensAt) });
  $("keySaved").hidden = true;
  $("result").hidden = false;
  $("result").focus();
  $("result").scrollIntoView({ block: "start" });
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
      $("loadStatus").textContent = "⚠ That file is not a valid Hindsight key.";
      return;
    }
    const keys = loadKeys().filter((x) => x.fingerprint !== k.fingerprint);
    keys.push(k);
    saveKeys(keys);
    renderKeys();
    $("loadStatus").textContent = "✅ Key loaded: " + k.topic;
  });
  $("boardLink").href = realmURL(":board");
  renderKeys();
}

init();
