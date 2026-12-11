import {
  CATEGORIES,
  collectStoreSignals,
  detectStack,
  diffStacks,
  buildAgencyBriefMarkdown,
  exportWatchlistCsv
} from "./detector.js";

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "stackdiff_watchlist_v1";
const MAX_WATCHED = 100;

let lastReport = null;
let lastDiff = null;
let copyTimer = null;

function loadWatchlist() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveWatchlist(store) {
  const entries = Object.entries(store).sort((a, b) => String(b[1]?.capturedAt || "").localeCompare(String(a[1]?.capturedAt || "")));
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries.slice(0, MAX_WATCHED))));
  } catch {}
}

function isRestrictedUrl(urlStr) {
  if (!urlStr) return true;
  try {
    const u = new URL(urlStr);
    if (u.protocol !== "http:" && u.protocol !== "https:") return true;
    if (u.hostname === "chromewebstore.google.com" || (u.hostname === "chrome.google.com" && u.pathname.startsWith("/webstore"))) return true;
    return false;
  } catch {
    return true;
  }
}

function renderWatchlistTab() {
  const store = loadWatchlist();
  const items = Object.values(store).sort((a, b) => String(b.capturedAt || "").localeCompare(String(a.capturedAt || "")));
  $("tab-watch-count").textContent = String(items.length);
  $("btn-export-csv").hidden = items.length === 0;
  $("empty-watch").hidden = items.length > 0;

  const ul = $("watchlist");
  ul.textContent = "";
  for (const item of items) {
    const li = document.createElement("li");
    li.className = "wl-item";
    const info = document.createElement("div");
    info.className = "wl-info";
    const dom = document.createElement("div");
    dom.className = "wl-dom";
    dom.textContent = item.apexDomain || item.hostname;
    const sub = document.createElement("div");
    sub.className = "wl-sub";
    const th = item.theme?.name ? ` · ${item.theme.name}` : "";
    sub.textContent = `${item.platform}${th} · ${item.appCount ?? item.apps?.length ?? 0} apps`;
    info.append(dom, sub);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "wl-del";
    del.textContent = "Remove";
    del.addEventListener("click", () => {
      const next = loadWatchlist();
      delete next[item.apexDomain || item.hostname];
      saveWatchlist(next);
      renderWatchlistTab();
      if (lastReport) refreshWatchControls(lastReport);
    });
    li.append(info, del);
    ul.appendChild(li);
  }
}

function refreshWatchControls(report, overrideSaved = null) {
  const key = report.apexDomain || report.hostname;
  const saved = overrideSaved || loadWatchlist()[key] || null;
  const watchBtn = $("btn-watch");
  const pinBtn = $("btn-update-snap");
  const banner = $("diff-banner");

  if (!saved) {
    lastDiff = null;
    watchBtn.textContent = "Watch Store";
    watchBtn.classList.remove("is-watched");
    pinBtn.textContent = "Pin Snapshot";
    banner.hidden = true;
    return;
  }

  watchBtn.textContent = "Watching ✓";
  watchBtn.classList.add("is-watched");
  pinBtn.textContent = "Update Snapshot";

  const diff = diffStacks(saved, report);
  lastDiff = diff;
  if (!diff.hasChanges) {
    banner.hidden = true;
    return;
  }

  banner.hidden = false;
  $("diff-pill").textContent = `${diff.changeCount} CHANGE${diff.changeCount === 1 ? "" : "S"} DETECTED`;
  $("diff-since").textContent = `since ${String(diff.beforeCapturedAt || "").slice(0, 10)}`;
  const ul = $("diff-items");
  ul.textContent = "";
  if (diff.themeChanged) {
    const li = document.createElement("li");
    li.className = "diff-thm";
    li.textContent = `~ Theme: ${diff.beforeTheme} → ${diff.afterTheme}`;
    ul.appendChild(li);
  }
  for (const a of diff.added) {
    const li = document.createElement("li");
    li.className = "diff-add";
    li.textContent = `+ Added ${a.name} (${a.category})`;
    ul.appendChild(li);
  }
  for (const r of diff.removed) {
    const li = document.createElement("li");
    li.className = "diff-rem";
    li.textContent = `− Removed ${r.name} (${r.category})`;
    ul.appendChild(li);
  }
}

