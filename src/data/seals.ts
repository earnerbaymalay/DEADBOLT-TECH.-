import {
  calculateHardwarePrice,
  getDeviceById,
  getGradeById,
  HardwareConfiguration,
  SECURITY_ADDONS,
} from './hardwareCatalog';

export type CustodyStageStatus = 'completed' | 'active' | 'pending';

export interface CustodyStageEvent {
  stage: string;
  label: string;
  timestamp: string;
  location: string;
  detail: string;
  status: CustodyStageStatus;
}

export type QaCategory = 'cryptographic' | 'display-touch' | 'power-thermal' | 'rf-chassis';

export interface QaCheckItem {
  id: number;
  category: QaCategory;
  name: string;
  measurement: string;
  status: 'PASS' | 'PENDING';
}

export interface RepairLogEntry {
  timestamp: string;
  technicianId: string;
  action: string;
  verificationHash: string;
  passcodeStatus: 'ZERO ACCESS — NOT COLLECTED';
}

export interface SealRecord {
  sealCode: string;
  orderRef: string;
  serviceType: 'Sovereign Hardware Build' | 'Zero-Access OEM Repair' | 'BYO Laptop Hardening';
  deviceLabel: string;
  configSummary: string;
  currentStageIndex: number; // 0..4
  headlineStatus: string;
  ausPostTracking: string;
  passcodeCustody: 'NONE — ZERO ACCESS VERIFIED';
  verifiedBootStatus: 'PASS' | 'IN PROGRESS';
  sha256Fingerprint: string;
  warrantyLabel: string;
  qaGrade: string;
  qaScoreTotal: number; // 40
  qaScorePassed: number;
  totalAud: number;
  stages: readonly CustodyStageEvent[];
  qaChecks: readonly QaCheckItem[];
  repairLogs: readonly RepairLogEntry[];
}

export const SEAL_CODE_REGEX = /^DBT-AU-\d{8}-\d{4}$/;

export function normalizeSealCode(raw: string): string {
  return raw.trim().toUpperCase();
}

export function isValidSealFormat(raw: string): boolean {
  return SEAL_CODE_REGEX.test(normalizeSealCode(raw));
}

