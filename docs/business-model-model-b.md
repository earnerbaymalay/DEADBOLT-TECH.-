# Deadbolt Tech — Model B Business Model & Sovereign Operations Blueprint

**Entity:** Deadbolt Tech (`deadbolttech.com.au` primary · `deadbolttech.au` secondary)  
**Operating Model:** Model B — Digital-First Sovereign Mail-In Store (100% online nationwide Australia)  
**Canonical Contacts:** `bench@deadbolttech.com.au` (bench & verification) · `intake@deadbolttech.com.au` (automated intake) · `pay@deadbolttech.com.au` (PayID)  
**Design & Brand System:** V2-C Sliding Deadbolt Pin · Forensic Cobalt (`#080C12` / `#2563EB` / `#06B6D4`; Signal Emerald `#10B981` pass-only)  
**Infrastructure Stack:** Stack 1 — Cloudflare Pages + Pages Functions (`$0/mo` fixed hosting & API) + Stripe Payment Links / PayID  

---

## 1. Executive Architecture: Why Model B Wins in Australia

Commercial retail leases in Australian capital cities (`A$5,500–A$9,500/month` plus fit-out, staffing, and retail insurance) force privacy hardware vendors and repair shops either to inflate hardware margins beyond rational levels or to cut corners on OEM parts and bench discipline. **Deadbolt Tech** eliminates physical storefront rent entirely (`$0/mo` retail lease) and operates as a **100% digital-first mail-in laboratory** serving all Australian states and territories via **AusPost Express tamper-evident mailer boxes**.

### Strategic Advantages of Model B
1. **Ultra-Lean Capital & Break-Even:** Launches on **`A$6,200`** total capital with **`~A$240/mo`** fixed non-hosting overhead and **`$0/mo`** fixed infrastructure, reaching full bench sustainability at just **4–6 orders per month**.
2. **Nationwide Addressable Market:** Every regional town, remote contractor, journalist, clinician, legal practitioner, and privacy-conscious household in NSW, VIC, QLD, WA, SA, TAS, ACT, and NT receives the same cryptographic verification and turnaround speed.
3. **Verifiable Chain of Custody:** Because every parcel moves through AusPost Express with serialized `DBT-AU-YYYYMMDD-XXXX` tamper-evident seals and pre-dispatch seal photography, physical transit security becomes an auditable product feature rather than an unverified promise.
4. **Plain-Box Operational Security:** Outer AusPost Express parcels remain **unbranded kraft/charcoal packaging**—protecting customers from porch theft and transit targeting—while all V2-C Sliding Deadbolt Pin branding, QR verification (`https://deadbolttech.com.au/verify`), and forensic checklists live inside the sealed inner kit.

---

## 2. Four-Pillar Service Catalog & Target Buyer Personas

All catalog prices are denominated in **AUD (incl. GST)** and reconcile directly with `src/data/catalog.ts` and `SPEC.md` §2.2.

### Pillar Summary Matrix

| Pillar | Core Offerings | Target Buyer Personas | Price Range (AUD incl. GST) | ACL Warranty |
| :--- | :--- | :--- | :--- | :--- |
| **P1: Encrypted GrapheneOS Pixels** | Pixel 7, 8a, 8 Pro, 9, 9 Pro (`Open-Box`, `A-Grade`, `B-Grade`) + Faraday Pouch (`+A$35`), Sandboxed Play Banking Profile (`+A$0`), YubiKey 5 NFC (`+A$105`) | Privacy-conscious everyday Australians, journalists, clinicians, domestic-violence safety advocates, de-Googled commuters | `A$460` – `A$1,490` | **24 mo** (Open-Box / A-Grade) · **12 mo** (B-Grade & Add-ons) |
| **P2: Laptop Security Hardening** | BYO Laptop Mail-In Hardening (return kit incl.) + Turnkey Refurb ThinkPad `T14 Gen 3` & `X1 Carbon Gen 10` (LUKS2 + TPM 2.0 + FIDO2) | Sole-trader lawyers, accountants, security researchers, remote engineers, investigative writers | `A$249` (BYO) · `A$1,290` – `A$1,490` (Turnkey) | **12 mo** workmanship (BYO) · **24 mo** (Turnkey ThinkPads) |
| **P3: Network Security** | `GL.iNet Beryl AX` Travel Router (`+A$45` Custom VLAN), `OpenWrt` Sovereign Home Gateway, `OPNsense` SOHO Hardware Firewall (`N100 4×2.5GbE`) | Frequent flyers, hotel/coworking consultants, NBN/Starlink privacy households, boutique SMB offices | `A$229` – `A$690` (`+A$45` VLAN) | **12 mo** (Travel) · **24 mo** (Home / SOHO) |
| **P4: Zero-Access OEM Tech Repair** | Pixel OEM Battery & IP68 Reseal, ThinkPad/Laptop Battery/Keyboard/NVMe, iPhone OEM Display/Battery (Repair State), Pixel 7/8/9 OEM OLED (`+A$18` Two-Way Express Kit) | Anyone refusing to hand an unlocked PIN/passcode to a shopping-centre repair kiosk; existing Pixel, iPhone & ThinkPad owners | `A$139` – `A$289` (`+A$18` Kit) | **12 mo** ACL repair warranty |

