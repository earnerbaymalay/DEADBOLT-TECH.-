# Deadbolt Tech — YouTube Teardown & Verification Scripts

> **Production Aesthetic (V2 Forensic Cobalt Standard):** Overhead Navy-Noir lab bench (`#080C12` / `#141A24` ESD mat), crisp macro lighting, calm technical narration, on-screen `JetBrains Mono` telemetry callouts in **Forensic Cobalt (`#2563EB` / `#3B82F6`)** and **Sky Cyan (`#38BDF8` / `#06B6D4`)** on `#141A24` HUD panels with `#243044` `1px` borders. **Signal Emerald (`#10B981` / `#34D399`)** is strictly reserved for cryptographic/QA pass indicators (`VERIFIED BOOT`, `TITAN M2 ATTESTATION: VERIFIED`, `CALIBRATION PASS`, `INTACT SEAL`). Zero background hype music—clean room tone + crisp mechanical/tool audio.

---

## Script A: "Zero-Access Pixel Screen Repair Without Your Passcode"
**Target Runtime:** 4:30 – 5:30 | **Goal:** Prove to privacy-conscious customers that `A$289` OEM OLED screen or `A$139` OEM battery repairs (`+A$18` Two-Way Express Kit) never require handing over an unlock PIN.

### Shot List
| Shot # | Framing | Visual Action | On-Screen HUD Overlay (`JetBrains Mono` / V2 Cobalt + Pass-Only Emerald) |
| :--- | :--- | :--- | :--- |
| **01** | Overhead wide (`#080C12` ESD mat) | Unbranded AusPost Express tamper-evident mailer box arrives; technician scans intake reference and logs intact `DBT-AU-YYYYMMDD-XXXX` seal. | `COBALT (#3B82F6)` header · `EMERALD (#10B981)` badge: `INTAKE SEAL DBT-AU-20261209-0841 [INTACT]` |
| **02** | Tight macro (phone screen) | Customer's Pixel is shown in **Android Repair Mode** (locked banner visible, user data encrypted & unmounted). | `CYAN (#38BDF8)`: `ANDROID REPAIR MODE // DATA ISOLATED` |
| **03** | Medium bench | Technician heats OLED bezel on controlled heat plate (`65°C`), lifts cracked display with suction & plastic pick—no metal near battery. | `COBALT (#60A5FA)`: `ZERO-ACCESS BENCH // NO PASSCODE REQUESTED` |
| **04** | Macro (flex cable) | Disconnect battery flex first, swap in genuine OEM Pixel OLED assembly (`A$289`), transfer proximity/ambient gasket & fresh IP68 seal. | `CYAN (#38BDF8)`: `OEM OLED ASSEMBLY // TITAN M2 UNTOUCHED` |
| **05** | Tight macro (fingerprint & touch test) | Boot into Repair Mode diagnostic test: touch grid, display uniformity, and under-display optical fingerprint calibration run without accessing user profile. | `EMERALD (#10B981)` pass badge: `CALIBRATION PASS // 0 BYTES USER DATA ACCESSED` |
| **06** | Overhead close | New serialized `DBT-AU-20261209-0842` tamper-evident strip applied across inner box seam; photo logged to `bench@deadbolttech.com.au` dispatch email. | `COBALT (#3B82F6)` card · `CYAN (#38BDF8)`: `DISPATCH SEAL DBT-AU-20261209-0842` |

### Narration Script
- **[0:00 – 0:35] Hook:**
  "If you've ever dropped your phone at a shopping centre repair kiosk, you've probably heard: *'Just write your passcode on this sticky note so we can test the screen.'* For a journalist, a lawyer, or anyone who actually cares about what's on their phone, handing over an unlocked device with full disk access is a non-starter. At Deadbolt Tech, we don't ask for your passcode. Here's how a Zero-Access Pixel screen repair actually works."
- **[0:35 – 1:25] Intake & Repair Mode:**
  "Before you even drop your phone into our `A$18` two-way AusPost Express mail-in kit, you enable **Android Repair Mode**—or on iOS, **Repair State**. Repair Mode boots a clean, isolated temporary OS image while keeping your primary user profile, Signal messages, and banking apps completely encrypted at rest. When the box hits our bench, we photograph and log your inbound `DBT-AU` tamper-evident seal before opening it."
- **[1:25 – 2:50] Physical Teardown & OEM Swap:**
  "Warming the adhesive at 65 degrees, we lift the damaged OLED assembly, disconnect the battery flex first, and clear old frame adhesive. Notice we're installing a genuine OEM-spec Pixel display—no aftermarket dim LCDs. Once seated, we reconnect the battery and apply a fresh IP68 perimeter gasket."
