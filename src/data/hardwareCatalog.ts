export type DeviceCategory = 'pixel' | 'laptop' | 'router';
export type ConditionGradeId = 'open-box' | 'a-grade' | 'b-grade';

export interface StorageTier {
  id: string;
  label: string;
  priceDeltaAud: number;
  specNote: string;
}

export interface ColorVariant {
  id: string;
  label: string;
  swatchHex: string;
}

export interface HardwareDeviceModel {
  id: string;
  name: string;
  shortName: string;
  category: DeviceCategory;
  osLabel: string;
  basePriceAud: number;
  warrantyMonths: number;
  imagePath: string;
  imageAlt: string;
  summary: string;
  supportsConditionGrades: boolean;
  storageTiers: readonly StorageTier[];
  colors: readonly ColorVariant[];
  baselineSpecs: readonly string[];
}

export interface ConditionGradeOption {
  id: ConditionGradeId;
  label: string;
  priceDeltaAud: number;
  batteryFloor: string;
  warrantyMonths: number;
  description: string;
}

export interface SecurityAddon {
  id: string;
  name: string;
  category: 'hardware-key' | 'rf-shield' | 'software' | 'protection';
  priceAud: number;
  description: string;
  includedByDefault?: boolean;
}

export const CONDITION_GRADES: readonly ConditionGradeOption[] = [
  {
    id: 'open-box',
    label: 'Open-Box',
    priceDeltaAud: 180,
    batteryFloor: '99–100% OEM Health',
    warrantyMonths: 24,
    description: 'Factory flawless chassis, zero micro-abrasions, 24-month ACL warranty.',
  },
  {
    id: 'a-grade',
    label: 'A-Grade',
    priceDeltaAud: 0,
    batteryFloor: '94%+ OEM Health',
    warrantyMonths: 24,
    description: '40-point QA certified, unmarked display, 24-month ACL warranty.',
  },
  {
    id: 'b-grade',
    label: 'B-Grade',
    priceDeltaAud: -140,
    batteryFloor: '89%+ OEM Health',
    warrantyMonths: 12,
    description: 'Light frame marks, full hardware security attestation, 12-month ACL warranty.',
  },
] as const;