function buildStandardQaChecks(passedCount: number): QaCheckItem[] {
  const templates: { category: QaCategory; name: string; measurement: string }[] = [
    { category: 'cryptographic', name: 'Titan M2 / TPM 2.0 Hardware Attestation', measurement: 'Keystore verified' },
    { category: 'cryptographic', name: 'Bootloader Relocked State', measurement: 'LOCKED (Yellow/Green)' },
    { category: 'cryptographic', name: 'Release Image SHA-256 Digest Match', measurement: 'Exact upstream match' },
    { category: 'cryptographic', name: 'Auditor App Initial Pairing Ready', measurement: 'Baseline hash logged' },
    { category: 'cryptographic', name: 'Zero Telemetry & Baseband Isolation Audit', measurement: '0 outbound pings' },
    { category: 'cryptographic', name: 'USB-C Restricted While Locked Policy', measurement: 'Enforced' },
    { category: 'cryptographic', name: 'UEFI / Firmware Rollback Protection', measurement: 'Active' },
    { category: 'cryptographic', name: 'Hardware RNG Entropy Check', measurement: 'FIPS compliant' },
    { category: 'cryptographic', name: 'Sandboxed Profile Isolation Check', measurement: 'Verified' },
    { category: 'cryptographic', name: 'Encrypted Storage Header Verification', measurement: 'AES-256-XTS / Argon2id' },

    { category: 'display-touch', name: 'OLED Uniformity & Dead-Pixel Scan', measurement: '0 defects' },
    { category: 'display-touch', name: 'LTPO 120Hz Refresh & Touch Linearity', measurement: '240Hz digitizer OK' },
    { category: 'display-touch', name: 'True-Tone / Color Delta-E Calibration', measurement: 'Delta-E < 1.2' },
    { category: 'display-touch', name: 'Ambient Light & Proximity Sensor', measurement: 'Calibrated' },
    { category: 'display-touch', name: 'Oleophobic Coating Integrity', measurement: 'Factory spec' },
    { category: 'display-touch', name: 'Under-Display Optical Fingerprint / Biometric', measurement: 'Zero-data test OK' },
    { category: 'display-touch', name: 'Earpiece & Stereo Acoustic Sweep', measurement: '0.2% THD @ 1kHz' },
    { category: 'display-touch', name: 'Dual MEMS Microphone SNR Check', measurement: '68 dB SNR' },
    { category: 'display-touch', name: 'Haptic Linear Actuator Resonance', measurement: 'Nominal' },
    { category: 'display-touch', name: 'Rear / Front Camera Optical Focus & OIS', measurement: 'Sharp across FOV' },

    { category: 'power-thermal', name: 'OEM Battery Cycle Count & Capacity', measurement: '97% rated mAh' },
    { category: 'power-thermal', name: 'USB-PD 3.0 Fast Charge Handshake', measurement: '27W negotiated' },
    { category: 'power-thermal', name: 'Qi Wireless Charging Coil Alignment', measurement: '12W stable' },
    { category: 'power-thermal', name: 'Thermal Throttling Soak Test (15 min)', measurement: 'Max 39.4 °C' },
    { category: 'power-thermal', name: 'Idle Parasitic Drain Measurement', measurement: '0.38% / hr' },
    { category: 'power-thermal', name: 'USB-C Port Mechanical Retention Force', measurement: 'Within USB-IF spec' },
    { category: 'power-thermal', name: 'Internal PMIC Rail Voltage Tolerance', measurement: '±0.8% nominal' },
    { category: 'power-thermal', name: 'Graphite Thermal Pad Seating', measurement: 'OEM torqued' },
    { category: 'power-thermal', name: 'Battery Adhesive Pull-Tab Alignment', measurement: 'OEM die-cut' },
    { category: 'power-thermal', name: 'Safe Transport Charge Level (50%)', measurement: '52% SOC' },

    { category: 'rf-chassis', name: 'Australian 4G/5G Band 28 (700 MHz) Lock', measurement: 'Telstra/Optus/Vodafone OK' },
    { category: 'rf-chassis', name: 'Wi-Fi 6E / 7 Dual-Band Throughput', measurement: 'Nominal RSSI' },
    { category: 'rf-chassis', name: 'NFC Antenna & YubiKey 5C Tap Test', measurement: 'Read @ 18 mm' },
    { category: 'rf-chassis', name: 'GNSS / Dual-Frequency L1+L5 Cold Fix', measurement: '4.1s lock' },
    { category: 'rf-chassis', name: 'IP68 Perimeter Gasket Compression Seal', measurement: 'Barometer pressure hold' },
    { category: 'rf-chassis', name: 'Chassis Frame Tolerance & Cosmetic Grade', measurement: 'A+ Verified' },
    { category: 'rf-chassis', name: 'Tactile Power & Volume Switch Actuation', measurement: 'Crisp detent' },
    { category: 'rf-chassis', name: 'Faraday Pouch RF Attenuation Bench Test', measurement: '>92 dB attenuation' },
    { category: 'rf-chassis', name: 'A5 Chain-of-Custody Manifest Print Match', measurement: 'Signed DBT-LAB-02' },
    { category: 'rf-chassis', name: '85×22mm Void-Evident Seal Applied & Logged', measurement: 'Tamper strip intact' },
  ];

  return templates.map((item, idx) => ({
    id: idx + 1,
    category: item.category,
    name: item.name,
    measurement: item.measurement,
    status: idx < passedCount ? 'PASS' : 'PENDING',
  }));
}

