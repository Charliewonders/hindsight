// Runs before the page paints, so a saved dark or light choice never flashes.
"use strict";
try {
  const t = localStorage.getItem("hindsight:theme");
  if (t === "dark" || t === "light") document.documentElement.dataset.theme = t;
} catch { /* storage blocked: follow the system setting */ }
