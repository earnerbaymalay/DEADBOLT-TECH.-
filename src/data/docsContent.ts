export interface DocSpecRow {
  label: string;
  deadboltSpec: string;
  typicalRetail: string;
}

export interface DocSubsection {
  heading: string;
  body: string;
  bullets?: readonly string[];
}

export interface DocChapter {
  id: string;
  number: string;
  category: 'architecture' | 'ethos' | 'operations';
  title: string;
  shortTitle: string;
  readTimeMin: number;
  summary: string;
  keyMetrics: readonly { label: string; value: string; verified?: boolean }[];
  subsections: readonly DocSubsection[];
  comparisonRows?: readonly DocSpecRow[];
  relatedAction?: {
    label: string;
    targetView: 'configurator' | 'teardowns' | 'tracker';
  };
}

export const DOC_CHAPTERS: readonly DocChapter[] = [
  {
    id: 'grapheneos',
    number: '01',
    category: 'architecture',
    title: 'GrapheneOS & Titan M2 Verified Boot Architecture',
    shortTitle: 'GrapheneOS & Titan M2',
    readTimeMin: 6,
    summary:
      'Why Deadbolt Tech standardizes exclusively on Google Pixel hardware running unmodified, upstream-signed GrapheneOS with relocked bootloaders and cryptographic attestation.',
    keyMetrics: [
      { label: 'Verified Boot State', value: 'PASS · Relocked AVB', verified: true },
      { label: 'Memory Defense', value: 'ARMv9 MTE + hardened_malloc' },
      { label: 'Google Play Isolation', value: 'Unprivileged User-App Sandbox' },
      { label: 'USB-C Defense', value: 'Charging-Only While Locked' },
    ],
    subsections: [
      {
        heading: 'Hardware-Backed Root of Trust (Titan M2)',
        body: 'GrapheneOS is not a stripped-down "de-Googled ROM" with an unlocked bootloader. Google Pixels are the only mainstream Android handsets that permit alternate operating systems to load their own cryptographic root signing key into the hardware Titan M2 security chip and completely relock the bootloader. On every power-on, the immutable boot ROM verifies the OS signature before a single line of kernel code executes.',
        bullets: [
          'Every Deadbolt Pixel ships with its exact AVB SHA-256 public key fingerprint printed on your A5 dispatch manifest.',
          'Customers independently verify integrity on arrival using the open-source Auditor app or boot hash prompt — zero blind trust in our lab.',
          'Hardware-enforced rollback protection prevents downgrade attacks to older vulnerable firmware.',
        ],
      },
      {
        heading: 'Exploit Mitigations & Memory Tagging (MTE)',
        body: 'Modern spyware and forensic extraction toolkits rely heavily on memory-corruption bugs in media parsers, baseband interfaces, and browser engines. On Pixel 8 and Pixel 9 series silicon (Tensor G3/G4), GrapheneOS activates hardware ARMv9 Memory Tagging Extension (MTE) alongside its custom hardened_malloc allocator, strict SELinux policies, and per-app network/sensor toggles.',
        bullets: [
          'USB-C Peripherals mode defaults to "Charging-only when locked", cutting off physical data-bus extraction hardware.',
          'Auto-reboot timer returns idle phones to BFU (Before First Unlock) full-disk encryption state automatically.',
          'Duress PIN support allows instantaneous cryptographic key erasure under coercion.',
        ],
      },
      {
        heading: 'Sandboxed Google Play for Australian Banking & myGov',
        body: 'Many Australians assume sovereign privacy means giving up CommBank, NAB, ANZ, Westpac, myGov, Medicare, or Opal/Myki transit apps. GrapheneOS resolves this cleanly via its Sandboxed Google Play compatibility layer: Play Services run strictly as standard unprivileged apps inside a dedicated secondary user profile — with zero root access, zero persistent device-identifier access, and instant one-tap profile freezing when not in use.',
      },
    ],
    comparisonRows: [
      {
        label: 'Bootloader State',
        deadboltSpec: 'Relocked with upstream GrapheneOS AVB key',
        typicalRetail: 'Stock OEM telemetry or unlocked custom ROM',
      },
      {
        label: 'System Telemetry',
        deadboltSpec: 'Zero background Google / carrier analytics',
        typicalRetail: 'Continuous diagnostic & advertising IDs',
      },
      {
        label: 'AU Banking & myGov',
        deadboltSpec: 'Isolated secondary profile (frozen when idle)',
        typicalRetail: 'Shared primary profile with broad permissions',
      },
      {
        label: 'Physical USB Attack Surface',
        deadboltSpec: 'Disabled at hardware level when screen locked',
        typicalRetail: 'Active MTP/ADB or accessory negotiation',
      },
    ],
    relatedAction: {
      label: 'Configure a GrapheneOS Pixel',
      targetView: 'configurator',
    },
  },
  {
    id: 'ethos',
    number: '02',
    category: 'ethos',
    title: 'Company Ethos: Verifiable Endpoints, Zero Blind Trust',
    shortTitle: 'Company Ethos',
    readTimeMin: 5,
    summary:
      'Deadbolt Tech exists to eliminate the "black box" trust model of commercial privacy phones and walk-in repair counters across Australia.',
    keyMetrics: [
      { label: 'Firmware Policy', value: '100% Upstream Auditable FOSS' },
      { label: 'Telemetry Footprint', value: 'Zero Analytics · Zero Trackers' },
      { label: 'Retail Lease Overhead', value: '$0/mo · Digital-First Lab' },
      { label: 'Legal Framework', value: 'OAIC Privacy Act 1988 & ACL' },
    ],
    subsections: [
      {
        heading: 'No Proprietary "Secret Sauce" Privacy Phones',
        body: 'The privacy hardware market is flooded with rebranded handsets running opaque, closed-source forks that ask customers to pay $2,500+ and "trust the vendor". Deadbolt Tech rejects that model completely. We never ship custom-compiled proprietary binaries, never hold master decryption keys, and never lock customers into recurring subscriptions.',
        bullets: [
          'Every OS we provision — GrapheneOS, Debian/Fedora Linux with LUKS2, and OpenWrt 24.10 — is upstream, reproducible, and publicly auditable.',
          'Our value is physical engineering discipline: genuine OEM procurement, 40-point forensic QA, clean hardware hardening, and verified Australian Consumer Law support.',
        ],
      },
      {
        heading: 'Anti-Surveillance Operations by Architecture',
        body: 'Running a privacy lab on surveillance-capitalist infrastructure is contradictory. Our web presence runs on a minimal $0/mo Cloudflare edge architecture without third-party ad pixels, session-replay scripts, or cross-site tracking cookies. Customers can settle invoices via $0-surcharge Australian PayID or standard Stripe Payment Links.',
      },
      {
        heading: 'Repairability as a Privacy Right',
        body: 'Extending the lifespan of flagship Pixels and enterprise ThinkPads keeps verified security silicon out of landfill while slashing cost compared to disposable consumer upgrades. Every refurbished unit receives transparent circular grading (Open-Box, A-Grade, B-Grade) with exact battery health floors and genuine OEM replacement parts.',
      },
    ],
    relatedAction: {
      label: 'Watch Condensed Bench Teardowns',
      targetView: 'teardowns',
    },
  },
  {
    id: 'zero-access',
    number: '03',
    category: 'operations',
    title: 'Zero-Access OEM Repair Protocol',
    shortTitle: 'Zero-Access Repair',
    readTimeMin: 5,
    summary:
      'How Deadbolt Tech performs genuine OEM display, battery, and USB-C hardware repairs without ever asking for your PIN, passphrase, or cloud credentials.',
    keyMetrics: [
      { label: 'Passcode Custody', value: 'PASS · NEVER REQUESTED', verified: true },
      { label: 'Android Protocol', value: 'Repair Mode / Isolated Profile' },
      { label: 'Apple Protocol', value: 'iOS Repair State' },
      { label: 'Ingress Restoration', value: 'Factory Die-Cut IP68 Gaskets' },
    ],
    subsections: [
      {
        heading: 'Why Traditional Repair Shops Ask for Your PIN (And Why We Never Do)',
        body: 'Most shopping-centre phone kiosks demand your primary passcode so technicians can unlock the phone and swipe through menus to test touch and cameras — exposing banking sessions, private messages, authenticator seeds, and photos to unvetted benches. Under Deadbolt Tech’s Zero-Access Protocol, your primary encrypted userdata partition remains mathematically inaccessible from intake to return.',
        bullets: [
          'Android / Pixel devices enter native Android Repair Mode (or an empty GrapheneOS secondary test user) before shipping.',
          'Apple devices activate iOS Repair State, retaining Find My and Activation Lock without exposing user data.',
          'Laptop hardening & repair benches operate on locked LUKS2 volumes or live-booted read-only diagnostic ISO images.',
        ],
      },
      {
        heading: 'ESD Clean-Bench Standards & Genuine OEM Seals',
        body: 'Every screen or battery replacement uses calibrated 80 °C thermal separation, non-marring titanium tooling, and zero-solvent OEM pull-tabs. Before reassembly, old perimeter adhesive is stripped completely and replaced with a factory die-cut waterproof gasket pressed under calibrated torque.',
      },
    ],
    relatedAction: {
      label: 'Inspect Pixel 9 Pro Bench Teardown',
      targetView: 'teardowns',
    },
  },
  {
    id: 'circular-qa',
    number: '04',
    category: 'operations',
    title: 'Model B Circular Supply Chain & 40-Point QA Grading',
    shortTitle: '40-Point QA & ACL',
    readTimeMin: 4,
    summary:
      'Benchmarked on Australian circular-refurbishing trust leaders, combining 100% digital-first mail-in efficiency with rigorous 40-point hardware diagnostics and full ACL protection.',
    keyMetrics: [
      { label: 'QA Verification', value: 'PASS · 40 / 40 Checkpoints', verified: true },
      { label: 'ACL Warranty', value: '12–24 Months Australia-Wide' },
      { label: 'A-Grade Battery Floor', value: '94%+ Verified OEM Health' },
      { label: 'Dispatch Network', value: 'AusPost Express Insured' },
    ],
    subsections: [
      {
        heading: 'Four Domains of the 40-Point Forensic Scorecard',
        body: 'Every device leaving our bench generates a permanent serialized inspection log visible in our public Tracking Portal (deadbolttech.com.au/verify). Checks span four equal 10-point domains:',
        bullets: [
          '01–10 Cryptographic & Boot: Titan M2 / TPM 2.0 attestation, relocked AVB hash, USB-C lockout, and rollback counters.',
          '11–20 Display, Optics & Acoustics: OLED uniformity, 120Hz touch matrix, camera OIS focus, and mic/speaker SNR.',
          '21–30 Power, Cell & Thermal: Battery impedance, USB-PD 3.0 handshake, wireless coil efficiency, and thermal soak.',
          '31–40 RF, Faraday & Custody: 5G/Wi-Fi 6E attenuation, Faraday pouch >90 dB drop check, barometric seal, and tamper strip binding.',
        ],
      },
      {
        heading: 'Australian Consumer Law (ACL) Compliance',
        body: 'Unlike grey-market overseas privacy drop-shippers, Deadbolt Tech operates under full Australian Consumer Law guarantees. Open-Box and A-Grade builds carry a 24-month hardware warranty; B-Grade builds carry a 12-month warranty — all serviced via prepaid two-way AusPost Express kits.',
      },
    ],
    relatedAction: {
      label: 'Inspect Live 40-Point Seal Portal',
      targetView: 'tracker',
    },
  },
  {
    id: 'custody-seals',
    number: '05',
    category: 'architecture',
    title: 'Physical Chain-of-Custody & Tamper-Evident Seals',
    shortTitle: 'Tamper Seals & Custody',
    readTimeMin: 4,
    summary:
      'Defending against transit interdiction between bench and doorstep using 85×22mm void-evident PET security strips, unbranded AusPost satchels, and serialized QR verification.',
    keyMetrics: [
      { label: 'Seal Format', value: 'DBT-AU-YYYYMMDD-XXXX' },
      { label: 'Tamper Medium', value: '85×22mm High-Residue PET' },
      { label: 'Outer Packaging', value: 'Plain Unbranded Express Satchel' },
      { label: 'Audit Record', value: 'Printed A5 Manifest + QR' },
    ],
    subsections: [
      {
        heading: 'How to Verify Your Parcel Before Breaking the Seal',
        body: 'Physical supply-chain tampering is detectable when serialization and physical evidence are tied together. Every Deadbolt Tech dispatch is sealed across the inner box seam with a dual-layer void-evident strip displaying a unique DBT-AU-YYYYMMDD-XXXX serial and scannable QR code.',
        bullets: [
          'Inspect the 85×22mm seal strip under bright light: any peeling attempt permanently transfers a high-contrast "VOID OPEN" honeycomb pattern.',
          'Enter the serial code into our Tracking Portal to confirm the technician ID, dispatch timestamp, and 40-point QA hash match your printed A5 manifest.',
          'Outer AusPost Express packaging carries zero security branding, logos, or device descriptions to avoid drawing transit attention.',
        ],
      },
    ],
    relatedAction: {
      label: 'Verify a Serialized Seal Now',
      targetView: 'tracker',
    },
  },
] as const;

export function filterDocChapters(
  query: string,
  category: 'all' | DocChapter['category'] = 'all',
): readonly DocChapter[] {
  const normalized = query.trim().toLowerCase();
  return DOC_CHAPTERS.filter((chapter) => {
    if (category !== 'all' && chapter.category !== category) {
      return false;
    }
    if (!normalized) return true;
    const haystack = [
      chapter.title,
      chapter.shortTitle,
      chapter.summary,
      ...chapter.subsections.map((s) => `${s.heading} ${s.body} ${(s.bullets ?? []).join(' ')}`),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function getDocChapterById(id: string | null | undefined): DocChapter {
  if (!id) return DOC_CHAPTERS[0];
  const lower = id.trim().toLowerCase();
  return DOC_CHAPTERS.find((c) => c.id === lower) ?? DOC_CHAPTERS[0];
}