export const SEED_SEAL_RECORDS: readonly SealRecord[] = [
  {
    sealCode: 'DBT-AU-20261210-0941',
    orderRef: 'ORD-88412',
    serviceType: 'Sovereign Hardware Build',
    deviceLabel: 'Google Pixel 9 Pro · 256 GB · Obsidian Matte',
    configSummary: 'Open-Box · GrapheneOS + YubiKey 5C NFC + Faraday Pouch + Sandboxed AU Banking',
    currentStageIndex: 4,
    headlineStatus: 'Verified Return Dispatched via AusPost Express',
    ausPostTracking: 'AP-EXP-33X9-8841-AU',
    passcodeCustody: 'NONE — ZERO ACCESS VERIFIED',
    verifiedBootStatus: 'PASS',
    sha256Fingerprint: '0F:9A:9C:C8:AC:7A:16:C3:BD:86:52:AC:85:9B:6E:11:B3:72:7D:D6:9F:42:0E:B1',
    warrantyLabel: '24-Month ACL Warranty',
    qaGrade: 'A+ (40/40 PASS)',
    qaScoreTotal: 40,
    qaScorePassed: 40,
    totalAud: 1553,
    stages: [
      {
        stage: '01',
        label: 'Online Intake',
        timestamp: '2026-12-08 09:14 AEDT',
        location: 'Cloudflare Edge · SYD',
        detail: 'Zero-telemetry order received; PayID $0 surcharge settled.',
        status: 'completed',
      },
      {
        stage: '02',
        label: 'Bench Allocation',
        timestamp: '2026-12-08 13:40 AEDT',
        location: 'Deadbolt ESD Lab · MEL',
        detail: 'Open-Box Pixel 9 Pro pulled from serialized Faraday vault.',
        status: 'completed',
      },
      {
        stage: '03',
        label: 'Void-Evident Seal Logged',
        timestamp: '2026-12-09 11:05 AEDT',
        location: 'Deadbolt ESD Lab · MEL',
        detail: '85×22mm PET tamper strip DBT-AU-20261210-0941 assigned & QR registered.',
        status: 'completed',
      },
      {
        stage: '04',
        label: 'Zero-Access Bench QA',
        timestamp: '2026-12-09 16:22 AEDT',
        location: 'Bench Station 02 · MEL',
        detail: 'GrapheneOS flashed, Titan M2 bootloader relocked, 40/40 QA checklist PASS.',
        status: 'completed',
      },
      {
        stage: '05',
        label: 'Verified Return Dispatched',
        timestamp: '2026-12-10 08:30 AEDT',
        location: 'AusPost Express Hub · MEL',
        detail: 'Plain unbranded satchel lodged with A5 Chain-of-Custody Manifest.',
        status: 'active',
      },
    ],
    qaChecks: buildStandardQaChecks(40),
    repairLogs: [
      {
        timestamp: '2026-12-09 14:10 AEDT',
        technicianId: 'DBT-LAB-02',
        action: 'Flashed official GrapheneOS release (caiman) & relocked Titan M2 verified boot key.',
        verificationHash: 'sha256:0f9a9cc8ac7a16c3bd8652ac859b6e11',
        passcodeStatus: 'ZERO ACCESS — NOT COLLECTED',
      },
      {
        timestamp: '2026-12-09 15:02 AEDT',
        technicianId: 'DBT-LAB-02',
        action: 'Verified YubiKey 5C NFC FIDO2 tap response and Faraday pouch >92 dB RF attenuation.',
        verificationHash: 'sha256:7c1d4a8e90b3f204e18b5d9a14c63e09',
        passcodeStatus: 'ZERO ACCESS — NOT COLLECTED',
      },
      {
        timestamp: '2026-12-09 16:22 AEDT',
        technicianId: 'DBT-LAB-02',
        action: 'Sealed outer antistatic sleeve with DBT-AU-20261210-0941 and generated A5 manifest.',
        verificationHash: 'sha256:9e3b2f6c11d084a55f2e9c74a6d10b82',
        passcodeStatus: 'ZERO ACCESS — NOT COLLECTED',
      },
    ],
  },
  {
    sealCode: 'DBT-AU-20261208-0412',
    orderRef: 'REP-44109',
    serviceType: 'Zero-Access OEM Repair',
    deviceLabel: 'Google Pixel 8 Pro · OEM OLED + Battery Replacement',
    configSummary: 'Android Repair Mode Active · Zero Passcode Custody · Genuine Google OEM Parts',
    currentStageIndex: 3,
    headlineStatus: 'On Zero-Access Bench — Final QA Calibration (34/40)',
    ausPostTracking: 'AP-EXP-77K2-0412-AU',
    passcodeCustody: 'NONE — ZERO ACCESS VERIFIED',
    verifiedBootStatus: 'PASS',
    sha256Fingerprint: '42:8E:1D:F0:6B:91:3C:A4:E5:02:8F:19:7A:D3:5C:B0:11:9E:44:2A:8C:61:70:0F',
    warrantyLabel: '12-Month OEM Repair ACL Warranty',
    qaGrade: 'IN PROGRESS (34/40)',
    qaScoreTotal: 40,
    qaScorePassed: 34,
    totalAud: 448,
    stages: [
      {
        stage: '01',
        label: 'Online Repair Intake',
        timestamp: '2026-12-06 18:45 AEDT',
        location: 'Cloudflare Edge · BNE',
        detail: 'Customer confirmed Android Repair Mode enabled prior to dispatch.',
        status: 'completed',
      },
      {
        stage: '02',
        label: 'Plain AusPost Inbound',
        timestamp: '2026-12-07 10:12 AEDT',
        location: 'AusPost Express · BNE → MEL',
        detail: 'Unbranded Express satchel scanned in transit to lab.',
        status: 'completed',
      },
      {
        stage: '03',
        label: 'Void-Evident Seal Logged',
        timestamp: '2026-12-08 09:05 AEDT',
        location: 'Deadbolt ESD Lab · MEL',
        detail: 'Inbound tamper seal verified intact before opening ESD tray.',
        status: 'completed',
      },
      {
        stage: '04',
        label: 'Zero-Access Bench Repair',
        timestamp: '2026-12-09 17:30 AEDT',
        location: 'Bench Station 01 · MEL',
        detail: 'Genuine LTPO OLED & OEM battery installed; running 40-point thermal soak.',
        status: 'active',
      },
      {
        stage: '05',
        label: 'Verified Return Dispatch',
        timestamp: 'Est. 2026-12-10 14:00 AEDT',
        location: 'AusPost Express · MEL → BNE',
        detail: 'Scheduled return once final 6 IP68 & seal checks record PASS.',
        status: 'pending',
      },
    ],
    qaChecks: buildStandardQaChecks(34),
    repairLogs: [
      {
        timestamp: '2026-12-08 11:20 AEDT',
        technicianId: 'DBT-LAB-01',
        action: 'Verified Android Repair Mode partition isolation active. Zero user data accessible.',
        verificationHash: 'sha256:428e1df06b913ca4e5028f197ad35cb0',
        passcodeStatus: 'ZERO ACCESS — NOT COLLECTED',
      },
      {
        timestamp: '2026-12-09 14:55 AEDT',
        technicianId: 'DBT-LAB-01',
        action: 'Replaced cracked display with OEM Google LTPO OLED & new die-cut IP68 gasket.',
        verificationHash: 'sha256:88a1c3f901e47b2c66d5e19a34b80c71',
        passcodeStatus: 'ZERO ACCESS — NOT COLLECTED',
      },
    ],
  },
  {
    sealCode: 'DBT-AU-20261205-0188',
    orderRef: 'ORD-88104',
    serviceType: 'BYO Laptop Hardening',
    deviceLabel: 'ThinkPad X1 Carbon Gen 11 · 1 TB NVMe',
    configSummary: 'LUKS2 Argon2id + TPM 2.0 Sealing + UEFI Supervisor Lock + YubiKey 5C NFC',
    currentStageIndex: 4,
    headlineStatus: 'Delivered & Chain-of-Custody Confirmed',
    ausPostTracking: 'AP-EXP-19M4-0188-AU',
    passcodeCustody: 'NONE — ZERO ACCESS VERIFIED',
    verifiedBootStatus: 'PASS',
    sha256Fingerprint: '8B:31:7E:C0:94:D2:55:1A:0F:E8:6C:29:4D:A7:33:B8:E2:10:9F:54:7C:81:6A:3E',
    warrantyLabel: '24-Month ACL Warranty',
    qaGrade: 'A+ (40/40 PASS)',
    qaScoreTotal: 40,
    qaScorePassed: 40,
    totalAud: 1945,
    stages: [
      {
        stage: '01',
        label: 'Online Intake',
        timestamp: '2026-12-02 11:20 AEDT',
        location: 'Cloudflare Edge · SYD',
        detail: 'Hardened workstation build confirmed with PayID settlement.',
        status: 'completed',
      },
      {
        stage: '02',
        label: 'Bench Preparation',
        timestamp: '2026-12-03 09:15 AEDT',
        location: 'Deadbolt ESD Lab · MEL',
        detail: '1 TB TLC NVMe installed & verified zero-sector baseline.',
        status: 'completed',
      },
      {
        stage: '03',
        label: 'Void-Evident Seal Logged',
        timestamp: '2026-12-04 14:10 AEDT',
        location: 'Deadbolt ESD Lab · MEL',
        detail: 'Chassis screws & shipping pouch sealed under DBT-AU-20261205-0188.',
        status: 'completed',
      },
      {
        stage: '04',
        label: 'Zero-Access Bench QA',
        timestamp: '2026-12-04 17:45 AEDT',
        location: 'Bench Station 02 · MEL',
        detail: 'LUKS2 + TPM 2.0 PCR binding and YubiKey challenge-response PASS.',
        status: 'completed',
      },
      {
        stage: '05',
        label: 'Delivered & Confirmed',
        timestamp: '2026-12-05 12:18 AEDT',
        location: 'Sydney CBD · NSW',
        detail: 'Recipient verified tamper seal intact via deadbolttech.com.au/verify.',
        status: 'completed',
      },
    ],
    qaChecks: buildStandardQaChecks(40),
    repairLogs: [
      {
        timestamp: '2026-12-04 15:30 AEDT',
        technicianId: 'DBT-LAB-02',
        action: 'Provisioned LUKS2 Argon2id volume, sealed TPM 2.0 PCRs 0/2/4/7, locked UEFI supervisor.',
        verificationHash: 'sha256:8b317ec094d2551a0fe86c294da733b8',
        passcodeStatus: 'ZERO ACCESS — NOT COLLECTED',
      },
      {
        timestamp: '2026-12-04 17:45 AEDT',
        technicianId: 'DBT-LAB-02',
        action: 'Completed 40/40 QA thermal & NVMe stress verification; applied void-evident seal.',
        verificationHash: 'sha256:c10e74a92d8f53b1e06a2c44f7901b5d',
        passcodeStatus: 'ZERO ACCESS — NOT COLLECTED',
      },
    ],
  },
];