### Cosmetic Grading & Hardware Thresholds (Pillar 1 & Pillar 2 Refurbs)
- **Open-Box (`24-month ACL warranty`):** `98–100%` original battery capacity; zero chassis marks; opened solely in the Deadbolt Tech lab for official GrapheneOS flashing, bootloader relocking, and Titan M2 key verification.
- **A-Grade (`24-month ACL warranty`):** `90%+` tested battery health; mint OLED/chassis with hairline micro-marks invisible at `30 cm`; full 40-point hardware and RF seal verification.
- **B-Grade (`12-month ACL warranty`):** `85%+` tested battery health; light cosmetic frame scuffs disclosed upfront; `100%` tested OEM OLED, Titan M2 hardware keystore, and IP68/RF integrity.

---

## 3. Reconciled AUD Unit Economics

### Shipping & Payment Fee Rules
- **Shipping Policy:** Free AusPost Express Tamper-Sealed Dispatch on orders **`>= A$300`**. Orders under `A$300` incur a **`A$18`** flat AusPost Express fee (except BYO Laptop Hardening at `A$249`, which includes the return kit in its base price). Pillar 4 Zero-Access Repairs offer an optional **`+A$18`** two-way AusPost Express Tamper-Evident Kit (inbound + return).
- **Payment Processing:**
  - **Stripe Payment Links (AU Domestic Cards, Apple Pay, Google Pay):** **`1.65% + A$0.30`** per transaction (`$0/mo` fixed fee).
  - **PayID (`pay@deadbolttech.com.au`):** **`$0`** surcharge—encouraged on `A$1,000+` laptops, firewalls, and B2B orders.

### Complete Per-SKU AUD Unit Economics Table

> *Note: Stripe fees are calculated on total checkout amount (retail + customer-paid shipping where applicable). Direct shipping & packaging reflects wholesale MyPost Business Express satchels/boxes plus ESD bags, `DBT-AU-YYYYMMDD-XXXX` tamper seals, and A6 verification cards.*

#### Pillar 1: Encrypted GrapheneOS Google Pixels