export const HARDWARE_MODELS: readonly HardwareDeviceModel[] = [
  {
    id: 'pixel-9-pro',
    name: 'Google Pixel 9 Pro (GrapheneOS)',
    shortName: 'Pixel 9 Pro',
    category: 'pixel',
    osLabel: 'GrapheneOS · Titan M2 Relocked',
    basePriceAud: 1069,
    warrantyMonths: 24,
    imagePath: '/src/assets/images/pixel_hardware_studio_1796884548614.jpg',
    imageAlt: 'Matte obsidian Google Pixel 9 Pro running GrapheneOS on dark slate',
    summary: 'Flagship Titan M2 hardware-backed Verified Boot endpoint with 6.3-inch LTPO OLED and 7-year security updates.',
    supportsConditionGrades: true,
    storageTiers: [
      { id: '128gb', label: '128 GB', priceDeltaAud: 0, specNote: 'UFS 3.1 encrypted userdata' },
      { id: '256gb', label: '256 GB', priceDeltaAud: 150, specNote: 'Multi-profile work + personal vault' },
      { id: '512gb', label: '512 GB', priceDeltaAud: 320, specNote: 'Offline media & local LLM/archive tier' },
    ],
    colors: [
      { id: 'obsidian', label: 'Obsidian Matte', swatchHex: '#181C22' },
      { id: 'hazel', label: 'Hazel Slate', swatchHex: '#4E5855' },
      { id: 'porcelain', label: 'Porcelain Ceramic', swatchHex: '#CBD2DC' },
    ],
    baselineSpecs: [
      'GrapheneOS flashed & bootloader relocked',
      'Signed SHA-256 Verified Boot manifest',
      'Zero Google telemetry by default',
      '40-point forensic QA grading report',
    ],
  },
  {
    id: 'pixel-9',
    name: 'Google Pixel 9 (GrapheneOS)',
    shortName: 'Pixel 9',
    category: 'pixel',
    osLabel: 'GrapheneOS · Titan M2 Relocked',
    basePriceAud: 899,
    warrantyMonths: 24,
    imagePath: '/src/assets/images/pixel_hardware_studio_1796884548614.jpg',
    imageAlt: 'Google Pixel 9 running GrapheneOS in dark forensic lab',
    summary: 'Balanced sovereign daily driver with Tensor G4 memory tagging (MTE) and hardware keystore isolation.',
    supportsConditionGrades: true,
    storageTiers: [
      { id: '128gb', label: '128 GB', priceDeltaAud: 0, specNote: 'Standard encrypted storage' },
      { id: '256gb', label: '256 GB', priceDeltaAud: 140, specNote: 'Expanded secondary profile storage' },
    ],
    colors: [
      { id: 'obsidian', label: 'Obsidian Matte', swatchHex: '#181C22' },
      { id: 'wintergreen', label: 'Wintergreen Mist', swatchHex: '#5B766E' },
      { id: 'porcelain', label: 'Porcelain Ceramic', swatchHex: '#CBD2DC' },
    ],
    baselineSpecs: [
      'Hardware MTE exploit mitigation active',
      'Auditor app attestation verified',
      'Unbranded AusPost Express kit included',
      'Full Australian Consumer Law warranty',
    ],
  },
  {
    id: 'pixel-8a',
    name: 'Google Pixel 8a (GrapheneOS)',
    shortName: 'Pixel 8a',
    category: 'pixel',
    osLabel: 'GrapheneOS · Titan M2 Relocked',
    basePriceAud: 699,
    warrantyMonths: 24,
    imagePath: '/src/assets/images/pixel_hardware_studio_1796884548614.jpg',
    imageAlt: 'Compact Google Pixel 8a hardened with GrapheneOS',
    summary: 'Compact high-value GrapheneOS handset ideal for field teams, secondary work profiles, and hardened travel.',
    supportsConditionGrades: true,
    storageTiers: [
      { id: '128gb', label: '128 GB', priceDeltaAud: 0, specNote: 'Standard encrypted storage' },
      { id: '256gb', label: '256 GB', priceDeltaAud: 110, specNote: 'Extended encrypted archive' },
    ],
    colors: [
      { id: 'obsidian', label: 'Obsidian Matte', swatchHex: '#181C22' },
      { id: 'bay', label: 'Cobalt Slate', swatchHex: '#335A8A' },
      { id: 'aloe', label: 'Muted Sage', swatchHex: '#5A7566' },
    ],
    baselineSpecs: [
      'Titan M2 Verified Boot relocked',
      'USB-C port restricted while locked',
      '40-point QA bench inspection',
      'Serialized void-evident seal dispatch',
    ],
  },
  {
    id: 'thinkpad-x1',
    name: 'ThinkPad X1 Carbon Gen 11 (Hardened Linux)',
    shortName: 'ThinkPad X1 Carbon',
    category: 'laptop',
    osLabel: 'Fedora / Debian · LUKS2 + TPM 2.0',
    basePriceAud: 1690,
    warrantyMonths: 24,
    imagePath: '/src/assets/images/thinkpad_router_studio_1796884547742.jpg',
    imageAlt: 'Carbon-fiber ThinkPad X1 Carbon hardened with LUKS2 and TPM 2.0',
    summary: 'Refurbished enterprise ThinkPad configured with LUKS2 Argon2id disk encryption, TPM 2.0 sealing, and UEFI supervisor lock.',
    supportsConditionGrades: true,
    storageTiers: [
      { id: '512gb-nvme', label: '512 GB NVMe', priceDeltaAud: 0, specNote: 'PCIe Gen4 Opal-free NVMe' },
      { id: '1tb-nvme', label: '1 TB NVMe', priceDeltaAud: 160, specNote: 'High-endurance TLC NVMe' },
      { id: '2tb-nvme', label: '2 TB NVMe', priceDeltaAud: 340, specNote: 'Isolated VM + Qubes-ready capacity' },
    ],
    colors: [
      { id: 'carbon-weave', label: 'Carbon Weave Black', swatchHex: '#151920' },
      { id: 'deep-graphite', label: 'Deep Matte Graphite', swatchHex: '#252D3A' },
    ],
    baselineSpecs: [
      'LUKS2 full-disk encryption + recovery printout',
      'UEFI supervisor password & DMA protection',
      'Intel ME neutralized where supported',
      'Signed hardware digest & A5 manifest',
    ],
  },
  {
    id: 'beryl-ax-router',
    name: 'GL.iNet Beryl AX (OpenWrt WireGuard)',
    shortName: 'Beryl AX Router',
    category: 'router',
    osLabel: 'OpenWrt 24.10 · WireGuard + VLANs',
    basePriceAud: 349,
    warrantyMonths: 24,
    imagePath: '/src/assets/images/thinkpad_router_studio_1796884547742.jpg',
    imageAlt: 'Anodized matte black GL.iNet Beryl AX travel router with dual antennas',
    summary: 'Pre-hardened pocket Wi-Fi 6 travel & home-office gateway with kernel WireGuard kill-switch, DoT DNS, and Work/IoT VLANs.',
    supportsConditionGrades: false,
    storageTiers: [
      { id: 'standard-flash', label: '256 MB NAND', priceDeltaAud: 0, specNote: 'Signed OpenWrt release image' },
      { id: 'vault-sd', label: '+128 GB Config Vault', priceDeltaAud: 49, specNote: 'Encrypted offline WireGuard profiles' },
    ],
    colors: [
      { id: 'anodized-black', label: 'Anodized Noir', swatchHex: '#14181F' },
      { id: 'slate-steel', label: 'Machined Slate', swatchHex: '#334155' },
    ],
    baselineSpecs: [
      'Hardware toggle bound to WireGuard kill-switch',
      'Work / IoT / Guest isolated VLAN templates',
      'Encrypted DNS-over-TLS pre-configured',
      'Zero cloud management telemetry',
    ],
  },
] as const;