- **[2:50 – 4:00] Zero-Access Testing:**
  "Now the part most shops claim requires your PIN: testing touch, colour uniformity, and the under-display fingerprint sensor. Inside Repair Mode, we have full access to hardware diagnostic utilities and Google's optical fingerprint calibration tool—without ever touching your encrypted partition. Every pixel, touch zone, and biometric sensor is verified."
- **[4:00 – 4:45] Chain of Custody & Outro:**
  "We power down, exit Repair Mode, apply a new serialized Deadbolt Tech tamper seal across the inner box, and email you the dispatch photo alongside your AusPost Express tracking. Zero passcodes shared, **12-month Australian Consumer Law warranty** intact (`A$289` OEM OLED, `A$139` OEM Battery & IP68 reseal). Visit `deadbolttech.com.au/repair` to log a mail-in kit."

---

## Script B: "Verifying a Refurbished GrapheneOS Pixel Bootloader Hash"
**Target Runtime:** 5:00 – 6:00 | **Goal:** Demystify Verified Boot and show buyers how to independently audit a Deadbolt Tech Pixel (`A$460 – A$1,490`) in under 2 minutes via `deadbolttech.com.au/verify`.

### Shot List
| Shot # | Framing | Visual Action | On-Screen HUD Overlay (`JetBrains Mono` / V2 Cobalt + Pass-Only Emerald) |
| :--- | :--- | :--- | :--- |
| **01** | Overhead unboxing | Unbranded outer AusPost Express box opens to reveal sealed Deadbolt Tech inner kit; technician inspects `DBT-AU-20261209-0941` seal matching the A6 insert card. | `EMERALD (#10B981)` badge: `SEAL MATCH: DBT-AU-20261209-0941` |
| **02** | Macro (power on) | Phone powers on; yellow "Your device is loading a different operating system" screen appears with **Key ID** hash. | `CYAN (#38BDF8)`: `VERIFIED BOOT KEY ID (SHA-256)` |
| **03** | Split screen (Phone + A6 Card) | Side-by-side comparison of on-screen Key ID against the printed V2 Forensic Cobalt A6 Tamper-Seal Insert Card, `deadbolttech.com.au/verify`, and `grapheneos.org/install/web`. | `EMERALD (#10B981)` badge: `HASH MATCH CONFIRMED // BOOTLOADER LOCKED` |
| **04** | Macro (Settings -> OEM Unlocking) | Navigate to Developer Options (or Fastboot mode) showing `Bootloader: locked` and `OEM unlocking` greyed out. | `COBALT (#60A5FA)` panel · `EMERALD (#10B981)`: `DEVICE STATE: LOCKED` |
| **05** | Two-phone macro | Run **GrapheneOS Auditor** on a second device, scan QR code, show green `STRONG` Titan M2 hardware attestation result. | `EMERALD (#10B981)` pass banner: `TITAN M2 ATTESTATION: VERIFIED` |

### Narration Script
- **[0:00 – 0:40] Hook:**
  "Never trust a sticker that says 'privacy phone.' If someone sells you a pre-flashed GrapheneOS Pixel, you shouldn't take their word that it's running an untampered build—you should verify the cryptographic proof yourself. Here's how to check a Deadbolt Tech Pixel in under two minutes."
- **[0:40 – 1:45] Step 1: The Physical Seal & Yellow Verified Boot Screen:**
  "First, check the serialized `DBT-AU` tamper-evident strip on your inner box against your order confirmation email from `bench@deadbolttech.com.au`. Now power on the Pixel. Within three seconds, you'll see the yellow Verified Boot screen: *'Your device is loading a different operating system.'* That's normal—it means the Pixel is booting GrapheneOS instead of stock Google Android, and it displays a unique **Verified Boot Key ID**."
- **[1:45 – 2:55] Step 2: Match the Official GrapheneOS Fingerprint:**
  "Compare that fingerprint against the A6 verification card in your box—and don't even trust our card alone: cross-check it directly on `grapheneos.org` or our verification guide at `deadbolttech.com.au/verify`. For example, on a Pixel 8a or Pixel 9, the SHA-256 fingerprint is published openly by the GrapheneOS project. If the bootloader were unlocked or running a custom modified build, either the warning would be orange/red, or the hash wouldn't match."
- **[2:55 – 4:15] Step 3: GrapheneOS Auditor (Hardware Attestation):**
  "For cryptographic certainty, grab any second Android phone, install the official **GrapheneOS Auditor** app, and scan the QR code on your new Pixel. The Titan M2 security chip signs a hardware-backed attestation proving the bootloader is locked, Verified Boot is enforcing, and the OS binary matches official GrapheneOS releases."