export function lookupSealRecord(
  sealCode: string,
  extraRecords: readonly SealRecord[] = [],
): SealRecord | null {
  const normalized = normalizeSealCode(sealCode);
  const all = [...extraRecords, ...SEED_SEAL_RECORDS];
  return all.find((rec) => rec.sealCode === normalized) ?? null;
}

export interface SealIntakeOptions {
  b2bAbnRef?: string;
  kitName?: string;
  tradeInDeviceLabel?: string;
}

export function createSealRecordFromConfig(
  sealCode: string,
  config: HardwareConfiguration,
  recipientCity = 'Australia-Wide Express',
  options: SealIntakeOptions = {},
): SealRecord {
  const model = getDeviceById(config.modelId);
  const grade = getGradeById(config.gradeId);
  const storage =
    model.storageTiers.find((s) => s.id === config.storageId) ?? model.storageTiers[0];
  const color = model.colors.find((c) => c.id === config.colorId) ?? model.colors[0];
  const price = calculateHardwarePrice(config);

  const selectedAddons = SECURITY_ADDONS.filter((a) => config.addonIds.includes(a.id)).map(
    (a) => a.name,
  );
  const gradeText = model.supportsConditionGrades ? `${grade.label} · ` : '';
  const kitPrefix = options.kitName ? `${options.kitName} · ` : '';
  const b2bSuffix = options.b2bAbnRef?.trim()
    ? ` · GST Tax Invoice (ABN/Ref: ${options.b2bAbnRef.trim()})`
    : '';
  const tradeInNote =
    options.tradeInDeviceLabel && price.tradeInCreditAud > 0
      ? ` Prepaid return satchel included for ${options.tradeInDeviceLabel} (-$${price.tradeInCreditAud} AUD circular buyback credit).`
      : '';

  return {
    sealCode: normalizeSealCode(sealCode),
    orderRef: `ORD-${sealCode.slice(-4)}0`,
    serviceType: 'Sovereign Hardware Build',
    deviceLabel: `${model.shortName} · ${storage.label} · ${color.label}`,
    configSummary: `${kitPrefix}${gradeText}${model.osLabel}${selectedAddons.length > 0 ? ` · ${selectedAddons.join(' + ')}` : ''}${b2bSuffix}`,
    currentStageIndex: 0,
    headlineStatus: 'Online Intake Logged — Awaiting ESD Bench Allocation',
    ausPostTracking: `AP-EXP-PENDING-${sealCode.slice(-4)}`,
    passcodeCustody: 'NONE — ZERO ACCESS VERIFIED',
    verifiedBootStatus: 'IN PROGRESS',
    sha256Fingerprint: 'PENDING BENCH FLASH — ASSIGNED AT STAGE 04 ATTESTATION',
    warrantyLabel: `${price.warrantyMonths}-Month ACL Warranty`,
    qaGrade: 'QUEUED (10/40 PRE-CHECK)',
    qaScoreTotal: 40,
    qaScorePassed: 10,
    totalAud: price.totalAud,
    stages: [
      {
        stage: '01',
        label: 'Online Intake Logged',
        timestamp: '2026-12-10 Just Now',
        location: `Cloudflare Edge · ${recipientCity}`,
        detail: `Configuration locked (${config.paymentMethod === 'payid' ? 'PayID $0 Surcharge' : 'Stripe Link'}${b2bSuffix}).${tradeInNote}`,
        status: 'active',
      },
      {
        stage: '02',
        label: 'Plain AusPost Kit Prep',
        timestamp: 'Scheduled +4h',
        location: 'Deadbolt ESD Lab · MEL',
        detail: 'Unbranded Express satchel & serialized Faraday sleeve allocated.',
        status: 'pending',
      },
      {
        stage: '03',
        label: 'Void-Evident Seal Assigned',
        timestamp: 'Pending Bench',
        location: 'Deadbolt ESD Lab · MEL',
        detail: `85×22mm strip ${normalizeSealCode(sealCode)} queued for QR print.`,
        status: 'pending',
      },
      {
        stage: '04',
        label: 'Zero-Access Bench & 40-Pt QA',
        timestamp: 'Pending Bench',
        location: 'Deadbolt ESD Lab · MEL',
        detail: 'OS flashing, Verified Boot relocking, and full 40-point QA certification.',
        status: 'pending',
      },
      {
        stage: '05',
        label: 'Verified Return Dispatch',
        timestamp: 'Est. 2–3 Business Days',
        location: 'AusPost Express Australia-Wide',
        detail: 'Signed A5 Chain-of-Custody Manifest dispatched with live tracking.',
        status: 'pending',
      },
    ],
    qaChecks: buildStandardQaChecks(10),
    repairLogs: [
      {
        timestamp: '2026-12-10 Just Now',
        technicianId: 'DBT-EDGE-INTAKE',
        action: `Created sovereign hardware build intake for ${model.name} (${storage.label}, ${color.label})${b2bSuffix}.${tradeInNote}`,
        verificationHash: 'sha256:pending-stage-04-hardware-attestation',
        passcodeStatus: 'ZERO ACCESS — NOT COLLECTED',
      },
    ],
  };
}