function renderReport(report, overrideSaved = null) {
  lastReport = report;
  $("store-host").textContent = report.hostname || "Unknown storefront";
  const plat = $("store-platform");
  plat.textContent = report.platform;
  plat.hidden = false;

  const themeChip = $("store-theme");
  if (report.theme.name) {
    themeChip.textContent = report.theme.isCustomTheme ? `${report.theme.name} (Custom)` : report.theme.name;
    themeChip.hidden = false;
  } else {
    themeChip.hidden = true;
  }

  $("app-count").textContent = String(report.appCount);
  $("tab-stack-count").textContent = String(report.appCount);

  const tc = $("theme-card");
  if (report.platform === "Shopify" || report.theme.name || report.shopHandle) {
    tc.hidden = false;
    $("tc-name").textContent = report.theme.name || "Not exposed in HTML";
    $("tc-id").textContent = report.theme.id ? `#${report.theme.id}` : "—";
    const shopStr = [report.shopHandle, report.currency].filter(Boolean).join(" · ");
    $("tc-shop").textContent = shopStr || "—";
  } else {
    tc.hidden = true;
  }

  const cats = $("categories");
  cats.textContent = "";
  for (const cat of CATEGORIES) {
    const list = report.byCategory[cat] || [];
    if (!list.length) continue;
    const card = document.createElement("section");
    card.className = "cat-card";
    const head = document.createElement("div");
    head.className = "cat-head";
    const name = document.createElement("span");
    name.className = "cat-name";
    name.textContent = cat;
    const cnt = document.createElement("span");
    cnt.className = "cat-cnt";
    cnt.textContent = String(list.length);
    head.append(name, cnt);
    const chips = document.createElement("div");
    chips.className = "chips";
    for (const app of list) {
      const s = document.createElement("span");
      s.className = "chip";
      s.textContent = app.name;
      chips.appendChild(s);
    }
    card.append(head, chips);
    cats.appendChild(card);
  }
  $("empty-stack").hidden = report.appCount > 0;

  const ptLink = $("link-profiletrim");
  const cgLink = $("link-capiguard");
  ptLink.hidden = !report.ecosystems.hasKlaviyo;
  cgLink.hidden = !report.ecosystems.hasAdTracking;
  if (report.ecosystems.hasAdTracking) {
    cgLink.href = `https://capiguard.com/?url=${encodeURIComponent(report.apexDomain || report.hostname)}&utm_source=stackdiff_ext&utm_medium=extension&utm_campaign=sd_v1`;
  }
  $("next-tools").hidden = !report.ecosystems.hasKlaviyo && !report.ecosystems.hasAdTracking;

  refreshWatchControls(report, overrideSaved);
  renderWatchlistTab();
  $("app").dataset.view = "ready";
}

function buildDemo(mode) {
  const baseHtml =
    '<script src="https://cdn.shopify.com/s/shop.js"></script>' +
    '<script src="https://static.klaviyo.com/onsite/js/klaviyo.js"></script>' +
    '<script src="https://cdn.attn.tv/brand/dtag.js"></script>' +
    '<script src="https://cdn.rebuyengine.com/onsite/js/rebuy.js"></script>' +
    '<script src="https://cdn-static.okendo.io/reviews.js"></script>' +
    '<script src="https://rechargecdn.com/assets/js/widget.js"></script>' +
    '<script src="https://config.gorgias.chat/gorgias-chat-bundle.js"></script>' +
    '<script src="https://cdn.intelligems.io/ig.js"></script>' +
    '<script src="https://connect.facebook.net/en_US/fbevents.js"></script>' +
    '<script src="https://www.googletagmanager.com/gtm.js?id=GTM-DEMO991"></script>' +
    'shop-pay-payment-terms x.klarnacdn.net loopreturns.com';

  if (mode === "changed") {
    const before = detectStack({
      hostname: "www.northpeakgoods.com",
      html: baseHtml + " triplepixel.js",
      scripts: [],
      resources: [],
      shopify: { detected: true, shop: "northpeak-goods.myshopify.com", currency: "USD", themeName: "Dawn", themeId: "148201944", themeStoreId: "887" },
      globals: { klaviyo: true, fbq: true, gtm: true, tripleWhale: true, Rebuy: true }
    }, "2026-12-01T14:00:00Z");

    const after = detectStack({
      hostname: "www.northpeakgoods.com",
      html: baseHtml + " getelevar.com skio.com",
      scripts: [],
      resources: [],
      shopify: { detected: true, shop: "northpeak-goods.myshopify.com", currency: "USD", themeName: "Prestige v9", themeId: "152884019", themeStoreId: "" },
      globals: { klaviyo: true, fbq: true, gtm: true, elevar: true, Rebuy: true }
    }, "2026-12-11T10:30:00Z");
    return { report: after, saved: before };
  }

  return {
    report: detectStack({
      hostname: "www.northpeakgoods.com",
      html: baseHtml + " getelevar.com",
      scripts: [],
      resources: [],
      shopify: { detected: true, shop: "northpeak-goods.myshopify.com", currency: "USD", themeName: "Prestige v9", themeId: "152884019", themeStoreId: "" },
      globals: { klaviyo: true, fbq: true, gtm: true, elevar: true, Rebuy: true }
    }, "2026-12-11T10:30:00Z"),
    saved: null
  };
}

