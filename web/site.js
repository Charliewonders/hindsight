// Shared by every page: theme, menu, header, progress, back to top, notice,
// search, confirm dialog, copy buttons, campaign tags. No analytics, no cookies.
"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
  };
  const onHome = !/guide\.html$/.test(location.pathname);
  const home = onHome ? "" : "./";

  // Dark mode. Follows the system until you choose; the choice is remembered.
  const darkNow = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const themeBtn = $("themeToggle");
  const syncTheme = () => {
    const d = darkNow();
    themeBtn.setAttribute("aria-pressed", String(d));
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", d ? "#0A0E22" : "#F3F4F8"));
  };
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = darkNow() ? "light" : "dark";
    store.set("hindsight:theme", root.dataset.theme);
    syncTheme();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncTheme);
  syncTheme();

  // Mobile menu.
  const menu = $("menuToggle"), nav = $("siteNav");
  const closeMenu = () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); };
  menu.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    if (open) nav.querySelector("a").focus();
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menu.focus(); } });

  // Sticky header shadow, scroll progress, back to top. One frame per scroll.
  const top = $("top"), bar = $("progressBar"), toTop = $("toTop");
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    top.classList.toggle("scrolled", y > 4);
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    toTop.hidden = y < innerHeight * 1.2;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
  toTop.addEventListener("click", () => {
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    $("main").focus({ preventScroll: true });
  });

  // Storage notice: shown once. Floating buttons sit above it while it shows.
  const notice = $("notice");
  const placeFloats = () => document.body.style.setProperty("--notice-h", notice.hidden || innerWidth >= 600 ? "0px" : notice.offsetHeight + 8 + "px");
  if (!store.get("hindsight:notice")) { notice.hidden = false; placeFloats(); }
  $("noticeOk").addEventListener("click", () => { store.set("hindsight:notice", "1"); notice.hidden = true; placeFloats(); });
  addEventListener("resize", placeFloats);

  // Confirm dialog. Resolves true only for the confirm button.
  const dlg = $("confirmDlg");
  window.hsConfirm = ({ title, body, yes, no = "Cancel", risky = false }) => new Promise((resolve) => {
    $("confirmTitle").textContent = title;
    $("confirmBody").textContent = body;
    $("confirmYes").textContent = yes;
    $("confirmNo").textContent = no;
    // When going ahead is the risky choice, the safe choice gets the filled button.
    $("confirmYes").className = risky ? "btn secondary" : "btn";
    $("confirmNo").className = risky ? "btn" : "btn secondary";
    dlg.returnValue = "";
    dlg.addEventListener("close", () => resolve(dlg.returnValue === "yes"), { once: true });
    dlg.showModal();
    $("confirmNo").focus();
  });

  // Copy buttons: data-copy names the element whose value or text is copied.
  document.addEventListener("click", async (e) => {
    const b = e.target.closest(".copybtn[data-copy]");
    if (!b) return;
    const src = $(b.dataset.copy);
    const text = src ? ("value" in src && src.value !== undefined ? src.value : src.textContent).trim() : "";
    const label = b.querySelector("span") || b;
    const was = label.textContent;
    try { await navigator.clipboard.writeText(text); label.textContent = "Copied"; }
    catch { label.textContent = "Select and press Ctrl+C"; }
    setTimeout(() => { label.textContent = was; }, 2000);
  });

  // Search. A small index of both pages; type to filter, Enter opens the first.
  const INDEX = [
    ["Seal a prediction", "Write your call, pick the day it opens, seal it", home + "#seal"],
    ["Your sealed calls", "Predictions saved in this browser, countdowns, open, download key", home + "#calls"],
    ["Load a key file", "Open a prediction on another computer or browser", home + "#calls"],
    ["Topic ideas", "Bitcoin, elections, sport, exams, shipping dates", home + "#ideasTitle"],
    ["How a prediction ends", "Called it, missed, kept closed, votes", home + "#endsTitle"],
    ["Does it cost anything?", "Free test coins, testnet, no real money, faucet", home + "#faq"],
    ["Can anyone read my prediction?", "Fingerprint, secret, privacy, SHA-256", home + "#faq"],
    ["Can I change it after sealing?", "Edit, fingerprint no longer matches", home + "#faq"],
    ["What if I lose my key?", "Lost key, cleared browser, kept closed", home + "#faq"],
    ["Who decides whether I called it?", "Votes, right or wrong, judges", home + "#faq"],
    ["How far ahead can I seal?", "10 minutes to 5 years, dates", home + "#faq"],
    ["Step-by-step guide", "Everything from install to judging", "guide.html"],
    ["Get ready: Adena wallet", "Install Adena, Onyx testnet, test coins, faucet", "guide.html#ready"],
    ["Watch it first", "Video of the whole flow", "guide.html#watch"],
    ["Seal with Adena", "Approve in the wallet, sealed on Gno.land", "guide.html#seal"],
    ["Open it on its day", "Ready to open, open with Adena, 7 days", "guide.html#open"],
    ["Judge other people's calls", "Mark right or wrong, prediction number", "guide.html#judge"],
    ["Seal with PowerShell", "No Adena, gnokey, command line, copy command", "guide.html#powershell"],
    ["If something doesn't work", "Errors, code 9000, insufficient funds, fixes", "guide.html#help"],
    ["Called-it board", "Everyone's sealed and opened predictions on Gno.land", (window.HS ? HS.gnoweb + HS.realm : "https://onyx.testnets.gno.land/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight") + ":board"],
    ["Report a problem", "Contact, bug, GitHub issue", "https://github.com/Charliewonders/hindsight/issues/new"],
  ];
  const sdlg = $("searchDlg"), sin = $("searchInput"), list = $("searchResults"), count = $("searchCount");
  const render = () => {
    const words = sin.value.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = INDEX.filter(([t, d]) => words.every((w) => (t + " " + d).toLowerCase().includes(w)));
    list.replaceChildren(...hits.slice(0, 8).map(([t, d, u], i) => {
      const li = document.createElement("li"), a = document.createElement("a");
      a.href = u;
      if (i === 0 && words.length) a.setAttribute("aria-current", "true");
      const s = document.createElement("strong"); s.textContent = t;
      const p = document.createElement("span"); p.textContent = d;
      a.append(s, p); li.append(a); return li;
    }));
    count.textContent = !words.length ? "Type to search both pages." : hits.length ? hits.length + (hits.length === 1 ? " result" : " results") + ". Press Enter for the first." : "Nothing found. Try: key, cost, PowerShell, vote.";
  };
  const openSearch = () => { closeMenu(); sin.value = ""; render(); sdlg.showModal(); sin.focus(); };
  $("searchOpen").addEventListener("click", openSearch);
  sin.addEventListener("input", render);
  sin.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const first = list.querySelector("a");
    if (first) { sdlg.close(); first.click(); }
  });
  list.addEventListener("click", (e) => { if (e.target.closest("a")) sdlg.close(); });
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) { e.preventDefault(); if (!sdlg.open) openSearch(); }
  });
  // A click on the dimmed area closes a dialog.
  document.querySelectorAll("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));

  // Campaign tags. Incoming utm_* values carry across our own pages, and links
  // out to GitHub say they came from here. Nothing is stored or sent anywhere else.
  const utm = new URLSearchParams([...new URLSearchParams(location.search)].filter(([k]) => k.startsWith("utm_")));
  if ([...utm].length) document.querySelectorAll('a[href^="guide.html"],a[href^="./"]').forEach((a) => {
    const u = new URL(a.getAttribute("href"), location.href);
    utm.forEach((v, k) => u.searchParams.set(k, v));
    a.href = u.pathname.split("/").pop() + u.search + u.hash;
  });
  document.querySelectorAll("a.utm").forEach((a) => {
    const u = new URL(a.href);
    u.searchParams.set("utm_source", "hindsight");
    u.searchParams.set("utm_medium", "site");
    u.searchParams.set("utm_campaign", "gnome-tavern");
    a.href = u.toString();
  });

  // Every link to another website opens in a new tab, so nobody loses this page.
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest && ev.target.closest("a[href]");
    if (a && a.host && a.host !== location.host) { a.target = "_blank"; a.rel = "noopener"; }
  }, true);
})();