export interface RepairServicePreset {
  id: string;
  code: string;
  name: string;
  deviceLabel: string;
  serviceType: 'Zero-Access OEM Repair' | 'BYO Laptop Hardening';
  priceAud: number;
  turnaround: string;
  warrantyMonths: number;
  specNote: string;
}

export const REPAIR_SERVICES: readonly RepairServicePreset[] = [
  {
    id: 'pixel-9-pro-oled',
    code: 'REP-01',
    name: 'Pixel 9 Pro OEM LTPO OLED',
    deviceLabel: 'Google Pixel 9 Pro · OEM Display + IP68 Gasket',
    serviceType: 'Zero-Access OEM Repair',
    priceAud: 349,
    turnaround: '2–3 Bus. Days',
    warrantyMonths: 12,
    specNote: 'Genuine OEM OLED assembly + fresh die-cut IP68 bezel seal. Stay in Repair Mode.',
  },
  {
    id: 'pixel-battery-gasket',
    code: 'REP-02',
    name: 'Pixel 9 / 8a OEM Battery + Seal',
    deviceLabel: 'Google Pixel 9 / 8a · Genuine OEM Cell + IP68',
    serviceType: 'Zero-Access OEM Repair',
    priceAud: 149,
    turnaround: '1–2 Bus. Days',
    warrantyMonths: 12,
    specNote: 'Fresh 0-cycle OEM lithium cell, thermal check & calibrated torque closure.',
  },
  {
    id: 'pixel-usbc-board',
    code: 'REP-03',
    name: 'USB-C Port & ESD Ultrasonic Clean',
    deviceLabel: 'Google Pixel · USB-C Receptacle & ESD Audit',
    serviceType: 'Zero-Access OEM Repair',
    priceAud: 129,
    turnaround: '1–2 Bus. Days',
    warrantyMonths: 12,
    specNote: 'Micro-soldered OEM USB-C port replacement + high-power PD & data-line test.',
  },
  {
    id: 'byo-thinkpad-luks2',
    code: 'REP-04',
    name: 'BYO ThinkPad LUKS2 + TPM Hardening',
    deviceLabel: 'Customer BYO ThinkPad · Hardened Linux + TPM 2.0',
    serviceType: 'BYO Laptop Hardening',
    priceAud: 249,
    turnaround: '2–3 Bus. Days',
    warrantyMonths: 12,
    specNote: 'LUKS2 Argon2id volume, TPM 2.0 PCR sealing, UEFI supervisor lock & RF audit.',
  },
] as const;