| SKU & Grade (Incl. GST) | Retail (AUD) | HW / Parts COGS | AusPost & Kit | Stripe Fee (`1.65% + A$0.30`) | Net Profit (Stripe) | Margin (Stripe) | Net Profit (PayID `$0`) | Margin (PayID) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pixel 7 (128 GB) — Open-Box** | `A$640.00` | `A$425.00` | `A$18.00` | `A$10.86` | **`A$186.14`** | **29.1%** | **`A$197.00`** | **30.8%** |
| **Pixel 7 (128 GB) — A-Grade** | `A$540.00` | `A$340.00` | `A$18.00` | `A$9.21` | **`A$172.79`** | **32.0%** | **`A$182.00`** | **33.7%** |
| **Pixel 7 (128 GB) — B-Grade** | `A$460.00` | `A$280.00` | `A$18.00` | `A$7.89` | **`A$154.11`** | **33.5%** | **`A$162.00`** | **35.2%** |
| **Pixel 8a (128 GB) — Open-Box** | `A$790.00` | `A$535.00` | `A$18.00` | `A$13.34` | **`A$223.66`** | **28.3%** | **`A$237.00`** | **30.0%** |
| **Pixel 8a (128 GB) — A-Grade** | `A$690.00` | `A$435.00` | `A$18.00` | `A$11.69` | **`A$225.31`** | **32.7%** | **`A$237.00`** | **34.3%** |
| **Pixel 8a (128 GB) — B-Grade** | `A$590.00` | `A$365.00` | `A$18.00` | `A$10.04` | **`A$196.96`** | **33.4%** | **`A$207.00`** | **35.1%** |
| **Pixel 8 Pro (256 GB) — Open-Box** | `A$1,090.00` | `A$760.00` | `A$18.00` | `A$18.29` | **`A$293.71`** | **26.9%** | **`A$312.00`** | **28.6%** |
| **Pixel 8 Pro (256 GB) — A-Grade** | `A$940.00` | `A$630.00` | `A$18.00` | `A$15.81` | **`A$276.19`** | **29.4%** | **`A$292.00`** | **31.1%** |
| **Pixel 8 Pro (256 GB) — B-Grade** | `A$820.00` | `A$540.00` | `A$18.00` | `A$13.83` | **`A$248.17`** | **30.3%** | **`A$262.00`** | **32.0%** |
| **Pixel 9 (128 GB) — Open-Box** | `A$1,190.00` | `A$850.00` | `A$18.00` | `A$19.94` | **`A$302.06`** | **25.4%** | **`A$322.00`** | **27.1%** |
| **Pixel 9 (128 GB) — A-Grade** | `A$1,040.00` | `A$725.00` | `A$18.00` | `A$17.46` | **`A$279.54`** | **26.9%** | **`A$297.00`** | **28.6%** |
| **Pixel 9 (128 GB) — B-Grade** | `A$910.00` | `A$620.00` | `A$18.00` | `A$15.32` | **`A$256.68`** | **28.2%** | **`A$272.00`** | **29.9%** |
| **Pixel 9 Pro (256 GB) — Open-Box** | `A$1,490.00` | `A$1,080.00` | `A$18.00` | `A$24.89` | **`A$367.11`** | **24.6%** | **`A$392.00`** | **26.3%** |
| **Pixel 9 Pro (256 GB) — A-Grade** | `A$1,290.00` | `A$915.00` | `A$18.00` | `A$21.59` | **`A$335.41`** | **26.0%** | **`A$357.00`** | **27.7%** |
| **Pixel 9 Pro (256 GB) — B-Grade** | `A$1,120.00` | `A$780.00` | `A$18.00` | `A$18.78` | **`A$303.22`** | **27.1%** | **`A$322.00`** | **28.8%** |
| *Add-on: Signal-Shielded Faraday Pouch* | `+A$35.00` | `A$14.00` | `A$0.00` *(bundled)* | `A$0.58` *(1.65%)* | **`A$20.42`** | **58.3%** | **`A$21.00`** | **60.0%** |
| *Add-on: Sandboxed Play Banking Profile* | `+A$0.00` | `A$0.00` | `A$0.00` | `A$0.00` | **`A$0.00`** | — | **`A$0.00`** | — |
| *Add-on: YubiKey 5 NFC Hardware Key* | `+A$105.00` | `A$72.00` | `A$0.00` *(bundled)* | `A$1.73` *(1.65%)* | **`A$31.27`** | **29.8%** | **`A$33.00`** | **31.4%** |

#### Pillars 2, 3 & 4: Laptops, Network Security & Zero-Access Repairs

