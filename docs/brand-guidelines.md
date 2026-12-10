# Deadbolt Tech — Brand Guidelines & Visual/Verbal Identity

**Brand Name:** Deadbolt Tech  
**Primary Domain:** `deadbolttech.com.au` *(brand protection: `deadbolttech.au`)*  
**Canonical Contacts:** `bench@deadbolttech.com.au` (bench/support) · `intake@deadbolttech.com.au` (automated intake) · `pay@deadbolttech.com.au` (PayID)  
**Operating Model:** Model B — Digital-First Sovereign Mail-In Store (100% online across Australia)  
**Design System:** Astryx `deadbolt-tech` (Dark-Only Forensic Lab — **Forensic Cobalt** Palette + **V2-C Sliding Deadbolt Pin**)

---

## 1. Brand Positioning & Strategic Architecture

**Deadbolt Tech** is an Australian sovereign hardware engineering and zero-access repair laboratory. Rather than positioning privacy as secrecy or hype, Deadbolt Tech frames digital self-defence as **verifiable mechanical and cryptographic engineering**.

### Core Brand Essence
> *Verifiable mechanical and cryptographic engineering — never blind trust.*

### Taglines
- **Primary Tagline:** `Verifiable hardware. Zero blind trust.`
- **Technical Wordmark Sub-Tagline:** `VERIFIABLE ENDPOINTS. ZERO TELEMETRY.`
- **Repair & Mail-In Promise:** `Locked to you. Sealed in transit. Repaired without your passcode.`

### Model B 4-Pillar Service Architecture (Canonical AUD Catalog)
All operations run 100% online nationwide via AusPost Express tamper-evident mailer boxes (`$0/mo` retail storefront lease; `$0/mo` Cloudflare Pages + Pages Functions stack):

| Pillar | Scope | Canonical Entry / Tier Pricing (AUD incl. GST) | ACL Warranty |
| :--- | :--- | :--- | :--- |
| **P1: Encrypted Pixels** | GrapheneOS Google Pixels (`Pixel 7`, `8a`, `8 Pro`, `9`, `9 Pro`) in `Open-Box`, `A-Grade`, `B-Grade` + Faraday Pouch (`+A$35`), Sandboxed Play Banking Profile (`+A$0`), YubiKey 5 NFC (`+A$105`) | `A$460` (`Pixel 7 B-Grade`) – `A$1,490` (`Pixel 9 Pro Open-Box`) | **24 mo** (Open-Box / A-Grade) · **12 mo** (B-Grade) |
| **P2: Laptop Hardening** | BYO Laptop Mail-In Hardening (LUKS2 + TPM 2.0 + YubiKey option, return kit incl.) & Turnkey Refurb ThinkPads (`T14 Gen 3`, `X1 Carbon Gen 10`) | `A$249` (BYO) · `A$1,290` (`T14 Gen 3`) · `A$1,490` (`X1 Carbon Gen 10`) | **12 mo** workmanship (BYO) · **24 mo** (Refurb ThinkPads) |
| **P3: Network Security** | Hardened `GL.iNet Beryl AX` Travel Router, `OpenWrt Sovereign Home Gateway`, `OPNsense SOHO Firewall (N100 4×2.5GbE)` (`+A$45` Custom VLAN) | `A$229` (Travel) · `A$389` (Home) · `A$690` (SOHO) | **12 mo** (Travel) · **24 mo** (Home / SOHO) |
| **P4: Zero-Access OEM Repair** | Pixel Battery/IP68 Reseal, ThinkPad/Laptop Battery/NVMe/Keyboard, iPhone Repair State Display/Battery, Pixel 7/8/9 OEM OLED (`+A$18` Two-Way Express Kit) | `A$139` – `A$289` | **12 mo** ACL repair warranty |

- **Shipping Policy:** Free AusPost Express Tamper-Sealed Dispatch on orders `>= A$300` (`A$18` flat under `A$300`; `+A$18` optional two-way tamper-evident repair kit; BYO Laptop Hardening `A$249` includes return kit).
- **Return Policy:** **14-day change-of-mind** return window on unmodified, unsealed hardware.

---

## 2. Legal, Privacy & Verbal Identity Rules

### OAIC Privacy Act 1988 & Australian Consumer Law (ACL) Posture
Deadbolt Tech explicitly rejects illicit "burner/crypto phone" stigma. Our positioning is 100% lawful, open-source privacy-by-design aligned with Australian statutory protections:
- **OAIC *Privacy Act 1988*:** Intake data collection follows Australian Privacy Principles (APPs) data-minimisation and the Notifiable Data Breaches (NDB) scheme. Customers provide a valid reply email (for chain-of-custody dispatch and ACL records) and may optionally attach a Signal/Matrix handle in intake notes; bench logs are purged after statutory retention windows.
- **Australian Consumer Law (ACL):** Every product and repair states explicit **12-month or 24-month ACL coverage** and **14-day returns** in plain English.