export const SECURITY_ADDONS: readonly SecurityAddon[] = [
  {
    id: 'yubikey-5c-nfc',
    name: 'YubiKey 5C NFC (FIDO2 + LUKS2)',
    category: 'hardware-key',
    priceAud: 95,
    description: 'Hardware-bound 2FA & challenge-response disk unlock key, pre-tested on bench.',
  },
  {
    id: 'yubikey-5-nano',
    name: 'YubiKey 5 Nano Backup Key',
    category: 'hardware-key',
    priceAud: 99,
    description: 'Redundant cold-storage recovery key paired to prevent lockout.',
  },
  {
    id: 'faraday-pouch',
    name: 'Mission Darkness Faraday Pouch',
    category: 'rf-shield',
    priceAud: 59,
    description: 'RF-attenuated (>90 dB) cellular, Wi-Fi, Bluetooth & GPS shielding sleeve.',
  },
  {
    id: 'privacy-glass-shutter',
    name: '28° Privacy Glass + Camera Shutter',
    category: 'protection',
    priceAud: 39,
    description: 'Tempered anti-spy display filter installed in ESD clean bench.',
  },
  {
    id: 'sandboxed-au-banking',
    name: 'Sandboxed AU Banking & myGov Profile',
    category: 'software',
    priceAud: 0,
    description: 'Pre-isolated secondary GrapheneOS profile verified for CommBank, NAB & myGov.',
    includedByDefault: true,
  },
  {
    id: 'void-seal-express',
    name: 'AusPost Express + Void-Evident Seal Kit',
    category: 'protection',
    priceAud: 0,
    description: 'Unbranded Express satchel with 85×22mm serialized tamper strip & A5 manifest.',
    includedByDefault: true,
  },
] as const;

export interface SovereignKitPreset {
  id: string;
  code: string;
  name: string;
  audience: string;
  savingsAud: number;
  modelId: string;
  gradeId: ConditionGradeId;
  storageId: string;
  colorId: string;
  addonIds: readonly string[];
  b2bRecommended?: boolean;
  summary: string;
}

export const SOVEREIGN_KITS: readonly SovereignKitPreset[] = [
  {
    id: 'sovereign-daily-kit',
    code: 'KIT-01',
    name: 'Sovereign Daily Kit',
    audience: 'Individual Flagship',
    savingsAud: 65,
    modelId: 'pixel-9-pro',
    gradeId: 'a-grade',
    storageId: '256gb',
    colorId: 'obsidian',
    addonIds: [
      'yubikey-5c-nfc',
      'faraday-pouch',
      'privacy-glass-shutter',
      'sandboxed-au-banking',
      'void-seal-express',
    ],
    summary: 'Pixel 9 Pro 256 GB + YubiKey 5C NFC + >90 dB Faraday Pouch + 28° Privacy Glass.',
  },
  {
    id: 'executive-travel-kit',
    code: 'KIT-02',
    name: 'Executive Clean Travel Kit',
    audience: 'B2B / Press / Legal',
    savingsAud: 85,
    modelId: 'pixel-8a',
    gradeId: 'a-grade',
    storageId: '256gb',
    colorId: 'obsidian',
    addonIds: [
      'yubikey-5c-nfc',
      'yubikey-5-nano',
      'faraday-pouch',
      'privacy-glass-shutter',
      'sandboxed-au-banking',
      'void-seal-express',
    ],
    b2bRecommended: true,
    summary: 'Hardened border-crossing Pixel 8a + Dual YubiKey failover + Faraday sleeve (GST invoice ready).',
  },
  {
    id: 'zero-trust-desk',
    code: 'KIT-03',
    name: 'Zero-Trust Desk Bundle',
    audience: 'Enterprise Workstation',
    savingsAud: 95,
    modelId: 'thinkpad-x1',
    gradeId: 'a-grade',
    storageId: '1tb-nvme',
    colorId: 'carbon-weave',
    addonIds: [
      'yubikey-5c-nfc',
      'yubikey-5-nano',
      'faraday-pouch',
      'void-seal-express',
    ],
    b2bRecommended: true,
    summary: 'ThinkPad X1 Carbon 1 TB LUKS2 + Dual YubiKeys bound to disk unlock + Faraday transit sleeve.',
  },
] as const;