| SKU / Service (Incl. GST) | Retail / Collected (AUD) | HW / Parts COGS | AusPost & Kit | Stripe Fee (`1.65% + A$0.30`) | Net Profit (Stripe) | Margin (Stripe) | Net Profit (PayID `$0`) | Margin (PayID) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **P2: BYO Laptop Hardening (Return Kit Incl.)** | `A$249.00` | `A$12.00` *(seals/USB)* | `A$32.00` *(2-way)* | `A$4.41` | **`A$200.59`** | **80.6%** | **`A$205.00`** | **82.3%** |
| **P2: Hardened ThinkPad T14 Gen 3 (A-Grade)** | `A$1,290.00` | `A$820.00` | `A$25.00` *(insured)* | `A$21.59` | **`A$423.41`** | **32.8%** | **`A$445.00`** | **34.5%** |
| **P2: Hardened ThinkPad X1 Carbon Gen 10** | `A$1,490.00` | `A$960.00` | `A$25.00` *(insured)* | `A$24.89` | **`A$480.11`** | **32.2%** | **`A$505.00`** | **33.9%** |
| **P3: GL.iNet Beryl AX Travel Router** (`+A$18` ship `<A$300`) | `A$247.00` *(`A$229` + `A$18`)* | `A$128.00` | `A$18.00` | `A$4.38` | **`A$96.62`** | **39.1%** | **`A$101.00`** | **40.9%** |
| **P3: OpenWrt Sovereign Home Gateway** | `A$389.00` | `A$205.00` | `A$18.00` | `A$6.72` | **`A$159.28`** | **40.9%** | **`A$166.00`** | **42.7%** |
| **P3: OPNsense SOHO Firewall (N100 4×2.5GbE)** | `A$690.00` | `A$375.00` | `A$22.00` | `A$11.69` | **`A$281.31`** | **40.8%** | **`A$293.00`** | **42.5%** |
| *P3 Add-on: Custom VLAN / WireGuard Profile* | `+A$45.00` | `A$2.00` | `A$0.00` | `A$0.74` *(1.65%)* | **`A$42.26`** | **93.9%** | **`A$43.00`** | **95.6%** |
| **P4: Pixel OEM Battery & IP68 Reseal** (`+A$18` kit) | `A$157.00` *(`A$139` + `A$18`)* | `A$42.00` | `A$28.00` *(2-way)* | `A$2.89` | **`A$84.11`** | **53.6%** | **`A$87.00`** | **55.4%** |
| **P4: ThinkPad/Laptop Battery, KB or NVMe** (`+A$18` kit) | `A$217.00` *(`A$199` + `A$18`)* | `A$78.00` | `A$32.00` *(2-way)* | `A$3.88` | **`A$103.12`** | **47.5%** | **`A$107.00`** | **49.3%** |
| **P4: iPhone OEM Display / Battery** (`+A$18` kit) | `A$287.00` *(`A$269` + `A$18`)* | `A$118.00` | `A$28.00` *(2-way)* | `A$5.04` | **`A$135.96`** | **47.4%** | **`A$141.00`** | **49.1%** |
| **P4: Pixel 7/8/9 OEM OLED Display** (`+A$18` kit) | `A$307.00` *(`A$289` + `A$18`)* | `A$132.00` | `A$28.00` *(2-way)* | `A$5.37` | **`A$141.63`** | **46.1%** | **`A$147.00`** | **47.9%** |

---

## 4. Launch Capital (`A$6,200`), Fixed Overhead (`~A$240/mo`) & Break-Even

### Lean Launch Capital Allocation (`A$6,200`)

| Category | Allocation (AUD) | Concrete Allocation Breakdown |
| :--- | :---: | :--- |
| **Seeded Pixel Inventory** | `A$2,600` | 2× Pixel 8a A-Grade (`A$870`), 1× Pixel 8 Pro A-Grade (`A$630`), 1× Pixel 9 Open-Box (`A$850`), 1× Pixel 7 B-Grade/buffer (`A$250`) |
| **Network & Hardware Keys** | `A$950` | 3× GL.iNet Beryl AX (`A$384`), 1× OpenWrt Home Gateway (`A$205`), 3× YubiKey 5 NFC (`A$216`), 10× Faraday pouches (`A$145`) |
| **OEM Repair Parts & Bench Tooling** | `A$1,350` | ESD mat & grounding (`A$120`), 65°C controlled heat plate & precision driver kit (`A$280`), external USB-C/display test rig (`A$210`), initial OEM OLEDs/batteries/IP68 gaskets (`A$740`) |
| **Packaging & Tamper Seals** | `A$450` | AusPost Express satchels/rigid boxes (`A$220`), ESD sleeves & foam (`A$80`), 500× serialized `DBT-AU-YYYYMMDD-XXXX` tamper seals + A6/A5 print collateral (`A$150`) |
| **Domains, ABN, Insurance & Buffer** | `A$850` | `deadbolttech.com.au` & `deadbolttech.au` (`A$90`), ABN/business registration (`A$100`), liability/product cover starter deposit (`A$460`), contingency (`A$200`) |
| **Total Launch Capital** | **`A$6,200`** | **`$0` retail lease · `100%` working bench tooling, initial stock & chain-of-custody collateral** |

