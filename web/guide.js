// Guide page: checks whether this browser lets pages reach the Adena wallet.
"use strict";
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

const SVGNS = "http://www.w3.org/2000/svg";
function icon(name) {
  const svg = document.createElementNS(SVGNS, "svg");
  svg.setAttribute("class", "ic"); svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVGNS, "use"); use.setAttribute("href", "#" + name);
  svg.append(use); return svg;
}
function say(kind, text) {
  const n = document.getElementById("walletStatus");
  n.className = "msg with-ic " + (kind === "ok" ? "okc" : "badc");
  n.replaceChildren(icon(kind === "ok" ? "i-check" : "i-alert"), document.createTextNode(text));
}
function waitForAdena(ms) {
  return new Promise((resolve) => {
    if (window.adena) return resolve(window.adena);
    const t0 = Date.now();
    const iv = setInterval(() => { if (window.adena || Date.now() - t0 > ms) { clearInterval(iv); resolve(window.adena || null); } }, 100);
  });
}
document.getElementById("checkWallet").addEventListener("click", async () => {
  const adena = await waitForAdena(2000);
  if (!adena) return say("bad", "This browser doesn't let pages see Adena. Check it's switched on with Site access set to On all sites, then reload.");
  try {
    const est = await connectAdena(adena);
    const acc = await adena.GetAccount();
    if (!acc || acc.code !== 0) {
      if (est && est.code !== 0 && est.code !== 4001) return say("bad", "Adena is here but refused to connect (code " + est.code + "). In Adena open Settings, Change Network, turn on Testnet Mode, pick Onyx, then check again.");
      return say("bad", "Adena is here but locked, or has no account (code " + (acc && acc.code) + "). Unlock it and check again.");
    }
    const chain = acc.data.chainId || "unknown";
    if (chain !== "onyx-1") return say("bad", "Connected as " + acc.data.address.slice(0, 8) + "…, but Adena is on " + chain + ". Switch it to Onyx. Hindsight will also ask to switch when you seal.");
    say("ok", "All set. Connected as " + acc.data.address.slice(0, 8) + "… on Onyx.");
  } catch (e) {
    say("bad", "Adena answered with an error: " + e.message);
  }
});

// Judge from this page, signed with Adena.
const PKG = "gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight";
const CHAIN = { chainId: "onyx-1", rpcUrl: "https://rpc.onyx.testnets.gno.land:443" };
function judgeSay(kind, text) {
  const n = document.getElementById("judgeStatus");
  n.className = "msg with-ic " + (kind === "ok" ? "okc" : kind === "bad" ? "badc" : "");
  n.replaceChildren(icon(kind === "ok" ? "i-check" : kind === "bad" ? "i-alert" : "i-lock"), document.createTextNode(text));
}
document.getElementById("judgeForm").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const verdict = ev.submitter && ev.submitter.value === "wrong" ? "wrong" : "right";
  const id = document.getElementById("judgeId").value.trim();
  if (!/^\d{1,9}$/.test(id)) { judgeSay("bad", "Type the prediction number, for example 3."); return document.getElementById("judgeId").focus(); }
  const adena = await waitForAdena(2000);
  if (!adena) return judgeSay("bad", "This browser doesn't let pages see Adena. See the wallet check in part 1.");
  judgeSay("wait", "Waiting for Adena. Approve the request there.");
  try {
    await connectAdena(adena);
    const acc = await adena.GetAccount();
    if (!acc || acc.code !== 0) return judgeSay("bad", "Adena didn't connect or is locked (code " + (acc && acc.code) + "). See the wallet check in part 1.");
    const res = await adena.DoContract({
      messages: [{ type: "/vm.m_call", value: { caller: acc.data.address, send: "", pkg_path: PKG, func: "Judge", args: [id, verdict] } }],
      memo: "", networkInfo: CHAIN,
    }, { isVisibleResult: false });
    if (!res || res.code !== 0) return judgeSay("bad", "Gno.land didn't accept the vote (Adena code " + (res && res.code) + ": " + (res && res.message) + ")" + ". It may not be opened yet, or you already voted.");
    judgeSay("ok", "Vote counted: you marked prediction " + id + " as " + verdict + ".");
  } catch (e) {
    judgeSay("bad", "Adena answered with an error: " + e.message);
  }
});

// Every link to another website opens in a new tab, so nobody loses this page.
for (const a of document.querySelectorAll("a[href]")) {
  if (a.host && a.host !== location.host) { a.target = "_blank"; a.rel = "noopener"; }
}

// Copy buttons next to every command in the guide.
document.querySelectorAll(".copybtn").forEach((btn) => {
  btn.setAttribute("aria-label", "Copy command: " + btn.previousElementSibling.textContent);
  btn.addEventListener("click", async () => {
    const text = btn.previousElementSibling.textContent;
    try { await navigator.clipboard.writeText(text); btn.textContent = "Copied"; }
    catch { btn.textContent = "Select and Ctrl+C"; }
    setTimeout(() => { btn.textContent = "Copy"; }, 2000);
  });
});
