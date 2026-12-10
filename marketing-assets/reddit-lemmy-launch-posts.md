# Deadbolt Tech — Reddit & Lemmy Community Launch Posts

> **Voice & Rules (V2 Forensic Cobalt Standard):** Zero hype, zero fear-mongering, no "burner/crypto phone" mystique, no astroturfing. Lead with verifiable engineering proof (`https://deadbolttech.com.au/verify`), exact AUD pricing (incl. GST), OAIC *Privacy Act 1988* alignment, Australian Consumer Law (ACL) 12–24 month warranties, and open-source standards. Always disclose founder/operator affiliation upfront.

---

## 1. `r/GrapheneOS` — Technical Launch & Verification Transparency Post

**Title:** `[AU] Deadbolt Tech: Refurbished GrapheneOS Pixels in Australia with public bootloader hash verification & 12–24 mo ACL warranty`

**Body:**
Hey r/GrapheneOS — full transparency upfront: I run **Deadbolt Tech** (`deadbolttech.com.au` / `deadbolttech.au`), a 100% online Australian sovereign mail-in store and zero-access repair lab.

We started this because Australians wanting GrapheneOS usually hit two walls: either paying huge markups for imported phones with "mystery" setups, or buying a used Pixel online and hoping the seller didn't ship a carrier-locked variant or leave the bootloader unlocked.

Here is how we build, test, and ship every device:
- **Hardware & Grading (AUD, incl. GST — free AusPost Express `>= A$300`):**
  - **Google Pixel 7 (128 GB):** `A$460` B-Grade (`12 mo ACL`) · `A$540` A-Grade (`24 mo ACL`) · `A$640` Open-Box (`24 mo ACL`)
  - **Google Pixel 8a (128 GB):** `A$590` B-Grade (`12 mo ACL`) · `A$690` A-Grade (`24 mo ACL`) · `A$790` Open-Box (`24 mo ACL`)
  - **Google Pixel 8 Pro (256 GB):** `A$820` B-Grade (`12 mo ACL`) · `A$940` A-Grade (`24 mo ACL`) · `A$1,090` Open-Box (`24 mo ACL`)
  - **Google Pixel 9 (128 GB):** `A$910` B-Grade (`12 mo ACL`) · `A$1,040` A-Grade (`24 mo ACL`) · `A$1,190` Open-Box (`24 mo ACL`)
  - **Google Pixel 9 Pro (256 GB):** `A$1,120` B-Grade (`12 mo ACL`) · `A$1,290` A-Grade (`24 mo ACL`) · `A$1,490` Open-Box (`24 mo ACL`)
  - **Battery Thresholds:** `98–100%` (Open-Box), `90%+` (A-Grade), `85%+` (B-Grade).
- **Bootloader & Verified Boot Proof:**
  - Every Pixel is flashed using the official GrapheneOS release signing keys and **relocked** before shipping.
  - We never install proprietary "MDM" or custom keys—only official GrapheneOS Verified Boot (`avb_pkmd`).
  - Every parcel is sealed with a serialized **`DBT-AU-YYYYMMDD-XXXX`** tamper-evident strip and includes an A6 **Tamper-Seal Insert Card** with the expected Verified Boot key fingerprint (`SHA-256`) plus a QR link to `https://deadbolttech.com.au/verify` and steps to run **GrapheneOS Auditor** (`attestation.app`) on first boot so you can independently verify the Titan M2 attestation before signing into anything.
- **Optional Setup & Add-ons:** Ships clean at the GrapheneOS setup wizard by default, or with an isolated Owner + **Sandboxed Google Play Banking Profile (`+A$0`)** pre-configured for Australian apps (myGov, Medicare, CommBank/NAB). Signal-Shielded Faraday Pouch (`+A$35`) and YubiKey 5 NFC (`+A$105`) are also available.
- **Warranty:** **24-month** ACL hardware warranty on Open-Box and A-Grade Pixels, **12-month** ACL warranty on B-Grade, plus a **14-day change-of-mind** return window on unmodified/unsealed hardware.