### Monthly Fixed Non-Hosting Overhead & Break-Even Math
- **Cloudflare Pages + `/api/intake` Functions + Turnstile:** **`$0/mo`** (Workers Free Tier: `100,000 req/day`)
- **Resend Transactional Email:** **`$0/mo`** (Free Tier: `100 emails/day`)
- **Stripe Payment Links & PayID:** **`$0/mo`** fixed (`1.65% + A$0.30` variable on Stripe; `$0` on PayID)
- **Fixed Non-Hosting Operations (`~A$240/mo`):**
  - AusPost PO Box / Parcel Locker return address: `A$35/mo`
  - Public & product liability insurance (amortised): `A$95/mo`
  - Accounting / BAS compliance & domain renewal reserve: `A$65/mo`
  - Bench consumables (IPA, adhesives, thermal pads, ESD bags, thermal labels): `A$45/mo`
- **Break-Even Calculation:**
  - At a blended net gross profit of **`A$215` per order** across hardware sales, laptop hardening, routers, and repairs:
    - **2 orders/month (`A$430` gross profit)** fully covers the `A$240/mo` fixed non-hosting overhead.
    - **4–6 orders/month (`A$860–A$1,290` gross profit)** achieves **full bench sustainability** (covering overhead, ACL warranty reserve, parts replenishment, and founder bench draw).

---

## 5. End-to-End 4-Step AusPost Express Chain-of-Custody SOP

Every hardware order, BYO laptop hardening job, and Zero-Access OEM repair follows a strict, documented four-stage custody loop:

1. **Stage 1 — Online Intake (`DBT-YYYYMMDD-XXXX`):**
   - Customer submits a request via `/api/intake` (`CartQuoteDrawer` or `RepairPage` wizard) with a valid reply email (`contactEmail`), optional Signal/Matrix handle inside `notes`, postcode/state, and device/service details—**never** an unlock PIN or password.
   - Cloudflare Pages Function `functions/api/intake.ts` validates inputs, checks Turnstile (when enabled), and returns a unique server-generated reference **`DBT-YYYYMMDD-XXXX`**.
2. **Stage 2 — Pre-Paid Tamper-Evident Kit Dispatch (`DBT-AU-YYYYMMDD-XXXX`):**
   - For Mail-In Repairs (`+A$18` two-way kit) and BYO Laptop Hardening (`A$249` kit included), Deadbolt Tech dispatches an unbranded AusPost Express parcel containing an anti-static ESD pouch, shock-absorbing foam box, printed A5 `chain-of-custody-manifest`, and serialized `85mm × 22mm` void-pattern security seal **`DBT-AU-YYYYMMDD-XXXX`**.
   - Customer activates **Android 14+ Repair Mode** (`Settings -> System -> Repair mode`) or **iOS 17.5+ Repair State** (or powers off locked devices for external rig testing), seals the inner box, snaps a photo, and lodges via AusPost Express.
3. **Stage 3 — Bench Intake & Zero-Access Verification:**
   - Bench technician photographs the intact inbound `DBT-AU-YYYYMMDD-XXXX` seal prior to breaking it.
   - **Hardware/OS builds (P1–P3):** 40-point hardware QA, official GrapheneOS flash + bootloader relock (`avb_pkmd` SHA-256 recorded), LUKS2/TPM 2.0 or WireGuard kill-switch verification.
   - **Zero-Access Repairs (P4):** Controlled `65°C` bezel heat, battery flex disconnected first, genuine OEM replacement assembly, IP68 perimeter reseal, and full touch/OLED/optical-fingerprint/current diagnostics via Repair Mode or external bench rigs (`0 bytes` of user data accessed).
4. **Stage 4 — Reseal, Photo Proof & AusPost Express Return:**
   - Inner box is sealed with a fresh serialized **`DBT-AU-YYYYMMDD-XXXX`** tamper-evident strip and packed with the printed A6 Tamper-Seal Insert Card featuring a scannable QR code pointing to `https://deadbolttech.com.au/verify`.
   - Customer receives pre-lodgement seal photography, Verified Boot SHA-256 fingerprint (for Pixels), and AusPost Express tracking via `bench@deadbolttech.com.au`.

---

## 6. Australian Legal, Privacy & Warranty Posture

Deadbolt Tech is engineered to thrive under Australian regulatory and community scrutiny—**explicitly rejecting** illicit "burner phone" or "encrypted criminal handset" tropes.