export interface HardwareConfiguration {
  modelId: string;
  gradeId: ConditionGradeId;
  storageId: string;
  colorId: string;
  addonIds: readonly string[];
  paymentMethod: 'payid' | 'card';
  bundleCreditAud?: number;
  tradeInCreditAud?: number;
}

export interface PriceBreakdown {
  baseAud: number;
  gradeDeltaAud: number;
  storageDeltaAud: number;
  addonsAud: number;
  bundleCreditAud: number;
  tradeInCreditAud: number;
  cardSurchargeAud: number;
  totalAud: number;
  gstIncludedAud: number;
  warrantyMonths: number;
}

export function getDeviceById(modelId: string): HardwareDeviceModel {
  return HARDWARE_MODELS.find((m) => m.id === modelId) ?? HARDWARE_MODELS[0];
}

export function getGradeById(gradeId: ConditionGradeId): ConditionGradeOption {
  return CONDITION_GRADES.find((g) => g.id === gradeId) ?? CONDITION_GRADES[1];
}

export function calculateHardwarePrice(config: HardwareConfiguration): PriceBreakdown {
  const model = getDeviceById(config.modelId);
  const grade = getGradeById(config.gradeId);
  const storage =
    model.storageTiers.find((s) => s.id === config.storageId) ?? model.storageTiers[0];

  const baseAud = model.basePriceAud;
  const gradeDeltaAud = model.supportsConditionGrades ? grade.priceDeltaAud : 0;
  const storageDeltaAud = storage.priceDeltaAud;

  const uniqueAddonIds = new Set(config.addonIds);
  let addonsAud = 0;
  for (const addon of SECURITY_ADDONS) {
    if (uniqueAddonIds.has(addon.id)) {
      addonsAud += addon.priceAud;
    }
  }

  const bundleCreditAud = Math.max(0, Math.round(config.bundleCreditAud ?? 0));
  const tradeInCreditAud = Math.max(0, Math.round(config.tradeInCreditAud ?? 0));

  const subtotalAud = Math.max(
    0,
    baseAud + gradeDeltaAud + storageDeltaAud + addonsAud - bundleCreditAud - tradeInCreditAud,
  );
  // PayID Australia is strictly $0 surcharge; Stripe card link adds 1.75% transparent pass-through
  const cardSurchargeAud =
    config.paymentMethod === 'card' ? Math.round(subtotalAud * 0.0175) : 0;

  const totalAud = subtotalAud + cardSurchargeAud;
  // Australian 10% GST is 1/11th of GST-inclusive price
  const gstIncludedAud = Math.round((totalAud / 11) * 100) / 100;
  const warrantyMonths = model.supportsConditionGrades
    ? grade.warrantyMonths
    : model.warrantyMonths;

  return {
    baseAud,
    gradeDeltaAud,
    storageDeltaAud,
    addonsAud,
    bundleCreditAud,
    tradeInCreditAud,
    cardSurchargeAud,
    totalAud,
    gstIncludedAud,
    warrantyMonths,
  };
}

export function formatAud(amount: number, showDecimals = false): string {
  const formatted = new Intl.NumberFormat('en-AU', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
  return `$${formatted} AUD`;
}

export function generateSerializedSealCode(dateStr = '20261210', sequenceSeed?: number): string {
  const numeric =
    sequenceSeed !== undefined
      ? Math.abs(Math.floor(sequenceSeed)) % 10000
      : Math.floor(1000 + Math.random() * 8999);
  return `DBT-AU-${dateStr}-${String(numeric).padStart(4, '0')}`;
}