If you're in Australia and already comfortable flashing your own Pixel via `grapheneos.org/install/web`, honestly—do that! It's free and takes 15 minutes. We exist for people who want a pre-inspected, battery-tested, OEM-graded Pixel with a local AU warranty and verified chain-of-custody out of the box.

Happy to answer any technical questions here or at `bench@deadbolttech.com.au` about our flashing bench, AusPost Express tamper-evident packaging, or Pixel carrier-unlock checks in Australia.

---

## 2. `r/privacy` — Four-Pillar Sovereign Hardware & Zero-Access Repair Post

**Title:** `We built an Australian mail-in privacy hardware & "Zero-Access Repair" lab — no passcodes required for physical repairs, open-source stack only`

**Body:**
Disclosure: I'm the founder of **Deadbolt Tech** (`deadbolttech.com.au`), an Australian digital-first mail-in hardware and repair laboratory.

Most repair shops ask for your phone's unlock PIN just to replace a cracked screen or swollen battery. And most "privacy phone" sellers lean on fear-mongering or closed-source software. We wanted to build the opposite: a transparent, auditable hardware lab grounded in **Australian Consumer Law (ACL)**, **OAIC *Privacy Act 1988*** data-minimisation, and **100% open-source standards**.

What we actually do across 4 pillars (all AUD incl. GST):
1. **Encrypted GrapheneOS Pixels (`A$460 – A$1,490`):** Graded Open-Box, A-Grade (`24 mo ACL`) and B-Grade (`12 mo ACL`) Google Pixels (`7`, `8a`, `8 Pro`, `9`, `9 Pro`) with Titan M2, relocked official GrapheneOS bootloader, printed `SHA-256` verification card, and optional Faraday Pouch (`+A$35`) or YubiKey 5 NFC (`+A$105`).
2. **Laptop Security Hardening (`A$249` BYO Mail-In | `A$1,290 – A$1,490` Turnkey ThinkPads):** BYO Mail-In Hardening (`A$249`, AusPost Express return kit included, `12 mo` workmanship ACL) or Turnkey A-Grade Refurb `ThinkPad T14 Gen 3` (`A$1,290`) and `ThinkPad X1 Carbon Gen 10` (`A$1,490`, both `24 mo ACL`). Full-disk encryption (LUKS2 + TPM 2.0 / FileVault), UEFI/BIOS supervisor lock, and optional YubiKey 5 NFC FIDO2 provisioning (`+A$105`).
3. **Network Security (`A$229 – A$690`):** Pre-hardened `GL.iNet Beryl AX` Travel Router (`A$229`, `12 mo ACL`, hardware WireGuard kill-switch + MAC spoofing), `OpenWrt` Sovereign Home Gateway (`A$389`, `24 mo ACL`, Trusted/IoT/Guest VLANs + DoH), and `OPNsense` SOHO Hardware Firewall (`N100 4×2.5GbE`, `A$690`, `24 mo ACL`, Suricata IDS/IPS + Unbound DoT). Custom VLAN/WireGuard profiles `+A$45`.
4. **Zero-Access OEM Tech Repair (`A$139 – A$289` + `A$18` Two-Way Express Kit, `12 mo ACL`):**
   - Pixel OEM Battery & IP68 Gasket Reseal (`A$139`)
   - ThinkPad / Laptop Battery, Keyboard or NVMe Upgrade (`A$199`, encrypted drive retained)
   - iPhone OEM Display / Battery (`A$269`, iOS Repair State)
   - Pixel 7/8/9 OEM OLED Display Replacement (`A$289`)
   - **We never ask for your unlock passcode.** We use **Android Repair Mode**, **iOS Repair State**, or external hardware test rigs, and log serialized **`DBT-AU-YYYYMMDD-XXXX`** tamper-evident seals before and after bench work.

Everything is open-source (GrapheneOS, Linux/LUKS2, WireGuard, OpenWrt, OPNsense) and built for everyday privacy-conscious Australians, journalists, lawyers, and sole traders—explicitly rejecting "burner phone" hype.

Would love feedback from this community on our verification portal (`https://deadbolttech.com.au/verify`) and Zero-Access Repair chain-of-custody SOP before mailing in a device.

---

## 3. `r/AusTech` — Australian Tech, Refurb Grading & Local Warranty Focus

