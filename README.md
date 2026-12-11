# DEADBOLT TECH.

**Verifiable hardware. Zero blind trust.**  
Australia's digital-first sovereign mail-in privacy hardware & zero-access OEM repair laboratory (`deadbolttech.com.au`).

- **Live Cloudflare Pages Storefront (Recommended):** https://deadbolt-tech.pages.dev
- **Live GitHub Pages Mirror:** https://earnerbaymalay.github.io/deadbolt-tech/

---

## Four Sovereign Mail-In Pillars (Model B — 100% Online Australia)

1. **Encrypted GrapheneOS Pixels (`A$460 – A$1,490`):** Refurbished (`Open-Box`, `A-Grade`, `B-Grade`) Google Pixels (`7`, `8a`, `8 Pro`, `9`, `9 Pro`) flashed with official GrapheneOS, relocked bootloader, Titan M2 verified boot hash card, optional Sandboxed Google Play Banking Profile (`+A$0`), Faraday Pouch (`+A$35`), and YubiKey 5 NFC (`+A$105`).
2. **Laptop Security Hardening (`A$249` BYO | `A$1,290 – A$1,490` Turnkey ThinkPads):** Full-disk encryption (`LUKS2 + TPM 2.0` / `FileVault`), UEFI supervisor lock, Fedora Workstation / Qubes OS, and hardware FIDO2 key enrolment.
3. **Network Security (`A$229 – A$690`):** Pre-hardened `GL.iNet Beryl AX` travel routers, `OpenWrt` sovereign home gateways, and `OPNsense` N100 4×2.5GbE SOHO firewalls with WireGuard kill-switches, encrypted DNS, and VLAN isolation.
4. **Zero-Access OEM Tech Repair (`A$139 – A$289`):** Fast mail-in OLED, battery, and port repairs using **Android Repair Mode** / **iOS Repair State** and serialized `DBT-AU-YYYYMMDD-XXXX` void-evident seals—**we never ask for your unlock PIN**.

All hardware and services align with the **OAIC *Privacy Act 1988*** and **Australian Consumer Law (ACL)** (`24-month` warranty on Open-Box / A-Grade Pixels, turnkey ThinkPads, and home/SOHO gateways; `12-month` warranty on B-Grade Pixels, BYO hardening, travel routers, and OEM repairs; `14-day` change-of-mind returns).

---

## Repository Branches

| Branch | Description |
| :--- | :--- |
| **`alpha`** *(default)* | Production **React 19 + Vite 8 + Astryx `0.7.20`** multi-page storefront (`Forensic Cobalt` dark-only theme, V2-C Sliding Deadbolt Pin mark), Cloudflare Pages Functions (`/api/intake`), 51-item brand/marketing/print assets pack, and Model B strategy docs. |
| **`beta`** | Interactive AI Studio showcase build (`v2 Video` 90-second walkthrough player, 3D Hardware Turntable Configurator, Teardown Lab, Seal Tracker, Docs Portal, and scheduled marketing/guardrail workflows). |

---

## Tech Stack & `$0/mo` Free Hosting Architecture

- **Frontend:** React `19.1.0`, Vite `8.1.3`, TypeScript, Meta **Astryx** (`@astryxdesign/core@0.7.20`, `@astryxdesign/cli@0.7.20`, `@astryxdesign/build@0.7.20`)
- **Theme:** Custom compiled dark-only Astryx theme (`src/themes/deadbolt-tech/deadboltTechTheme.ts`) — Deep Navy-Noir (`#080C12`), Graphite (`#141A24`), Cold Titanium (`#DCE3EC`), Forensic Cobalt (`#2563EB` / `#3B82F6`), Electric Cyan (`#06B6D4`), Signal Emerald (`#10B981` pass states only)
- **Hosting & Serverless Intake:** Cloudflare Pages (`$0/mo` unlimited commercial bandwidth) + Cloudflare Pages Function [`functions/api/intake.ts`](functions/api/intake.ts) (`100k req/day` free)
- **Payments:** Stripe Payment Links + `$0`-surcharge PayID (`pay@deadbolttech.com.au`)

---

## Prerequisites & Local Development

Requires **Node.js `22+`** and **npm `10+`**.

```bash
npm ci
npm run dev          # Start local dev server
npx tsc --noEmit     # Strict TypeScript check
npm run build        # Production build to dist/
npm run preview      # Preview production build locally
npm run astryx -- theme build src/themes/deadbolt-tech/deadboltTechTheme.ts
```

---

## Key Documentation & Assets

- **Brand & Design System:** [`docs/brand-guidelines.md`](docs/brand-guidelines.md) · [`docs/brand-exploration.md`](docs/brand-exploration.md) · [`docs/design-tokens.json`](docs/design-tokens.json)
- **Business Model & Marketing:** [`docs/business-model-model-b.md`](docs/business-model-model-b.md) · [`docs/marketing-plan-90d.md`](docs/marketing-plan-90d.md) · [`docs/ai-studio-video-walkthrough-prompt.md`](docs/ai-studio-video-walkthrough-prompt.md)
- **51-Item Assets Pack & Print Kit:** [`marketing-assets/asset-manifest.json`](marketing-assets/asset-manifest.json)
- **Deployment Runbook:** [`DEPLOYMENT.md`](DEPLOYMENT.md)