### Voice & Tone Matrix
Deadbolt Tech speaks **engineer-to-informed-buyer**—concrete, verifiable, and transparent—suited for scrutiny on `r/GrapheneOS`, `r/privacy`, `r/AusTech`, `r/OzBargain`, Lemmy `c/privacy`, and technical YouTube teardowns.

| Voice Pillar | Do | Don't |
| :--- | :--- | :--- |
| **Forensic & Concrete** | *"Flashed with GrapheneOS, Verified Boot locked, Titan M2 key attestation verified via Auditor."* | *"Military-grade unhackable stealth phone!"* |
| **Transparent on Grades** | *"B-Grade chassis: light micro-scuffs on frame; 100% tested OEM OLED and ≥85% battery health."* | *"Flawless like-new"* on B-Grade refurb inventory |
| **Lawful AU Clarity** | *"OAIC-aligned minimal intake, ABN tax invoice, and 24-month Australian Consumer Law warranty."* | *"Untraceable anonymous off-grid burner gear"* |
| **Zero-Access Respect** | *"Enable Android Repair Mode or iOS Repair State—we never ask for your unlock PIN."* | *"Write your passcode on the packing slip."* |

---

## 3. Canonical Identifiers & Serial Conventions

- **Domains:** `deadbolttech.com.au` (primary web & email), `deadbolttech.au` (redirect/brand protection).
- **Email & Payment Handles:**
  - `bench@deadbolttech.com.au` — public support, GPG/verification inquiries, dispatch notifications
  - `intake@deadbolttech.com.au` — `/api/intake` automated form notifications
  - `pay@deadbolttech.com.au` — `$0` surcharge PayID handle (alongside Stripe Payment Links at `1.65% + A$0.30`)
- **Serialized Tracking IDs:**
  - **Physical Tamper-Evident Void Seal (`85mm × 22mm`):** `DBT-AU-YYYYMMDD-XXXX` (e.g., `DBT-AU-20261209-0941`), accompanied by a vector QR linking to `https://deadbolttech.com.au/verify`.
  - **API Intake Reference (`/api/intake`):** `DBT-YYYYMMDD-XXXX` generated server-side upon successful intake submission.

---

## 4. V2-C Sliding Deadbolt Pin Logo System

### Anatomy
Built on a strict `120×120` vector grid (`x=14..106`, `y=22..98`, centered at `(60, 60)`):
1. **Milled D-Housing (`#DCE3EC` dark / `#0E141E` light):** `8px` uniform wall with `45°` machined outer corner chamfers and an open right portal (`y=43..77`).
2. **Vertical Strike Bar (`#DCE3EC` / `#0E141E`):** Chamfered internal locking bar separated by a `6px` air gap from the spine and a `6px` air gap from the bolt.
3. **Cobalt Bolt Shaft (`#2563EB`):** Horizontal cylinder sliding through the portal with a true `fill-rule="evenodd"` negative-space keyhole (`cx=57, cy=60, r=5.5`) and `5px` horizontal keyway slot.
4. **Electric Cyan Engagement Tip (`#06B6D4` dark / `#0891B2` light):** `45°` chamfered leading nose with two vertical security notches (display) or one bold `7px` notch in `#38BDF8` (micro `16px–32px`).

### Official Vector Suite (`public/`)

| Asset Path | ViewBox | Substrate / Use Case |
| :--- | :--- | :--- |
| `public/assets/deadbolt-logo.svg` | `0 0 120 120` | Full-color V2-C display mark for dark lab `#080C12` / `#141A24` |
| `public/assets/deadbolt-logo-mark-micro.svg` | `0 0 120 120` | Micro-tuned (`16px–32px`) mark with `8px` gap & single `7px` Cyan notch |
| `public/favicon.svg` | `0 0 120 120` | `#080C12` rounded tile (`rx="18"`, `#243044` border) + micro mark |
| `public/assets/deadbolt-logo-light.svg` | `0 0 120 120` | Light paper/invoice variant (`#0E141E` housing + `#2563EB` / `#0891B2`) |
| `public/assets/deadbolt-logo-mono-light.svg` | `0 0 120 120` | Single-color `#DCE3EC` for dark anodized metal / laser etching |
| `public/assets/deadbolt-logo-mono-dark.svg` | `0 0 120 120` | Single-color `#080C12` for monochrome thermal shipping manifests |
| `public/assets/deadbolt-logo-wordmark.svg` | `0 0 590 140` | Horizontal lockup: V2-C mark + `DEADBOLT TECH.` + `VERIFIABLE ENDPOINTS. ZERO TELEMETRY.` |