**Title:** `Launched Deadbolt Tech (deadbolttech.com.au) — AU mail-in refurb GrapheneOS Pixels, WireGuard routers, ThinkPads & no-passcode repairs`

**Body:**
Hey r/AusTech, sharing a project we built out of Australia: **Deadbolt Tech** (`deadbolttech.com.au`).

We're a 100% online sovereign mail-in hardware & repair lab combining transparent Aussie refurb grading (`Open-Box` / `A-Grade` / `B-Grade`) with privacy-by-design hardware:

- **Refurbished GrapheneOS Pixels (`A$460 – A$1,490`):** From Pixel 7 B-Grade (`A$460`) and Pixel 8a A-Grade (`A$690`) up to Pixel 9 Open-Box (`A$1,190`) and Pixel 9 Pro Open-Box (`A$1,490`). Battery health tested (`98–100%` Open-Box, `90%+` A-Grade, `85%+` B-Grade), 40-point hardware QA, official relocked bootloader, plus an optional **Sandboxed Google Play Banking Profile (`+A$0`)** so myGov, Medicare, and CommBank/NAB still work cleanly.
- **No-Passcode OEM Repairs (`A$139 – A$289` + `A$18` Express Kit):** Pixel Battery & IP68 Reseal (`A$139`), Laptop Battery/KB/NVMe (`A$199`), iPhone OEM Display/Battery (`A$269`), or Pixel 7/8/9 OEM OLED (`A$289`). Put your phone in **Android Repair Mode** or **iOS Repair State**—we never ask for your PIN, and both inbound/outbound boxes use serialized `DBT-AU-YYYYMMDD-XXXX` tamper-evident seals.
- **Hardened Travel, Home & SOHO Routers (`A$229 – A$690`):** `GL.iNet Beryl AX` Travel Router (`A$229`), `OpenWrt` Home Gateway (`A$389`), and `OPNsense` N100 4×2.5GbE SOHO Firewall (`A$690`).
- **Laptop Hardening (`A$249` BYO | `A$1,290 – A$1,490` Turnkey ThinkPads):** BYO mail-in hardening (`A$249`, return kit included) or Turnkey ThinkPad `T14 Gen 3` (`A$1,290`) / `X1 Carbon Gen 10` (`A$1,490`) with LUKS2 + TPM 2.0.

All prices are in **AUD incl. GST**, with **free AusPost Express dispatch on orders `>= A$300`** (`A$18` flat under `A$300`), backed by **24-month ACL warranties** on Open-Box/A-Grade Pixels, Turnkey ThinkPads, Home Gateways & SOHO Firewalls (**12-month ACL** on B-Grade Pixels, BYO Hardening, Beryl AX & OEM Repairs), **14-day change-of-mind returns**, ABN tax invoices, and **PayID (`$0` surcharge via `pay@deadbolttech.com.au`) or Stripe** checkout.

Keen to hear what r/AusTech thinks—especially if there are specific ThinkPad models or Aussie banking/gov apps you'd like us to add to our compatibility matrix at `deadbolttech.com.au/verify`.

---

## 4. `r/OzBargain` — Deal / Value-First Community Post (Strict OzBargain Etiquette)

**Title:** `[Deadbolt Tech] Refurbished GrapheneOS Google Pixel 8a A-Grade (24m AU Warranty, Free Express) A$690 / Pixel 7 B-Grade A$460 @ Deadbolt Tech`

**Body:**
Full disclosure: I am the store operator at **Deadbolt Tech** (`deadbolttech.com.au`), posting our launch pricing per OzBargain merchant guidelines.

**Deal Summary (AUD incl. GST):**
- **Google Pixel 8a 128GB — A-Grade Refurbished (GrapheneOS, 90%+ Battery, 24-Mo ACL Warranty):** **`A$690`** Delivered *(B-Grade 85%+ Battery, 12-Mo ACL: **`A$590`**)*
- **Google Pixel 7 128GB — B-Grade Refurbished (GrapheneOS, 85%+ Battery, 12-Mo ACL Warranty):** **`A$460`** Delivered *(A-Grade 24-Mo ACL: **`A$540`** | Open-Box: **`A$640`**)*
- **GL.iNet Beryl AX Hardened Travel Router (WireGuard Kill-Switch + DoT):** **`A$229`** + `A$18` AusPost Express *(Free Express on orders `>= A$300`)*
- **Zero-Access Pixel OEM Battery & IP68 Reseal (No Passcode Required):** **`A$139`** *(`+A$18` Two-Way Tamper-Evident Express Kit; OLED Screens **`A$289`**)*