function selectTab(which) {
  const isStack = which === "stack";
  $("tab-stack").setAttribute("aria-selected", String(isStack));
  $("tab-stack").tabIndex = isStack ? 0 : -1;
  $("tab-watch").setAttribute("aria-selected", String(!isStack));
  $("tab-watch").tabIndex = isStack ? -1 : 0;
  $("panel-stack").hidden = !isStack;
  $("panel-watch").hidden = isStack;
}

async function runScan() {
  $("app").dataset.view = "loading";
  $("state-title").textContent = "Inspecting active tab…";
  try {
    if (typeof chrome === "undefined" || !chrome.tabs || !chrome.scripting) {
      const p = new URLSearchParams(location.search);
      const { report, saved } = buildDemo(p.get("demo") || "clean");
      renderReport(report, saved);
      if (p.get("tab") === "watch") selectTab("watch");
      return;
    }

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id || isRestrictedUrl(tab.url)) {
      $("store-host").textContent = tab?.url ? tab.url.slice(0, 40) : "Restricted page";
      $("store-platform").hidden = true;
      $("store-theme").hidden = true;
      $("app-count").textContent = "–";
      $("state-title").textContent = "Open any storefront to inspect";
      $("state-msg").textContent = "Chrome restricts extensions on chrome:// and Web Store tabs. Visit any Shopify or DTC website and click StackDiff.";
      $("app").dataset.view = "restricted";
      return;
    }

    const [execRes] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: "MAIN",
      func: collectStoreSignals
    });
    const raw = execRes?.result;
    if (!raw) throw new Error("Could not read active tab DOM.");
    renderReport(detectStack(raw));
  } catch (err) {
    $("state-title").textContent = "Scan interrupted";
    $("state-msg").textContent = String(err?.message || "Refresh the tab and click StackDiff again.");
    $("app").dataset.view = "error";
  }
}

function pinCurrentStore() {
  if (!lastReport) return;
  const key = lastReport.apexDomain || lastReport.hostname;
  const store = loadWatchlist();
  store[key] = lastReport;
  saveWatchlist(store);
  refreshWatchControls(lastReport);
  renderWatchlistTab();
}

function init() {
  $("tab-stack").addEventListener("click", () => selectTab("stack"));
  $("tab-watch").addEventListener("click", () => selectTab("watch"));
  $("btn-rescan").addEventListener("click", runScan);
  $("btn-watch").addEventListener("click", pinCurrentStore);
  $("btn-update-snap").addEventListener("click", pinCurrentStore);

  $("btn-copy").addEventListener("click", async () => {
    if (!lastReport) return;
    const text = buildAgencyBriefMarkdown(lastReport, lastDiff);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const btn = $("btn-copy");
    btn.classList.add("is-copied");
    btn.textContent = "Copied Brief ✓";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.textContent = "Copy Agency Brief (.md)";
    }, 1800);
  });

  $("btn-export-csv").addEventListener("click", () => {
    const items = Object.values(loadWatchlist());
    if (!items.length) return;
    const blob = new Blob([exportWatchlistCsv(items)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "stackdiff-watchlist.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  runScan();
}

document.addEventListener("DOMContentLoaded", init);
