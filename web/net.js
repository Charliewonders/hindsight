// Which Gno.land network this site talks to, kept in one place.
// After the realm is live on mainnet, change DEFAULT_NET to "mainnet".
// Any page also accepts ?net=testnet or ?net=mainnet to pick one.
"use strict";
(() => {
  const DEFAULT_NET = "testnet";
  const REALM = "/r/g1jzzwch09dsdzrz8yg0scd4hy0r5p27s2nz86ym/hindsight";
  const NETS = {
    testnet: { name: "Onyx", chainId: "onyx-1", rpc: "https://rpc.onyx.testnets.gno.land", gnoweb: "https://onyx.testnets.gno.land" },
    mainnet: { name: "Gno.land mainnet", chainId: "gnoland-1", rpc: "https://rpc.gno.land", gnoweb: "https://gno.land" },
  };
  const asked = new URLSearchParams(location.search).get("net");
  const key = Object.hasOwn(NETS, asked) ? asked : DEFAULT_NET;
  const n = NETS[key];
  window.HS = Object.freeze({
    key, name: n.name, chainId: n.chainId, rpc: n.rpc, gnoweb: n.gnoweb,
    realm: REALM, pkg: "gno.land" + REALM,
    switchHint: key === "testnet" ? "In Adena open Settings, Change Network, turn on Testnet Mode and pick Onyx" : "In Adena open Settings, Change Network and pick Gno.land mainnet",
    chain: Object.freeze({ chainId: n.chainId, rpcUrl: n.rpc + ":443" }),
  });

  // Point realm links in the page at the chosen network.
  const TESTNET_WEB = NETS.testnet.gnoweb;
  for (const a of document.querySelectorAll('a[href^="' + TESTNET_WEB + '/r/"]')) {
    a.href = n.gnoweb + a.getAttribute("href").slice(TESTNET_WEB.length);
  }
  // Keep an explicit ?net= choice when moving between this site's pages.
  if (asked === key && key !== DEFAULT_NET) {
    for (const a of document.querySelectorAll('a[href]')) {
      const h = a.getAttribute("href");
      if (!/^(\.\/|[a-z0-9-]+\.html)(#.*)?$/i.test(h)) continue;
      const [path, hash] = h.split("#");
      a.setAttribute("href", path + "?net=" + key + (hash ? "#" + hash : ""));
    }
  }
})();
