# StackDiff — Shopify Theme, App & Tech-Stack Change Detector

Zero-tracking, 100% local Chrome MV3 extension that detects Shopify theme metadata and **68 DTC / Shopify revenue-stack apps** across 7 categories in one click — then pins stores to a local **Watchlist** so agencies, CRO teams, and ecommerce operators spot theme swaps and added/removed apps across visits without paying $295/mo for change-alert tools.

## What It Detects (100% Local on Active Tab)

- **Storefront & Theme Metadata:** Platform detection, Shopify theme name, theme ID, custom-theme indicator, shop handle, and store currency.
- **68 DTC & Shopify Apps Across 7 Categories:**
  - Email & SMS
  - Tracking & Attribution
  - Subscriptions & Loyalty
  - Reviews & UGC
  - CRO, Search & Upsell
  - Support & Post-Purchase
  - Payments & BNPL
- **Local Watchlist & Change Diff:** Pin any storefront snapshot to browser `localStorage`; revisiting the store automatically highlights theme swaps, newly added apps (`+`), and removed apps (`-`).
- **One-Click Exports:** Copy a structured **Agency Brief (`.md`)** or export your entire **Watchlist (`.csv`)**.

## Strict Privacy Architecture

- **Zero network requests** — `detector.js` and `popup.js` contain zero `fetch`, `XMLHttpRequest`, `WebSocket`, or `sendBeacon` calls (enforced by automated unit test).
- **Minimal MV3 permissions:** `activeTab` and `scripting` only — **zero `host_permissions`**, zero background tab reading, zero accounts or telemetry.

## Install Locally (Load Unpacked)

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome and enable **Developer mode**.
3. Click **Load unpacked** and select this folder.
4. Visit any Shopify storefront and click the **StackDiff** toolbar icon.

## Run Unit Tests

```bash
npm test
```

## Companion Tools by [Quicksilver Lab](https://quicksilverlab.com)

- **[CapiGuard](https://capiguard.com)** — Meta Pixel, Conversions API, first-party relay DNS & Consent Mode v2 forensic auditor ([Chrome Web Store](https://chromewebstore.google.com/detail/iehpdodfflhnjcmofadjpedhmghkbbbh) · [GitHub Action](https://github.com/marketplace/actions/capiguard-theme-release-diff))
- **[ProfileTrim](https://profiletrim.com)** — Klaviyo active-profile tier-cliff calculator, local CSV suppression analyzer & [open-source offline CLI](https://github.com/quicksilverlab/profiletrim-cli)
- **[ScorpReport](https://scorpreport.com)** — 2026 OBBBA + BLS S-Corp vs. LLC tax & reasonable-salary engine ([open-source CLI](https://github.com/quicksilverlab/scorp-2026-calc))

## License

MIT