export function createRepairSealRecord(
  sealCode: string,
  serviceId: string,
  recipientCity = 'Australia-Wide Express',
  repairModeConfirmed = true,
): SealRecord {
  const service = REPAIR_SERVICES.find((s) => s.id === serviceId) ?? REPAIR_SERVICES[0];
  const normalized = normalizeSealCode(sealCode);
  const modeNote = repairModeConfirmed
    ? 'Customer confirmed Android/GrapheneOS Repair Mode (zero passcode collected).'
    : 'Zero-access intake logged — technician will never request device PIN or unlock.';

  return {
    sealCode: normalized,
    orderRef: `RPR-${normalized.slice(-4)}0`,
    serviceType: service.serviceType,
    deviceLabel: service.deviceLabel,
    configSummary: `${service.code} · ${service.name} · ${service.turnaround} · Plain AusPost Return Kit Included`,
    currentStageIndex: 0,
    headlineStatus: 'Zero-Access Mail-In Kit Queued — Plain AusPost Satchel Dispatching',
    ausPostTracking: `AP-RPR-PENDING-${normalized.slice(-4)}`,
    passcodeCustody: 'NONE — ZERO ACCESS VERIFIED',
    verifiedBootStatus: 'IN PROGRESS',
    sha256Fingerprint: 'PRESERVED — EXISTING BOOTLOADER & USERDATA UNTOUCHED',
    warrantyLabel: `${service.warrantyMonths}-Month ACL Repair Warranty`,
    qaGrade: 'QUEUED (10/40 INTAKE)',
    qaScoreTotal: 40,
    qaScorePassed: 10,
    totalAud: service.priceAud,
    stages: [
      {
        stage: '01',
        label: 'Repair Intake Logged',
        timestamp: '2026-12-10 Just Now',
        location: `Cloudflare Edge · ${recipientCity}`,
        detail: `${service.name} booked ($${service.priceAud} AUD GST incl.). ${modeNote}`,
        status: 'active',
      },
      {
        stage: '02',
        label: 'Plain Mail-In Satchel Sent',
        timestamp: 'Dispatches Today',
        location: 'Deadbolt ESD Lab · MEL',
        detail: 'Unbranded Express padded box + pre-paid return label & ESD bag.',
        status: 'pending',
      },
      {
        stage: '03',
        label: 'Void-Evident Seal Applied',
        timestamp: 'On Lab Arrival',
        location: 'Deadbolt ESD Lab · MEL',
        detail: `Serialized tamper strip ${normalized} bound to intake manifest.`,
        status: 'pending',
      },
      {
        stage: '04',
        label: 'Zero-Access ESD Bench & QA',
        timestamp: 'Pending Arrival',
        location: 'Deadbolt ESD Lab · MEL',
        detail: `${service.specNote}`,
        status: 'pending',
      },
      {
        stage: '05',
        label: 'Verified Express Return',
        timestamp: service.turnaround,
        location: 'AusPost Express Australia-Wide',
        detail: 'Signed A5 Chain-of-Custody Manifest + 40-point QA sign-off.',
        status: 'pending',
      },
    ],
    qaChecks: buildStandardQaChecks(10),
    repairLogs: [
      {
        timestamp: '2026-12-10 Just Now',
        technicianId: 'DBT-REPAIR-INTAKE',
        action: `Booked ${service.name} (${service.code}). ${modeNote}`,
        verificationHash: 'sha256:zero-access-intake-logged',
        passcodeStatus: 'ZERO ACCESS — NOT COLLECTED',
      },
    ],
  };
}

