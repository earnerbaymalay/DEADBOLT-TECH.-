# Deadbolt Tech — Brand Concept & V2 Logo Design Exploration

**Status:** Locked for Production (`Evolved Palette A: Forensic Cobalt` + `V2-C: Dual-Scale Sliding Deadbolt Pin`)  
**Visual Comparison Board:** [`marketing-assets/boards/brand-exploration-v2-vs-palettes.png`](../marketing-assets/boards/brand-exploration-v2-vs-palettes.png)  
**Canonical Token Spec:** [`docs/design-tokens.json`](./design-tokens.json)

---

## 1. Strategic Realignment Rationale

The initial `deadbolt-tech` prototype paired a **Signal Emerald (`#10B981`)** primary accent with the **Kestrel Winged Padlock** mark. While functional for an early prototype, design review revealed two structural weaknesses for a community-scrutinised Australian hardware security & repair lab:

1. **Semantic Dilution of Signal Emerald:** Using `#10B981` for every CTA button, brand dot, and nav highlight blurred the distinction between *marketing actions* and *cryptographic verification states* (Titan M2 Verified Boot locked, intact tamper-seal confirmation).
2. **Micro-Scale Fragility of Winged Geometry:** The three-feather wing + diagonal slash on the legacy padlock collapsed into jagged anti-aliased noise at `16×16` favicon and `85mm × 22mm` thermal tamper-seal scales.

The redesign resolves both defects by:
- Shifting the brand axis to a **blue-forward dark forensic lab palette** (`Forensic Cobalt`), isolating Signal Emerald strictly to **pass states**.
- Evolving the **V2 Sliding Deadbolt Pin** (`08_deadbolt_logo_variations.md`) through three geometric iterations (`V2-A` → `V2-B` → `V2-C`) to achieve CNC-machined precision at display scale and crystal-clear silhouette legibility at `16px–32px`.

---

## 2. Palette Exploration: Palettes A vs. B vs. C

| Dimension | **Palette A: Forensic Cobalt** *(Locked)* | **Palette B: Arctic Blue + Signal Emerald** | **Palette C: Stealth Sapphire + Steel** |
| :--- | :--- | :--- | :--- |
| **Lab Canvas / Card** | `#080C12` / `#141A24` | `#0B0D10` / `#151B22` | `#090D14` / `#161E2B` |
| **Primary Text** | `#DCE3EC` (Cold Titanium) | `#D4D8DD` (Cold Titanium) | `#D8E1EC` (Cold Titanium) |
| **Primary CTA Accent** | `#2563EB` Cobalt (`#FFFFFF` text, `5.17:1`) | `#0EA5E9` Arctic Sky | `#1D4ED8` / `#60A5FA` Sapphire |
| **Secondary / Telemetry** | `#06B6D4` / `#38BDF8` Electric Cyan | `#10B981` Signal Emerald | `#475569` Neutral Steel |
| **Pass / Verified Boot** | `#10B981` / `#34D399` *(Pass-only)* | `#10B981` *(Shared with UI)* | `#60A5FA` *(No green pass channel)* |
| **Evaluation Verdict** | **LOCKED.** Deep Navy-Noir creates high contrast with Cobalt + Cyan telemetry while keeping Emerald strictly meaningful. | **Rejected.** Overusing Emerald in secondary UI dilutes Verified Boot and intact-seal trust cues. | **Rejected.** Removing a dedicated green pass channel slows visual scanning of QA/attestation states. |

### WCAG 2.1 Contrast Verification (Evolved Palette A)

Every foreground/background pairing in the locked **Forensic Cobalt** system was audited for WCAG 2.1 AA/AAA compliance:

