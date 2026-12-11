# Deadbolt Tech — Email & Receipt Sequences

> **Tone & Identity (V2 Forensic Cobalt Standard):** Calm, precise, forensic-lab clarity. No marketing fluff, no emojis, clear `JetBrains Mono` serials (`DBT-YYYYMMDD-XXXX` intake IDs & `DBT-AU-YYYYMMDD-XXXX` tamper-seal IDs) and actionable checklists.  
> **Canonical Addresses:** Automated intake alerts originate from `intake@deadbolttech.com.au`; customer replies and bench dispatch confirmations go to `bench@deadbolttech.com.au`; PayID transfers go to `pay@deadbolttech.com.au` (`$0` surcharge).

---

## Email 1: Order Confirmation + Tamper-Seal Serial Receipt
**Trigger:** Immediately on checkout (Stripe Payment Link `1.65% + A$0.30` or PayID `pay@deadbolttech.com.au` confirmation) or `/api/intake` quote conversion.  
**From:** `Deadbolt Tech Bench <bench@deadbolttech.com.au>` *(Reply-To: `bench@deadbolttech.com.au`)*  
**Subject:** `[Deadbolt Tech] Order {{ORDER_REF}} Confirmed — Chain-of-Custody & Seal Serial`

```text
Hi {{CUSTOMER_FIRST_NAME}},

Your Deadbolt Tech order ({{ORDER_REF}}) is confirmed.

ORDER SUMMARY
------------------------------------------------------------
Item:               {{ITEM_NAME}} ({{GRADE_OR_SERVICE}})
Amount Paid:        A${{AMOUNT_AUD}} (incl. GST)
Shipping:           {{SHIPPING_LINE}} (Free AusPost Express >= A$300; A$18 flat < A$300)
Payment Method:     {{PAYMENT_METHOD}} (Stripe Card/Wallet or PayID: pay@deadbolttech.com.au)
ABN Invoice:        Attached / {{INVOICE_URL}}
ACL Warranty:       {{WARRANTY_TERM}} (24 mo Open-Box/A-Grade/ThinkPad/Home/SOHO · 12 mo B-Grade/BYO/Travel/Repair)
Return Policy:      14-day change-of-mind on unmodified, unsealed hardware

CHAIN-OF-CUSTODY & TAMPER-SEAL RECORD
------------------------------------------------------------
Intake Reference:   {{INTAKE_REF}}        (e.g. DBT-20261209-A1F4)
Assigned Seal ID:   {{SEAL_SERIAL_OUT}}   (e.g. DBT-AU-20261209-0941 — applied at dispatch)
Tracking (AusPost): {{TRACKING_NUMBER}}   (Generated upon lodgement)
Verify Portal:      https://deadbolttech.com.au/verify

WHAT HAPPENS NEXT
1. Hardware / Bench QA: Your device undergoes our 40-point inspection
   (or Zero-Access Repair bench work).
2. Cryptographic & Seal Log: Before sealing your inner box, we record
   your DBT-AU tamper-evident seal serial and—for GrapheneOS Pixels—your
   official Verified Boot Key ID (SHA-256).
3. Dispatch Photo: You will receive a follow-up email from
   bench@deadbolttech.com.au with a photo of your intact tamper seal
   prior to unbranded AusPost Express lodgement.

If your parcel arrives with a broken seal or a serial mismatch,
do NOT power on the device—photograph the package and reply
immediately to bench@deadbolttech.com.au.

Deadbolt Tech — Verifiable Hardware. Zero Blind Trust.
https://deadbolttech.com.au | https://deadbolttech.com.au/verify
```

---

## Email 2: Zero-Access Mail-In Kit — Android / iOS Repair Mode Prep Guide
**Trigger:** Sent when a customer logs a Pillar 4 Zero-Access Repair (`A$139–A$289` + `A$18` Two-Way Express Kit) or Pillar 2 BYO Laptop Hardening (`A$249` return kit included) via `/api/intake`, upon AusPost Express kit dispatch.  
**From:** `Deadbolt Tech Bench <bench@deadbolttech.com.au>`  
**Subject:** `[Deadbolt Tech] Prep Guide for {{INTAKE_REF}} — Enable Repair Mode (No Passcode Needed)`