1. **OAIC *Privacy Act 1988* Alignment (APPs & NDB Scheme):**
   - **Data Minimisation (APP 3 / APP 11):** Only the minimum information required for fulfillment, AusPost Express delivery, and ACL warranty records is collected (`customerName` or alias, `contactEmail`, postcode/state, device SKU/serial). No driver's licence scans, telemetry SDKs, third-party ad trackers, or unlock passcodes are ever collected.
   - **Notifiable Data Breaches (NDB) Readiness:** Because `/api/intake` operates statelessly on Cloudflare Workers (forwarding to encrypted bench notifications/email without retaining an unencrypted public web database), blast radius is structurally minimised.
2. **Lawful Open-Source Positioning:**
   - Every Pixel ships exclusively with **official, verifiable GrapheneOS release builds** and a locked bootloader—never proprietary "black-box" firmware or disabled emergency features.
   - Every invoice is a compliant **Australian ABN tax invoice (AUD incl. GST)** payable via standard traceable **Stripe** or **PayID** (`pay@deadbolttech.com.au`).
3. **Australian Consumer Law (ACL) Warranties & Returns:**
   - **24-Month ACL Hardware Warranty:** Open-Box Pixels, A-Grade Pixels, Turnkey Refurb ThinkPads (`T14 Gen 3`, `X1 Carbon Gen 10`), `OpenWrt` Sovereign Home Gateway, and `OPNsense` SOHO Firewall.
   - **12-Month ACL Hardware / Workmanship Warranty:** B-Grade Pixels, P1 Add-ons (Faraday Pouch, YubiKey 5 NFC), BYO Laptop Hardening (`12 mo` workmanship), `GL.iNet Beryl AX` Travel Router, and all Pillar 4 Zero-Access OEM Repairs.
   - **14-Day Change-of-Mind Return Window:** Applies to unmodified hardware returned in original condition with intact verification/security seals (in addition to mandatory ACL consumer guarantees for major/minor faults).

---

## 7. Stack 1 Technical Architecture (`$0/mo` Fixed Infrastructure)

Deadbolt Tech's web storefront and intake pipeline run on **Stack 1** with zero monthly server or database fees:

| Layer | Technology | Free Tier Capacity & Configuration | Repository Source |
| :--- | :--- | :--- | :--- |
| **Static Frontend & CDN** | **Cloudflare Pages** (React 19 + Vite 8 + Astryx `0.7.20`) | Unlimited bandwidth, `500 builds/mo`, commercial use permitted, automatic Universal SSL for `deadbolttech.com.au` & `deadbolttech.au` | `wrangler.toml`, `.github/workflows/deploy-cloudflare-pages.yml` |
| **Security Headers & Routing** | Cloudflare Pages `_headers` & `_redirects` | Strict HSTS preload, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, strict CSP (`challenges.cloudflare.com`, `buy.stripe.com`), SPA fallback supporting `/verify` -> Trust Center | `public/_headers`, `public/_redirects` |
| **Serverless Intake API** | **Cloudflare Pages Functions** (`GET` / `POST` / `OPTIONS /api/intake`) | **Workers Free Tier (`100,000 req/day`)**; validates `IntakePayload`, generates `DBT-YYYYMMDD-XXXX`, enforces `contactEmail` containing `@` (with optional Signal/Matrix handle in `notes`) | `functions/api/intake.ts` |
| **Anti-Spam Protection** | **Cloudflare Turnstile** (`TURNSTILE_SECRET_KEY`) | Privacy-preserving bot protection without Google reCAPTCHA tracking | `functions/api/intake.ts` |
| **Transactional Email & Alerts** | **Resend** (`RESEND_API_KEY`) + `INTAKE_WEBHOOK_URL` | **100 emails/day free** from `intake@deadbolttech.com.au` (`reply_to: contactEmail`) + optional Matrix/Signal/Slack webhook ping | `functions/api/intake.ts`, `DEPLOYMENT.md` |
| **Payments & Invoicing** | **Stripe Payment Links** + **PayID** (`pay@deadbolttech.com.au`) | `$0/mo` fixed; Stripe `1.65% + A$0.30` (Apple Pay, Google Pay, AU cards) and PayID `$0` surcharge | `DEPLOYMENT.md`, `wrangler.toml` |