- **[4:15 – 5:00] Outro:**
  "Once you see green, you're verified. Set your PIN, optionally use our isolated Sandboxed Google Play profile for Aussie banking or myGov, and you're set—backed by a 12-to-24-month Australian Consumer Law warranty and 14-day returns. Link in the description."

---

## Script C: "Inside an A$229 Travel WireGuard Router"
**Target Runtime:** 4:00 – 5:00 | **Goal:** Show what separates a Deadbolt Tech **`A$229` GL.iNet Beryl AX** hardened travel router (or `+A$45` Custom VLAN build) from an out-of-the-box retail unit.

### Shot List
| Shot # | Framing | Visual Action | On-Screen HUD Overlay (`JetBrains Mono` / V2 Cobalt + Pass-Only Emerald) |
| :--- | :--- | :--- | :--- |
| **01** | Overhead bench | `GL.iNet Beryl AX` (MT3000) next to USB-C PD power cable, flat Ethernet patch lead, and serialized `DBT-AU-20261209-1104` kit card. | `COBALT (#2563EB)` pill · `CYAN (#38BDF8)`: `DEADBOLT TRAVEL ROUTER // A$229 AUD` |
| **02** | Macro (port tour) | Point out `2.5G WAN`, `1G LAN`, `USB 3.0`, and physical **hardware toggle switch** mapped to WireGuard kill-switch. | `CYAN (#38BDF8)`: `HW TOGGLE = WIREGUARD KILL-SWITCH` |
| **03** | Screen capture (OpenWrt / LuCI) | Show clean OpenWrt/GL.iNet admin UI: randomized WAN MAC spoofing enabled, `WPA3-SAE` enforced, default passwords stripped. | `COBALT (#60A5FA)`: `WPA3-SAE + MAC RANDOMIZATION` |
| **04** | Screen capture (Firewall / DNS) | Show firewall rules blocking all non-tunnel WAN egress (`kill-switch active`) + encrypted DNS-over-TLS/HTTPS via NextDNS/Quad9. | `EMERALD (#10B981)` pass badge: `ZERO-LEAK KILL-SWITCH // DNS-OVER-TLS` |
| **05** | Live hotel Wi-Fi demo | Connect router to a simulated captive-portal hotel Wi-Fi, authenticate once, then show laptop + GrapheneOS Pixel connecting automatically through WireGuard. | `CYAN (#38BDF8)`: `1 TUNNEL -> ALL DEVICES PROTECTED` |

### Narration Script
- **[0:00 – 0:35] Hook:**
  "Public hotel Wi-Fi, coworking spaces, airport lounges—running a separate VPN app on your laptop, your phone, and your tablet is messy, and one dropped connection leaks your real IP and DNS. This is our **A$229 Deadbolt Travel Router**, and here's what we actually configure inside it before it leaves our bench."
- **[0:35 – 1:35] Hardware & Physical Kill-Switch:**
  "We start with a compact Wi-Fi 6 travel router—the GL.iNet Beryl AX—because it runs clean OpenWrt under the hood, draws power over USB-C, and has a physical side switch. Out of the box, that switch does nothing. We map it directly to your **WireGuard kill-switch**."
- **[1:35 – 3:00] What We Harden on the Bench:**
  "Instead of shipping default firmware settings, we:
  1. Strip default admin credentials and generate a unique per-unit passphrase printed on your card.
  2. Enforce **WPA3-SAE** on your private travel SSID and enable **WAN MAC randomization** so hotel networks can't track your hardware address across stays.
  3. Lock firewall egress rules so if your WireGuard tunnel drops for even a millisecond, **zero unencrypted packets leak** over the hotel WAN.
  4. Route all DNS queries through encrypted **DNS-over-TLS** with tracker and telemetry blocking."
- **[3:00 – 4:10] Real-World Travel Flow:**
  "When you check into a hotel, you plug this in via USB-C, join the hotel's Wi-Fi once as a repeater, and every device in your bag—your GrapheneOS Pixel, your ThinkPad, your work Mac—connects to your own private encrypted bubble automatically."
- **[4:10 – 4:40] Outro:**
  "`A$229` AUD (`+A$18` AusPost Express under `A$300`, or free Express shipping when bundled with a `+A$45` Custom VLAN profile, Faraday Pouch, or Pixel) with a **12-month ACL warranty** and our plug-and-play card. Check `deadbolttech.com.au/hardening` to order yours or step up to our `A$389` OpenWrt Home Gateway or `A$690` OPNsense SOHO firewall."