| Token Pair | Foreground | Background | Ratio | Standard |
| :--- | :--- | :--- | :--- | :--- |
| Primary Body on Lab Canvas | `#DCE3EC` (`--color-text-primary`) | `#080C12` (`--color-background-body`) | **15.16:1** | AAA Pass |
| Primary Body on Card Panel | `#DCE3EC` (`--color-text-primary`) | `#141A24` (`--color-background-card`) | **13.50:1** | AAA Pass |
| Secondary Meta on Lab Canvas | `#94A3B8` (`--color-text-secondary`) | `#080C12` (`--color-background-body`) | **7.64:1** | AAA Pass |
| Secondary Meta on Card Panel | `#94A3B8` (`--color-text-secondary`) | `#141A24` (`--color-background-card`) | **6.81:1** | AA+ Pass |
| Primary CTA Button | `#FFFFFF` (`--color-on-accent`) | `#2563EB` (`--color-accent`) | **5.17:1** | AA Pass |
| Non-Text Cobalt Accent on Canvas | `#2563EB` (`--color-accent`) | `#080C12` (`--color-background-body`) | **3.67:1** | AA Non-Text (`>= 3:1`) |
| Accent Link Text on Card | `#60A5FA` (`--color-text-accent`) | `#141A24` (`--color-background-card`) | **6.87:1** | AA+ Pass |
| Telemetry Cyan on Canvas | `#38BDF8` (`--color-text-info`) | `#080C12` (`--color-background-body`) | **9.15:1** | AAA Pass |
| Verified Boot Pass on Canvas | `#34D399` (`--color-text-success`) | `#080C12` (`--color-background-body`) | **10.19:1** | AAA Pass |
| Solid Info Fill (`on-info`) | `#041E24` (`--color-on-info`) | `#06B6D4` (`--color-info`) | **7.11:1** | AAA Pass |
| Solid Pass Fill (`on-success`) | `#041C14` (`--color-on-success`) | `#10B981` (`--color-success`) | **7.01:1** | AAA Pass |

**Astryx Track Integrity Note:** `--color-border-emphasized` is intentionally locked to neutral steel (`#475569`) rather than Cobalt blue because `@astryxdesign/theme-neutral` maps `.astryx-switch` and `.astryx-progress-bar` background tracks to `--color-border-emphasized`. Keeping it neutral preserves unmistakable off/on state differentiation, while keyboard focus rings use `--focus-outline-color: #60A5FA` (`2px solid`, `3px` offset).

---

## 3. V2 Sliding Deadbolt Pin Geometry Studies (`V2-A` → `V2-B` → `V2-C`)

Starting from the V2 base silhouette in `08_deadbolt_logo_variations.md` (milled D-housing + vertical strike bar + Cobalt/Cyan sliding bolt cylinder), three progressive vector geometry iterations were constructed and visually stress-tested inside a `120×120` coordinate grid.

### Study 1: `V2-A` — Base Exploration
- **Construction:** Continuous `8px` D-ring (`x=18..90`, `y=24..96`), sharp `90°` outer spine corners, rectangular `30..38` strike bar, and rectangular bolt cylinder overlapping the right D-arc with `r=4` keyhole and `4px` slot.
- **Findings:**
  - *Overlap Ambiguity:* Because the D-ring was closed on the right, the bolt visually sat *on top* of the housing rather than sliding *through* it—requiring dark stroke-masking tricks that break in single-color laser etch.
  - *Micro Collapse:* At `16×16` (`7.5` SVG units per pixel), the `r=4` keyhole (`8px` diameter = `1.06` screen pixels) and `4px` slot (`0.53px`) plugged up into solid blue.

### Study 2: `V2-B` — Chamfered Optical Grid
- **Construction:** Introduced a machined **open bolt portal** (`y=43..77`) on the right arc (`R=38`, `r=30` centered at `(52, 60)`, intersecting `y=43` at `x=86.0` outer / `x=76.72` inner), added `45°` `4px` CNC chamfers to the D-housing spine (`(14,26)–(18,22)` and `(14,94)–(18,98)`) and bolt nose (`4px` bevels), widened the air gap between strike plate and bolt to `6px`, and enlarged the keyhole to `r=5`.
- **Findings:**
  - *Huge Leap in Physical Realism:* The open portal immediately communicated mechanical *bolt travel* and eliminated overlapping strokes.
  - *Remaining Scale Limit:* The dual `4px` vertical notches on the Cyan tip (`x=86..90` and `x=94..98`) remained crisp at `32px–1024px`, but at `16×16` (`0.53px` per notch) they partially blurred together under browser subpixel anti-aliasing.