**What you actually get (no gimmicks):**
1. **Transparent Grading:** Open-Box (`98–100%` battery, `24 mo ACL`), A-Grade (`90%+` battery, `24 mo ACL`), B-Grade (`85%+` battery, `12 mo ACL`), all passing a 40-point hardware check.
2. **Official GrapheneOS + Relocked Bootloader:** Flashed with official keys, bootloader relocked, and shipped with a printed **Verified Boot SHA-256 card** and `DBT-AU-YYYYMMDD-XXXX` tamper-evident seal so you can verify hardware integrity yourself at `https://deadbolttech.com.au/verify` and `attestation.app`.
3. **Works with Aussie Apps:** Optional `+A$0` isolated Sandboxed Google Play profile ready for myGov, Medicare, and major AU banking apps.
4. **Australian Consumer Law & OAIC Alignment:** 12–24 month AU warranty, 14-day change-of-mind return on unmodified/unsealed hardware, ABN tax invoice provided.
5. **Payment:** **PayID (`pay@deadbolttech.com.au`, `$0` surcharge)** or Stripe (AU cards / Apple Pay / Google Pay).

Happy to answer questions here or at `bench@deadbolttech.com.au` on stock levels, battery health reports, or compatibility with Telstra/Optus/Vodafone VoLTE & 5G.

---

## 5. Lemmy `c/privacy` — Open-Source & Sovereign Hardware Discussion Post

**Title:** `Deadbolt Tech (AU): Auditable GrapheneOS Pixels, LUKS2/TPM ThinkPads, OPNsense/OpenWrt Routers & Zero-Access Repair`

**Body:**
Transparency first: I operate **Deadbolt Tech** (`deadbolttech.com.au`), an Australian digital-first sovereign mail-in hardware and repair lab.

We built Deadbolt Tech around a single rule: **never sell "trust me" privacy.** Every device we ship or repair relies exclusively on verifiable, open-source tooling, lawful OAIC *Privacy Act 1988* minimal intake, and physical chain-of-custody:

- **GrapheneOS Pixels (`A$460 – A$1,490`):** Pixel 7, 8a, 8 Pro, 9, and 9 Pro. Official release builds only, relocked bootloader, Titan M2 hardware attestation checklist included in the box (`https://deadbolttech.com.au/verify` + `attestation.app`), zero third-party telemetry.
- **Laptop Hardening (`A$249` BYO Mail-In / `A$1,290 – A$1,490` Turnkey ThinkPad T14 Gen 3 & X1 Carbon Gen 10):** Fedora / Debian / Qubes-ready builds with LUKS2 + TPM 2.0, UEFI supervisor lock, and optional FIDO2 YubiKey 5 NFC (`+A$105`) provisioning.
- **Network Appliances (`A$229 – A$690`):** `GL.iNet Beryl AX` (`A$229`), `OpenWrt` Sovereign Home Gateway (`A$389`), and `OPNsense` N100 4×2.5GbE SOHO Firewall (`A$690`) with strict WireGuard kill-switches, DoT/DoH, and VLAN isolation (`+A$45` custom VLAN option).
- **Zero-Access OEM Repair (`A$139 – A$289` + `A$18` Express Kit):** Screen, battery, keyboard, and NVMe repairs via AusPost Express tamper-evident mailers. No unlock passcodes requested—we use Android Repair Mode, iOS Repair State, and serialized `DBT-AU-YYYYMMDD-XXXX` tamper seals photographed at intake and dispatch.

For anyone in Australia who wants a verified, FOSS-first alternative to mainstream repair shops or overpriced "crypto phone" resellers, we'd appreciate your technical scrutiny on our verification portal and chain-of-custody workflow.
