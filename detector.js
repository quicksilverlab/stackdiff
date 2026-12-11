// StackDiff — 100% Local Shopify Theme, DTC Revenue-Stack & App-Change Detection Engine
// Zero network requests. Zero telemetry. Zero external SDKs.

export const CATEGORIES = [
  "Email & SMS",
  "Tracking & Attribution",
  "Subscriptions & Loyalty",
  "Reviews & UGC",
  "CRO, Search & Upsell",
  "Support & Post-Purchase",
  "Payments & BNPL"
];

// Curated 68-signature DTC & Shopify revenue-stack catalog (verified live CDN/script/global fingerprints)
export const APP_SIGNATURES = [
  // Email & SMS
  { id: "klaviyo", name: "Klaviyo", category: "Email & SMS", re: /static\.klaviyo\.com|klaviyo\.com\/onsite|_learnq/i, globalKey: "klaviyo" },
  { id: "attentive", name: "Attentive", category: "Email & SMS", re: /cdn\.attn\.tv|attentivemobile\.com/i, globalKey: "attentive" },
  { id: "postscript", name: "Postscript", category: "Email & SMS", re: /sdk\.postscript\.io|postscript\.io\/sdk/i },
  { id: "omnisend", name: "Omnisend", category: "Email & SMS", re: /omnisnippet1\.com|omnisend\.com/i, globalKey: "omnisend" },
  { id: "yotpo-sms", name: "Yotpo SMSBump", category: "Email & SMS", re: /smsbump\.com|sms\.yotpo\.com/i },
  { id: "sendlane", name: "Sendlane", category: "Email & SMS", re: /sendlane\.com|sl-beacon/i },
  { id: "drip", name: "Drip", category: "Email & SMS", re: /tag\.getdrip\.com|getdrip\.com/i },
  { id: "mailchimp", name: "Mailchimp", category: "Email & SMS", re: /chimpstatic\.com|list-manage\.com/i },
  { id: "privy", name: "Privy", category: "Email & SMS", re: /widget\.privy\.com/i },
  { id: "justuno", name: "Justuno", category: "Email & SMS", re: /cdn\.justuno\.com/i },
  { id: "amped", name: "Amped", category: "Email & SMS", re: /amped\.io|cdn\.amped\.io/i },

  // Tracking & Attribution
  { id: "meta-pixel", name: "Meta Pixel", category: "Tracking & Attribution", re: /connect\.facebook\.net\/[^"'\s]*fbevents\.js|facebook\.com\/tr\?|facebook-pixel|facebookcapienabled/i, globalKey: "fbq" },
  { id: "ga4", name: "Google Analytics 4", category: "Tracking & Attribution", re: /googletagmanager\.com\/gtag\/js\?id=G-|\bG-[A-Z0-9]{10}\b/i },
  { id: "gtm", name: "Google Tag Manager", category: "Tracking & Attribution", re: /googletagmanager\.com\/gtm\.js|\bGTM-[A-Z0-9]{5,10}\b/i, globalKey: "gtm" },
  { id: "google-ads", name: "Google Ads", category: "Tracking & Attribution", re: /googleadservices\.com|\bAW-\d{7,12}\b/i },
  { id: "tiktok-pixel", name: "TikTok Pixel", category: "Tracking & Attribution", re: /analytics\.tiktok\.com|ttq\.load/i, globalKey: "ttq" },
  { id: "pinterest-tag", name: "Pinterest Tag", category: "Tracking & Attribution", re: /s\.pinimg\.com\/ct\/core\.js|pintrk\(/i, globalKey: "pintrk" },
  { id: "snap-pixel", name: "Snap Pixel", category: "Tracking & Attribution", re: /sc-static\.net\/scevent/i, globalKey: "snaptr" },
  { id: "triple-whale", name: "Triple Whale", category: "Tracking & Attribution", re: /triplepixel|triplewhale|api\.config-security\.com\/event/i, globalKey: "tripleWhale" },
  { id: "elevar", name: "Elevar", category: "Tracking & Attribution", re: /getelevar\.com|ElevarDataLayer|ElevarGtmSuite/i, globalKey: "elevar" },
  { id: "northbeam", name: "Northbeam", category: "Tracking & Attribution", re: /j\.northbeam\.io|northbeam\.io/i },
  { id: "stape", name: "Stape / sGTM", category: "Tracking & Attribution", re: /stape\.io|stape\.net/i },
  { id: "hyros", name: "Hyros", category: "Tracking & Attribution", re: /hyros\.com/i },
  { id: "blotout", name: "Blotout EdgeTag", category: "Tracking & Attribution", re: /blotout\.io|edgetag/i },
  { id: "littledata", name: "Littledata", category: "Tracking & Attribution", re: /littledata\.io/i },
  { id: "analyzify", name: "Analyzify", category: "Tracking & Attribution", re: /analyzify/i },
  { id: "clarity", name: "Microsoft Clarity", category: "Tracking & Attribution", re: /clarity\.ms\/tag/i, globalKey: "clarity" },
  { id: "hotjar", name: "Hotjar", category: "Tracking & Attribution", re: /static\.hotjar\.com/i, globalKey: "hj" },
  { id: "fullstory", name: "FullStory", category: "Tracking & Attribution", re: /fullstory\.com\/s\/fs\.js/i },

  // Subscriptions & Loyalty
  { id: "recharge", name: "Recharge", category: "Subscriptions & Loyalty", re: /rechargecdn\.com|rechargeapps\.com|rechargepayments\.com/i },
  { id: "skio", name: "Skio", category: "Subscriptions & Loyalty", re: /skio\.com|skio-plan-picker/i },
  { id: "loop-subs", name: "Loop Subscriptions", category: "Subscriptions & Loyalty", re: /loopwork\.co|loop-subscriptions/i },
  { id: "stay-ai", name: "Stay AI", category: "Subscriptions & Loyalty", re: /stay\.ai|retent\.io/i },
  { id: "ordergroove", name: "Ordergroove", category: "Subscriptions & Loyalty", re: /static\.ordergroove\.com/i },
  { id: "bold-subs", name: "Bold Commerce", category: "Subscriptions & Loyalty", re: /boldcommerce\.com|boldapps\.net/i },
  { id: "smile-io", name: "Smile.io", category: "Subscriptions & Loyalty", re: /js\.smile\.io|smile-ui-container/i },
  { id: "loyaltylion", name: "LoyaltyLion", category: "Subscriptions & Loyalty", re: /sdk\.loyaltylion\.net/i },
  { id: "yotpo-loyalty", name: "Yotpo Loyalty", category: "Subscriptions & Loyalty", re: /cdn-widgetsrepository\.yotpo\.com|swellrewards\.com/i },
  { id: "rivo", name: "Rivo Loyalty", category: "Subscriptions & Loyalty", re: /rivo\.io/i },
  { id: "rise-ai", name: "Rise.ai", category: "Subscriptions & Loyalty", re: /rise-ai\.com|str\.rise-ai\.com/i },

  // Reviews & UGC
  { id: "yotpo-reviews", name: "Yotpo Reviews", category: "Reviews & UGC", re: /staticw2\.yotpo\.com|yotpo\.com\/widget/i },
  { id: "okendo", name: "Okendo", category: "Reviews & UGC", re: /cdn-static\.okendo\.io|okendo\.io/i },
  { id: "judgeme", name: "Judge.me", category: "Reviews & UGC", re: /cdn\.judge\.me|jdgm-widget/i },
  { id: "stamped", name: "Stamped.io", category: "Reviews & UGC", re: /cdn1\.stamped\.io|stamped\.io/i },
  { id: "loox", name: "Loox", category: "Reviews & UGC", re: /loox\.io\/widget/i },
  { id: "junip", name: "Junip", category: "Reviews & UGC", re: /juniphq\.com|junip-product/i },
  { id: "reviews-io", name: "Reviews.io", category: "Reviews & UGC", re: /widget\.reviews\.io/i },
  { id: "trustpilot", name: "Trustpilot", category: "Reviews & UGC", re: /widget\.trustpilot\.com/i },
  { id: "bazaarvoice", name: "Bazaarvoice", category: "Reviews & UGC", re: /apps\.bazaarvoice\.com/i },

  // CRO, Search & Upsell
  { id: "rebuy", name: "Rebuy", category: "CRO, Search & Upsell", re: /cdn\.rebuyengine\.com|rebuy-widget/i, globalKey: "Rebuy" },
  { id: "searchspring", name: "Searchspring", category: "CRO, Search & Upsell", re: /cdn\.searchspring\.net/i },
  { id: "algolia", name: "Algolia", category: "CRO, Search & Upsell", re: /algoliasearch|algolianet\.com/i },
  { id: "nosto", name: "Nosto", category: "CRO, Search & Upsell", re: /connect\.nosto\.com/i },
  { id: "boost-commerce", name: "Boost AI Search", category: "CRO, Search & Upsell", re: /boostcommerce\.net|boost-pfs/i },
  { id: "intelligems", name: "Intelligems", category: "CRO, Search & Upsell", re: /cdn\.intelligems\.io/i },
  { id: "shoplift", name: "Shoplift", category: "CRO, Search & Upsell", re: /shoplift\.ai|cdn\.shoplift\.ai/i },
  { id: "heatmap", name: "Heatmap.com", category: "CRO, Search & Upsell", re: /portal\.heatmap\.com|heatmap\.com\/js/i },
  { id: "aftersell", name: "Aftersell", category: "CRO, Search & Upsell", re: /aftersell\.app/i },
  { id: "replo", name: "Replo", category: "CRO, Search & Upsell", re: /replo\.app|replo-page/i },
  { id: "shogun", name: "Shogun", category: "CRO, Search & Upsell", re: /getshogun\.com|shogun-root/i },
  { id: "pagefly", name: "PageFly", category: "CRO, Search & Upsell", re: /cdn\.pagefly\.io|__pf/i },

  // Support & Post-Purchase
  { id: "gorgias", name: "Gorgias", category: "Support & Post-Purchase", re: /config\.gorgias\.chat|gorgias\.io/i, globalKey: "GorgiasChat" },
  { id: "zendesk", name: "Zendesk", category: "Support & Post-Purchase", re: /static\.zdassets\.com|zendesk\.com\/embeddable/i },
  { id: "richpanel", name: "Richpanel", category: "Support & Post-Purchase", re: /richpanel\.com/i },
  { id: "gladly", name: "Gladly", category: "Support & Post-Purchase", re: /cdn\.gladly\.com/i },
  { id: "tidio", name: "Tidio", category: "Support & Post-Purchase", re: /code\.tidio\.co/i },
  { id: "loop-returns", name: "Loop Returns", category: "Support & Post-Purchase", re: /loopreturns\.com/i },
  { id: "narvar", name: "Narvar", category: "Support & Post-Purchase", re: /narvar\.com/i },
  { id: "malomo", name: "Malomo", category: "Support & Post-Purchase", re: /gomalomo\.com/i },
  { id: "route", name: "Route", category: "Support & Post-Purchase", re: /cdn\.routeapp\.io|route-widget/i },
  { id: "aftership", name: "AfterShip", category: "Support & Post-Purchase", re: /aftership\.com|automizely/i },

  // Payments & BNPL
  { id: "shop-pay", name: "Shop Pay", category: "Payments & BNPL", re: /shop-pay-payment-terms|shopify-accelerated-checkout|shop\.app\/pay/i },
  { id: "klarna", name: "Klarna", category: "Payments & BNPL", re: /x\.klarnacdn\.net|klarna-placement/i },
  { id: "afterpay", name: "Afterpay", category: "Payments & BNPL", re: /js\.afterpay\.com|afterpay-placement/i },
  { id: "affirm", name: "Affirm", category: "Payments & BNPL", re: /cdn1\.affirm\.com|affirm-as-low-as/i },
  { id: "sezzle", name: "Sezzle", category: "Payments & BNPL", re: /widget\.sezzle\.com/i }
];

export function extractApexDomain(hostname) {
  const host = String(hostname || "").toLowerCase().replace(/^www\./, "");
  const parts = host.split(".").filter(Boolean);
  if (parts.length <= 2) return host;
  const twoLevelTlds = new Set(["co.uk", "org.uk", "com.au", "net.au", "co.nz", "co.jp", "com.br", "com.mx", "co.za", "com.sg"]);
  const lastTwo = parts.slice(-2).join(".");
  if (twoLevelTlds.has(lastTwo) && parts.length >= 3) return parts.slice(-3).join(".");
  return lastTwo;
}

// Executed inside active tab MAIN world via chrome.scripting.executeScript (must be 100% self-contained).
export function collectStoreSignals() {
  const MAX_HTML = 350000;
  const rawHtml = (document.documentElement ? document.documentElement.outerHTML : "") || "";
  const html = rawHtml.length > MAX_HTML ? rawHtml.slice(0, MAX_HTML) : rawHtml;

  const scripts = [];
  try {
    for (const s of document.scripts) {
      if (s.src) scripts.push(String(s.src).slice(0, 300));
      if (scripts.length >= 260) break;
    }
  } catch {}

  const resources = [];
  try {
    for (const e of performance.getEntriesByType("resource") || []) {
      if (e.name) resources.push(String(e.name).slice(0, 300));
      if (resources.length >= 350) break;
    }
  } catch {}

  const sh = window.Shopify || null;
  const themeObj = sh && sh.theme ? sh.theme : null;
  const shopify = sh
    ? {
        detected: true,
        shop: sh.shop ? String(sh.shop).slice(0, 140) : "",
        currency: sh.currency && sh.currency.active ? String(sh.currency.active).slice(0, 12) : "",
        country: sh.country ? String(sh.country).slice(0, 12) : "",
        themeName: themeObj && themeObj.name ? String(themeObj.name).slice(0, 120) : "",
        themeId: themeObj && themeObj.id ? String(themeObj.id).slice(0, 40) : "",
        themeStoreId: themeObj && themeObj.theme_store_id != null ? String(themeObj.theme_store_id).slice(0, 40) : "",
        themeRole: themeObj && themeObj.role ? String(themeObj.role).slice(0, 40) : ""
      }
    : { detected: false, shop: "", currency: "", country: "", themeName: "", themeId: "", themeStoreId: "", themeRole: "" };

  const globals = {
    klaviyo: Boolean(window._learnq || window.klaviyo),
    attentive: Boolean(window.__attentive),
    omnisend: Boolean(window.omnisend),
    fbq: typeof window.fbq === "function" || Boolean(window._fbq),
    gtm: Boolean(window.google_tag_manager),
    ttq: Boolean(window.ttq),
    pintrk: Boolean(window.pintrk),
    snaptr: Boolean(window.snaptr),
    tripleWhale: Boolean(window.TriplePixel || window.TriplePixelData),
    elevar: Boolean(window.ElevarGtmSuite || window.ElevarDataLayer),
    clarity: typeof window.clarity === "function",
    hj: typeof window.hj === "function",
    Rebuy: Boolean(window.Rebuy),
    GorgiasChat: Boolean(window.GorgiasChat)
  };

  return {
    url: location.href,
    hostname: (location.hostname || "").toLowerCase(),
    title: (document.title || "").slice(0, 140),
    html,
    scripts,
    resources,
    shopify,
    globals
  };
}

export function detectStack(raw, capturedAtIso = new Date().toISOString()) {
  const html = String(raw.html || "");
  const allText = html + "\n" + (raw.scripts || []).join("\n") + "\n" + (raw.resources || []).join("\n");
  const lower = allText.toLowerCase();
  const hostname = String(raw.hostname || "").toLowerCase();
  const apexDomain = extractApexDomain(hostname);
  const sh = raw.shopify || {};
  const g = raw.globals || {};

  // 1. Platform
  let platform = "Custom / Web";
  const isShopify = Boolean(sh.detected || lower.includes("cdn.shopify.com") || lower.includes("shopify-section") || lower.includes("myshopify.com"));
  if (isShopify) platform = "Shopify";
  else if (lower.includes("wp-content/plugins/woocommerce") || lower.includes("woocommerce")) platform = "WooCommerce";
  else if (lower.includes("bigcommerce")) platform = "BigCommerce";
  else if (lower.includes("webflow.js") || lower.includes("data-wf-site")) platform = "Webflow";
  else if (lower.includes("__next_data__") || lower.includes("_next/static")) platform = "Next.js";
  else if (lower.includes("magento") || lower.includes("mage/cookies")) platform = "Magento";

  // Extract Shopify theme fallback from HTML if window.Shopify.theme wasn't populated
  let themeName = sh.themeName || "";
  let themeId = sh.themeId || "";
  let themeStoreId = sh.themeStoreId || "";
  if (!themeName) {
    const m = html.match(/Shopify\.theme\s*=\s*\{[^}]*"name"\s*:\s*"([^"]{1,100})"/i);
    if (m) themeName = m[1];
  }
  if (!themeId) {
    const m = html.match(/Shopify\.theme\s*=\s*\{[^}]*"id"\s*:\s*(\d{5,20})/i);
    if (m) themeId = m[1];
  }
  if (!themeStoreId) {
    const m = html.match(/Shopify\.theme\s*=\s*\{[^}]*"theme_store_id"\s*:\s*(\d{1,10})/i);
    if (m) themeStoreId = m[1];
  }

  let shopHandle = sh.shop || "";
  if (!shopHandle) {
    const m = html.match(/Shopify\.shop\s*=\s*["']([a-z0-9-]+\.myshopify\.com)["']/i);
    if (m) shopHandle = m[1];
  }

  // 2. Detect all matching apps
  const apps = [];
  for (const sig of APP_SIGNATURES) {
    const viaGlobal = sig.globalKey ? Boolean(g[sig.globalKey]) : false;
    const viaPattern = sig.re.test(allText);
    if (viaGlobal || viaPattern) {
      apps.push({ id: sig.id, name: sig.name, category: sig.category });
    }
  }

  const byCategory = {};
  for (const cat of CATEGORIES) byCategory[cat] = [];
  for (const app of apps) byCategory[app.category].push(app);

  const appIds = apps.map((a) => a.id);
  const hasKlaviyo = appIds.includes("klaviyo");
  const hasAdTracking = appIds.some((id) => ["meta-pixel", "triple-whale", "elevar", "gtm", "ga4"].includes(id));

  return {
    schemaVersion: "stackdiff/1.0",
    capturedAt: capturedAtIso,
    hostname,
    apexDomain,
    platform,
    shopHandle,
    currency: sh.currency || "",
    country: sh.country || "",
    theme: {
      name: themeName,
      id: themeId,
      storeId: themeStoreId,
      isCustomTheme: Boolean(isShopify && themeName && !themeStoreId)
    },
    appCount: apps.length,
    apps,
    appIds,
    byCategory,
    ecosystems: { hasKlaviyo, hasAdTracking }
  };
}

export function diffStacks(beforeSnap, afterSnap) {
  const bApps = new Map((beforeSnap.apps || []).map((a) => [a.id, a]));
  const aApps = new Map((afterSnap.apps || []).map((a) => [a.id, a]));

  const added = [];
  const removed = [];
  for (const [id, app] of aApps.entries()) {
    if (!bApps.has(id)) added.push(app);
  }
  for (const [id, app] of bApps.entries()) {
    if (!aApps.has(id)) removed.push(app);
  }

  const bThemeName = beforeSnap.theme?.name || "";
  const aThemeName = afterSnap.theme?.name || "";
  const bThemeId = beforeSnap.theme?.id || "";
  const aThemeId = afterSnap.theme?.id || "";
  const themeChanged =
    (bThemeName && aThemeName && bThemeName !== aThemeName) ||
    (bThemeId && aThemeId && bThemeId !== aThemeId);

  const changeCount = added.length + removed.length + (themeChanged ? 1 : 0);

  return {
    hostname: afterSnap.hostname,
    apexDomain: afterSnap.apexDomain,
    beforeCapturedAt: beforeSnap.capturedAt,
    afterCapturedAt: afterSnap.capturedAt,
    themeChanged,
    beforeTheme: bThemeName ? `${bThemeName}${bThemeId ? ` (#${bThemeId})` : ""}` : "Unknown",
    afterTheme: aThemeName ? `${aThemeName}${aThemeId ? ` (#${aThemeId})` : ""}` : "Unknown",
    added,
    removed,
    changeCount,
    hasChanges: changeCount > 0
  };
}

export function buildAgencyBriefMarkdown(report, diff = null) {
  const lines = [
    `## StackDiff Storefront Brief — ${report.hostname}`,
    "",
    `- **Platform:** ${report.platform}${report.shopHandle ? ` (${report.shopHandle})` : ""}${report.currency ? ` · ${report.currency}` : ""}`,
    `- **Theme:** ${report.theme.name ? `${report.theme.name}${report.theme.id ? ` (ID ${report.theme.id})` : ""}${report.theme.isCustomTheme ? " · Custom" : ""}` : "Not exposed"}`,
    `- **Detected Revenue Stack:** ${report.appCount} app${report.appCount === 1 ? "" : "s"}`,
    `- **Scanned At:** ${report.capturedAt}`,
    ""
  ];

  for (const cat of CATEGORIES) {
    const list = report.byCategory[cat] || [];
    if (list.length) {
      lines.push(`- **${cat}:** ${list.map((a) => a.name).join(", ")}`);
    }
  }

  if (diff && diff.hasChanges) {
    lines.push("", `### Stack Changes Since ${diff.beforeCapturedAt.slice(0, 10)}`);
    if (diff.themeChanged) lines.push(`- **Theme Changed:** ${diff.beforeTheme} -> ${diff.afterTheme}`);
    if (diff.added.length) lines.push(`- **Added (+${diff.added.length}):** ${diff.added.map((a) => a.name).join(", ")}`);
    if (diff.removed.length) lines.push(`- **Removed (-${diff.removed.length}):** ${diff.removed.map((a) => a.name).join(", ")}`);
  }

  lines.push("", "Generated 100% locally by StackDiff (https://quicksilverlab.com)");
  return lines.join("\n");
}

function csvCell(v) {
  const s = v == null ? "" : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function exportWatchlistCsv(snapshots) {
  const headers = ["Domain", "Platform", "ShopHandle", "ThemeName", "ThemeId", "AppCount", "Apps", "CapturedAt"];
  const rows = snapshots.map((s) =>
    [
      s.apexDomain || s.hostname,
      s.platform,
      s.shopHandle || "",
      s.theme?.name || "",
      s.theme?.id || "",
      s.appCount ?? (s.apps || []).length,
      (s.apps || []).map((a) => a.name).join("; "),
      s.capturedAt || ""
    ]
      .map(csvCell)
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n") + "\n";
}