### Study 3: `V2-C` — Dual-Scale Precision Pin *(Locked Hero)*
- **Construction & Optical Centering Math:**
  - **Exact Symmetry:** Outer bounding box spans `x=14` (D-spine outer edge) to `x=106` (protruding bolt nose) -> horizontal centroid `(14 + 106) / 2 = 60.0`. Vertical span runs `y=22` to `y=98` -> vertical centroid `(22 + 98) / 2 = 60.0`.
  - **Portal Arc Intersection:** Concentric arcs `R=38` and `r=30` centered at `(52, 60)` cleanly terminate at the `y=43` and `y=77` portal planes (`dx_outer = sqrt(38² - 17²) = 33.99 ≈ 34`, `x=86`; `dx_inner = sqrt(30² - 17²) = 24.72`, `x=76.72`), maintaining a uniform `4px` vertical air gap above and below the `y=47..73` bolt cylinder.
  - **Negative-Space Rhythm (`6px` Rule):**
    - `6px` air gap (`x=22..28`) separating the inner D-housing wall from the chamfered vertical strike bar (`x=28..36`).
    - `6px` air gap (`x=36..42`) separating the strike bar from the Cobalt bolt shaft (`x=42..80`).
    - True `fill-rule="evenodd"` compound paths for the `r=5.5` keyhole (`cx=57, cy=60`), `5px` horizontal keyway slot (`y=57.5..62.5`), and dual `4px × 14px` Cyan tip notches (`x=86..90`, `x=94..98`) — ensuring **zero fake `#080C12` mask rectangles** so every cutout is genuinely transparent on any background.
  - **Dedicated Micro-Scale Tuning (`deadbolt-logo-mark-micro.svg` & `favicon.svg`):**
    - At `16×16` pixels, `1` physical screen pixel equals `7.5` SVG units (`120 / 16`).
    - To prevent subpixel plugging, the micro variant widens the spine-to-strike air gap to **`8px`** (`x=21..29`, `> 1` full dark pixel channel at `16×16`), sets D-housing spine to `9px`, strike-to-bolt gap to `7px`, enlarges the keyhole to **`r=6.5`** with a **`6.5px`** keyway slot, and consolidates the two `4px` tip notches into a **single bold `7px × 18px` engagement notch** (`x=88..95`, `y=51..69`, rendered in `#38BDF8` for maximum luminance at `16px`).
    - `public/favicon.svg` houses this micro-optimized geometry inside a `#080C12` rounded-square lab tile (`rx="18"`, `#243044` hairline border).

---

## 4. Typography & Geometry Continuity

Per operator lock, the typography triad and machined corner system remain unchanged and are integrated into the `Forensic Cobalt` system:
- **Display & Headings:** `Barlow Condensed` (`600`, `700`, `800`) — tall condensed industrial grotesk for `DEADBOLT TECH.` wordmarks and page display titles.
- **UI & Body Copy:** `Figtree` (`400`, `500`, `600`, `700`) — clean geometric grotesque optimised for legibility on dark surfaces.
- **Telemetry, Pricing & Serials:** `JetBrains Mono` (`400`, `500`, `600`, `tabular-nums`) — for AUD prices (`A$1,190`), Verified Boot hashes, `DBT-AU-YYYYMMDD-XXXX` seal IDs, and technical sub-taglines.
- **Corner Radii:** Sharp machined tolerances (`0px`, `0.125rem`, `0.25rem`, `0.375rem`, `0.5rem`).
