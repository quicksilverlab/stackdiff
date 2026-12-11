import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  APP_SIGNATURES,
  detectStack,
  diffStacks,
  buildAgencyBriefMarkdown,
  exportWatchlistCsv,
  extractApexDomain
} from "../detector.js";

const ROOT = resolve(import.meta.dirname, "..");

test("Catalog includes >= 65 distinct DTC & Shopify app signatures", () => {
  assert.ok(APP_SIGNATURES.length >= 65, `Expected >=65 apps, got ${APP_SIGNATURES.length}`);
  const ids = new Set(APP_SIGNATURES.map((a) => a.id));
  assert.equal(ids.size, APP_SIGNATURES.length);
});

test("Apex domain extraction handles www and multi-part TLDs", () => {
  assert.equal(extractApexDomain("www.allbirds.com"), "allbirds.com");
  assert.equal(extractApexDomain("uk.gymshark.co.uk"), "gymshark.co.uk");
});

test("Detects Shopify theme metadata + revenue stack across all 7 categories", () => {
  const report = detectStack({
    hostname: "www.northpeakgoods.com",
    html:
      '<script src="https://cdn.shopify.com/s/shop.js"></script>' +
      '<script src="https://static.klaviyo.com/onsite/js/klaviyo.js"></script>' +
      '<script src="https://cdn.rebuyengine.com/onsite/js/rebuy.js"></script>' +
      '<script src="https://cdn-static.okendo.io/reviews.js"></script>' +
      '<script src="https://rechargecdn.com/assets/js/widget.js"></script>' +
      '<script src="https://config.gorgias.chat/gorgias-chat-bundle.js"></script>' +
      '<script src="https://connect.facebook.net/en_US/fbevents.js"></script>' +
      '<script src="https://x.klarnacdn.net/kp/lib/v1/api.js"></script>',
    scripts: [],
    resources: [],
    shopify: { detected: true, shop: "northpeak.myshopify.com", currency: "USD", themeName: "Prestige v9", themeId: "152884019", themeStoreId: "" },
    globals: { klaviyo: true, fbq: true, Rebuy: true }
  }, "2026-12-11T10:00:00Z");

  assert.equal(report.platform, "Shopify");
  assert.equal(report.theme.name, "Prestige v9");
  assert.equal(report.theme.isCustomTheme, true);
  assert.equal(report.appCount, 7);
  assert.equal(report.ecosystems.hasKlaviyo, true);
  assert.equal(report.ecosystems.hasAdTracking, true);
});

test("diffStacks detects theme changes, removed apps, and added apps", () => {
  const before = detectStack({
    hostname: "store.com",
    html: "cdn.shopify.com static.klaviyo.com triplepixel.js rechargecdn.com",
    shopify: { detected: true, themeName: "Dawn", themeId: "111" }
  }, "2026-12-01T00:00:00Z");

  const after = detectStack({
    hostname: "store.com",
    html: "cdn.shopify.com static.klaviyo.com getelevar.com skio.com",
    shopify: { detected: true, themeName: "Prestige", themeId: "222" }
  }, "2026-12-11T00:00:00Z");

  const diff = diffStacks(before, after);
  assert.equal(diff.hasChanges, true);
  assert.equal(diff.themeChanged, true);
  assert.deepEqual(diff.removed.map((a) => a.id).sort(), ["recharge", "triple-whale"]);
  assert.deepEqual(diff.added.map((a) => a.id).sort(), ["elevar", "skio"]);
  assert.equal(diff.changeCount, 5);

  const brief = buildAgencyBriefMarkdown(after, diff);
  assert.match(brief, /Theme Changed:.*Dawn.*Prestige/);
  assert.match(brief, /Added \(\+2\)/);
  assert.match(brief, /Removed \(-2\)/);

  const csv = exportWatchlistCsv([after]);
  assert.match(csv, /^Domain,Platform,ShopHandle,ThemeName,ThemeId,AppCount,Apps,CapturedAt/m);
  assert.match(csv, /store\.com,Shopify,,Prestige,222,3/);
});

test("Manifest permissions & lengths obey strict Chrome Web Store limits", () => {
  const m = JSON.parse(readFileSync(join(ROOT, "manifest.json"), "utf8"));
  assert.equal(m.manifest_version, 3);
  assert.ok(m.name.length <= 75);
  assert.ok(m.short_name.length <= 12);
  assert.ok(m.description.length <= 132);
  assert.deepEqual(m.permissions, ["activeTab", "scripting"]);
  assert.equal(m.host_permissions, undefined);
});

test("Privacy guarantee: zero network imports or fetch calls in extension JS", () => {
  const forbidden = /\b(?:fetch\s*\(|XMLHttpRequest|WebSocket|navigator\.sendBeacon)\b/;
  for (const f of ["detector.js", "popup.js"]) {
    const code = readFileSync(join(ROOT, f), "utf8");
    assert.doesNotMatch(code, forbidden, `Unexpected network call in ${f}`);
  }
});