### Clear Space, Minimum Size & Misuse Rules
- **Minimum Clear Space:** `1×` mark height (`H`) around all four sides of both standalone marks and horizontal wordmarks.
- **Minimum Sizes:**
  - `deadbolt-logo-mark-micro.svg` / `favicon.svg`: `16px × 16px` digital minimum (`10mm` print minimum).
  - `deadbolt-logo.svg` (dual-notch display): `36px × 36px` digital minimum.
  - `deadbolt-logo-wordmark.svg`: `160px` digital width minimum (`35mm` print minimum).
- **Prohibited Treatments (Absolute Don'ts):**
  - Never reintroduce the legacy Kestrel Winged Padlock silhouette or make Signal Emerald (`#10B981`) the primary bolt/logo color.
  - Never apply drop shadows, outer neon glows, radial gradients, or pill enclosures around the logo.
  - Never stretch, rotate, crop, or replace the `fill-rule="evenodd"` cutouts with opaque `#080C12` patches.
  - Never place external branding on outer AusPost Express mailers (outer shipping boxes must remain plain unbranded craft/charcoal to avoid transit targeting).

---

## 5. Color System (`Forensic Cobalt` — Dark-Only Lab)

The web app enforces `<Theme theme={deadboltTechTheme} colorMode="dark">` across all routes. Hardcoded hex values in TSX are forbidden; all UI consumes Astryx semantic tokens defined in `docs/design-tokens.json`.

| Token Role | Hex | Usage & Rules |
| :--- | :--- | :--- |
| **Navy-Noir Canvas** (`--color-background-body`) | `#080C12` | Primary page canvas and hero background |
| **Deep Slate Surface** (`--color-background-surface`) | `#0E141E` | TopNav header, footer, recessed layout bands |
| **Milled Graphite** (`--color-background-card`) | `#141A24` | Cards, specification tables, quote drawer |
| **Recessed Well** (`--color-background-muted`) | `#1B2331` | SHA-256 fingerprint blocks, muted badges |
| **Cold Titanium** (`--color-text-primary`) | `#DCE3EC` | Headings, body text (`15.16:1` on canvas) |
| **Telemetry Slate** (`--color-text-secondary`) | `#94A3B8` | Supporting descriptions, captions (`7.64:1` on canvas) |
| **Forensic Cobalt** (`--color-accent`) | `#2563EB` | Primary CTA fills (`#FFFFFF` text, `5.17:1`), active selections |
| **Cobalt Text / Focus** (`--color-text-accent`) | `#60A5FA` | Inline links, `2px` keyboard focus rings (`--focus-outline-color`) |
| **Electric Cyan** (`--color-info` / `--color-text-info`) | `#06B6D4` / `#38BDF8` | Telemetry tags, network specs, V2 bolt engagement tip |
| **Signal Emerald** (`--color-success` / `--color-text-success`) | `#10B981` / `#34D399` | **PASS STATES ONLY:** Verified Boot locked, Titan M2 attestation pass, intact tamper seal (`DBT-AU-...` valid) |
| **Amber Caution** (`--color-warning`) | `#F59E0B` | B-Grade cosmetic notes, Repair Mode warnings |
| **Forensic Crimson** (`--color-error`) | `#EF4444` | Form/API errors, invalid seal alerts |
| **Hairline / Neutral Steel** (`--color-border` / `--color-border-emphasized`) | `#243044` / `#475569` | `1px` dividers and neutral switch/progress tracks |

---

## 6. Typography & Machined UI Geometry

| Role | Font Family | Weights | CSS Token |
| :--- | :--- | :--- | :--- |
| **Display & Headings** | `Barlow Condensed` | `600`, `700`, `800` | `--font-family-heading` |
| **UI & Long-Form Body** | `Figtree` | `400`, `500`, `600`, `700` | `--font-family-body` |
| **Telemetry, AUD Prices, Serials, Code** | `JetBrains Mono` | `400`, `500`, `600` | `--font-family-code` *(never `--font-mono`)* |

- **Tabular Numerals:** All AUD prices (`A$690`), warranty durations (`24 MO`), and seal serials (`DBT-AU-20261209-0941`) enforce `tabular-nums`.
- **Machined Radii:** `0px` (`none`), `2px` (`0.125rem` inner), `4px` (`0.25rem` buttons/inputs), `6px` (`0.375rem` cards), `8px` (`0.5rem` modals/pages).