```text
Hi {{CUSTOMER_FIRST_NAME}},

Your unbranded AusPost Express tamper-evident mail-in kit for
Intake Reference {{INTAKE_REF}} is on its way.

Inbound Seal Serial (enclosed in kit): {{SEAL_SERIAL_IN}}  (format: DBT-AU-YYYYMMDD-XXXX)

IMPORTANT: DO NOT SEND YOUR UNLOCK PASSCODE
Deadbolt Tech operates a strict Zero-Access Repair policy aligned with
the OAIC Privacy Act 1988. We do not need—and will never ask for—your
device PIN, pattern, or password.

HOW TO PREP YOUR DEVICE BEFORE SEALING THE BOX

Option A — Google Pixel / Android 14+ (Recommended):
1. Open Settings -> System -> Repair mode.
2. Tap "Enter repair mode" and authenticate once with your PIN.
3. Your phone will reboot into a clean, isolated diagnostic state.
   Your personal apps, photos, and Signal/banking data remain
   encrypted and unmounted while we test your new OLED or battery.

Option B — iPhone (iOS 17.5+):
1. Open Find My -> Devices -> select this iPhone.
2. Place the unit in Apple "Repair State" if prompted for OEM part
   calibration—no unlock passcode required.
3. Power off the device completely before placing it in the ESD sleeve.

Option C — Laptops & Older Devices Without Repair Mode:
Simply power the device off and ship it locked (for ThinkPad/Laptop
NVMe, battery, or keyboard repairs, your encrypted drive stays untouched;
for BYO Laptop Hardening at A$249, back up essential files prior to
LUKS2/TPM 2.0 provisioning). Our bench uses external hardware test rigs
to verify display and charging current without booting user partitions.

SEALING & LODGEMENT CHECKLIST
[ ] Place device inside the anti-static ESD pouch and foam insert.
[ ] Confirm the printed A5 Chain-of-Custody Manifest matches {{INTAKE_REF}}.
[ ] Close the inner box and apply Tamper Seal {{SEAL_SERIAL_IN}}
    across the lid seam.
[ ] Snap a quick photo of the sealed inner box for your own records.
[ ] Place inside the unbranded return AusPost Express satchel and lodge
    at any post office or yellow Express street posting box.

Questions before mailing? Reply directly to bench@deadbolttech.com.au.

Deadbolt Tech Lab — Locked to You. Sealed in Transit.
https://deadbolttech.com.au | https://deadbolttech.com.au/verify
```

---

## Email 3: 14-Day Post-Delivery Verification & Referral Follow-Up
**Trigger:** 14 days after AusPost Express delivery confirmation.  
**From:** `Deadbolt Tech Bench <bench@deadbolttech.com.au>`  
**Subject:** `[Deadbolt Tech] 14-Day Check-In ({{ORDER_REF}}): Verification, ACL Warranty & A$30 Credit`

```text
Hi {{CUSTOMER_FIRST_NAME}},

It has been 14 days since your Deadbolt Tech order ({{ORDER_REF}})
was delivered. We're checking in to make sure everything is performing
as expected.

QUICK VERIFICATION & HYGIENE CHECK
- GrapheneOS Pixels: If you haven't already, run GrapheneOS Auditor
  (https://attestation.app) from a second device and compare your
  Verified Boot Key ID at https://deadbolttech.com.au/verify to confirm
  Titan M2 hardware attestation and locked bootloader status.
- Travel & Home Routers (Beryl AX A$229 / OpenWrt A$389 / OPNsense A$690):
  Confirm your WireGuard kill-switch toggle is ON before connecting to
  any hotel, cafe, or airport Wi-Fi.
- Zero-Access Repairs & Hardware: Your {{WARRANTY_TERM}} Australian
  Consumer Law (ACL) warranty is active automatically under {{ORDER_REF}}
  (24 mo on Open-Box/A-Grade Pixels, Refurb ThinkPads, OpenWrt Home
  Gateway & OPNsense Firewall; 12 mo on B-Grade Pixels, BYO Laptop
  Hardening, Beryl AX Travel Router & OEM Repairs)—no extra registration
  needed.

NEED A SECOND LAYER OR KNOW SOMEONE WHO DOES?
Your order includes a shareable A$30 referral credit:
- Referral Code: DEADBOLT-{{REFERRAL_CODE}}
- Your friend receives A$30 off any GrapheneOS Pixel (A$460–A$1,490),
  Travel/Home Router (A$229–A$690), or Laptop Hardening order (A$249–A$1,490).
- You receive A$30 credit toward a YubiKey 5 NFC (A$105), Signal-Shielded
  Faraday Pouch (A$35), or your next Zero-Access Repair (A$139–A$289).
  PayID (pay@deadbolttech.com.au) carries A$0 surcharge on all orders.

TRADE-IN & CIRCULAR UPGRADE
Have an older unlocked Pixel (7/8 series) or ThinkPad sitting in a
drawer? Reply to bench@deadbolttech.com.au with the model and condition
for an instant trade-in quote toward your next sovereign upgrade.

Reply to this email anytime if you need help with Sandboxed Google
Play profiles, myGov/AU banking app permissions, or WireGuard configs.

Deadbolt Tech — Verifiable Hardware. Zero Blind Trust.
https://deadbolttech.com.au | https://deadbolttech.com.au/verify
```
