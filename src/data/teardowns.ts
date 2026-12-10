export interface TeardownCallout {
  id: string;
  label: string;
  spec: string;
  /** Target hardware coordinate in normalized 0..100 image space */
  x: number;
  y: number;
  /** Label anchor offset direction */
  align: 'left' | 'right';
}

export interface TeardownCameraMotion {
  scaleFrom: number;
  scaleTo: number;
  panXFrom: number;
  panXTo: number;
  panYFrom: number;
  panYTo: number;
}

export interface TeardownStage {
  id: string;
  code: string;
  title: string;
  startSec: number;
  endSec: number;
  imagePath: string;
  imageAlt: string;
  summary: string;
  benchTempC: string;
  torqueSpec: string;
  passcodeStatus: 'NONE · REPAIR MODE' | 'NONE · NVME LOCKED';
  qaCheckpoint: string;
  camera: TeardownCameraMotion;
  callouts: readonly TeardownCallout[];
}

export interface TeardownReel {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  durationSec: number;
  fps: number;
  relatedModelId: string;
  relatedDocId: string;
  stages: readonly TeardownStage[];
}

export const TEARDOWN_REELS: readonly TeardownReel[] = [
  {
    id: 'pixel-9-pro-zero-access',
    code: 'REEL-01',
    title: 'Pixel 9 Pro — Zero-Access OEM OLED & Battery Teardown',
    subtitle: '15s condensed bench capture · Android Repair Mode · Zero Passcode Custody',
    durationSec: 15,
    fps: 30,
    relatedModelId: 'pixel-9-pro',
    relatedDocId: 'zero-access',
    stages: [
      {
        id: 'pixel-s1',
        code: '01',
        title: 'Controlled Thermal Seam Separation',
        startSec: 0,
        endSec: 5,
        imagePath: '/src/assets/images/teardown_pixel_stage1_heated_1796895320945.jpg',
        imageAlt: 'Pixel 9 Pro display bezel separated on ESD mat with titanium opening pick and heated aluminum block',
        summary:
          'Display perimeter adhesive is softened on a calibrated 80 °C ESD platen and opened using a non-marring 0.15 mm titanium pry pick while the user partition stays cryptographically sealed.',
        benchTempC: '80.0 °C ± 1.5°',
        torqueSpec: 'N/A · Thermal Peel',
        passcodeStatus: 'NONE · REPAIR MODE',
        qaCheckpoint: 'QA-11 · Perimeter Frame Tolerance',
        camera: {
          scaleFrom: 1.04,
          scaleTo: 1.15,
          panXFrom: -1.8,
          panXTo: 1.6,
          panYFrom: 1.2,
          panYTo: -1.0,
        },
        callouts: [
          {
            id: 'c1',
            label: '0.15mm Titanium Pick',
            spec: 'Non-conductive bezel relief',
            x: 37,
            y: 70,
            align: 'left',
          },
          {
            id: 'c2',
            label: '80 °C Platen Block',
            spec: 'Uniform IP68 adhesive release',
            x: 56,
            y: 62,
            align: 'right',
          },
        ],
      },
      {
        id: 'pixel-s2',
        code: '02',
        title: 'Midframe Thermal Shield & Flex Audit',
        startSec: 5,
        endSec: 10,
        imagePath: '/src/assets/images/teardown_pixel_stage2_internals_1796895322077.jpg',
        imageAlt: 'Opened Pixel 9 Pro interior showing matte-black PCB shields, copper-graphite sheet, battery pull-tabs, and flex ribbons',
        summary:
          'Battery connector is isolated first via ESD nylon spudger before inspecting copper-graphite heat spreaders, Titan M2 logic shielding, and OLED FPC connectors under stereo magnification.',
        benchTempC: '23.4 °C · ESD Grounded',
        torqueSpec: '0.08 N·m · T3 Torx',
        passcodeStatus: 'NONE · REPAIR MODE',
        qaCheckpoint: 'QA-24 · Battery Impedance & FPC Seat',
        camera: {
          scaleFrom: 1.14,
          scaleTo: 1.03,
          panXFrom: 1.5,
          panXTo: -1.4,
          panYFrom: -1.5,
          panYTo: 1.0,
        },
        callouts: [
          {
            id: 'c3',
            label: 'Copper-Graphite Foil',
            spec: 'Tensor G4 thermal interface',
            x: 42,
            y: 42,
            align: 'left',
          },
          {
            id: 'c4',
            label: 'OEM Pull-Tab Cell',
            spec: 'Zero solvent battery extraction',
            x: 62,
            y: 58,
            align: 'right',
          },
        ],
      },
      {
        id: 'pixel-s3',
        code: '03',
        title: 'Die-Cut IP68 Gasket & OEM Press Reseal',
        startSec: 10,
        endSec: 15,
        imagePath: '/src/assets/images/teardown_pixel_stage3_gasket_1796895322657.jpg',
        imageAlt: 'ESD tweezers seating precision die-cut IP68 waterproof perimeter adhesive gasket next to fresh OEM Pixel battery',
        summary:
          'All legacy perimeter adhesive is cleaned with 99.9% IPA before seating a factory die-cut waterproof gasket and pressing under calibrated torque prior to 40-point QA and serialized seal wrap.',
        benchTempC: '23.0 °C · Clean Bench',
        torqueSpec: '18.0 N · 120s Press',
        passcodeStatus: 'NONE · REPAIR MODE',
        qaCheckpoint: 'QA-39 · Barometric Seal Verification',
        camera: {
          scaleFrom: 1.03,
          scaleTo: 1.14,
          panXFrom: -1.2,
          panXTo: 1.8,
          panYFrom: 1.0,
          panYTo: -1.2,
        },
        callouts: [
          {
            id: 'c5',
            label: 'Die-Cut IP68 Gasket',
            spec: 'Factory perimeter ingress seal',
            x: 47,
            y: 47,
            align: 'left',
          },
          {
            id: 'c6',
            label: 'Fresh OEM Cell',
            spec: '99%+ verified cycle floor',
            x: 68,
            y: 62,
            align: 'right',
          },
        ],
      },
    ],
  },
  {
    id: 'thinkpad-beryl-hardening',
    code: 'REEL-02',
    title: 'ThinkPad X1 Carbon & Beryl AX — Hardening & RF Bench Audit',
    subtitle: '15s condensed bench capture · LUKS2 + TPM 2.0 · OpenWrt WireGuard RF Inspection',
    durationSec: 15,
    fps: 30,
    relatedModelId: 'thinkpad-x1',
    relatedDocId: 'grapheneos',
    stages: [
      {
        id: 'laptop-s1',
        code: '01',
        title: 'Magnesium Chassis Entry & Captive Fastener Map',
        startSec: 0,
        endSec: 5,
        imagePath: '/src/assets/images/teardown_laptop_stage1_chassis_1796895324660.jpg',
        imageAlt: 'ThinkPad X1 Carbon flipped open with magnesium bottom cover removed beside precision Torx driver and magnetic screw tray',
        summary:
          'Carbon-magnesium bottom deck is lifted on a grounded ESD mat with every captive Torx fastener indexed on a magnetic map before disconnecting internal battery power via BIOS + physical header.',
        benchTempC: '22.8 °C · ESD Grounded',
        torqueSpec: '0.18 N·m · PH0 / T5',
        passcodeStatus: 'NONE · NVME LOCKED',
        qaCheckpoint: 'QA-05 · Chassis Tamper Switch Check',
        camera: {
          scaleFrom: 1.04,
          scaleTo: 1.14,
          panXFrom: -1.6,
          panXTo: 1.4,
          panYFrom: 1.0,
          panYTo: -1.0,
        },
        callouts: [
          {
            id: 'l1',
            label: 'Magnesium Base Cover',
            spec: 'RF-shielded carbon shell',
            x: 45,
            y: 45,
            align: 'left',
          },
          {
            id: 'l2',
            label: 'Indexed Screw Tray',
            spec: 'Zero-miss fastener custody',
            x: 59,
            y: 59,
            align: 'right',
          },
        ],
      },
      {
        id: 'laptop-s2',
        code: '02',
        title: 'M.2 NVMe LUKS2 Slot & Discrete TPM 2.0 Inspection',
        startSec: 5,
        endSec: 10,
        imagePath: '/src/assets/images/teardown_laptop_stage2_nvme_1796895326677.jpg',
        imageAlt: 'Macro laptop motherboard highlighting M.2 NVMe SSD in metallic socket, dual copper heatpipes, and discrete TPM silicon',
        summary:
          'We verify physical absence of unauthorized interposers on the PCIe Gen4 M.2 bus, inspect discrete TPM 2.0 silicon, and re-paste copper heatpipes before sealing LUKS2 Argon2id keys.',
        benchTempC: '22.6 °C · Clean Bench',
        torqueSpec: '0.12 N·m · M2 Hold-Down',
        passcodeStatus: 'NONE · NVME LOCKED',
        qaCheckpoint: 'QA-08 · PCR0–7 TPM Measurement',
        camera: {
          scaleFrom: 1.15,
          scaleTo: 1.04,
          panXFrom: 1.6,
          panXTo: -1.2,
          panYFrom: -1.2,
          panYTo: 1.2,
        },
        callouts: [
          {
            id: 'l3',
            label: 'PCIe Gen4 M.2 NVMe',
            spec: 'Opal-free LUKS2 Argon2id',
            x: 43,
            y: 46,
            align: 'left',
          },
          {
            id: 'l4',
            label: 'Discrete TPM 2.0 IC',
            spec: 'Hardware boot attestation',
            x: 63,
            y: 59,
            align: 'right',
          },
        ],
      },
      {
        id: 'router-s3',
        code: '03',
        title: 'Beryl AX RF Shield Cans & YubiKey Provisioning',
        startSec: 10,
        endSec: 15,
        imagePath: '/src/assets/images/teardown_router_stage3_pcb_1796895326294.jpg',
        imageAlt: 'Disassembled matte-black travel router aluminum housing and PCB with metal RF shielding cans, brass u.FL antenna leads, and USB-C security key',
        summary:
          'Router PCB undergoes visual UART/JTAG audit, RF shield can and brass u.FL coaxial inspection, clean OpenWrt 24.10 flash with WireGuard kill-switch, and FIDO2 hardware key verification.',
        benchTempC: '23.1 °C · RF Bench',
        torqueSpec: '0.15 N·m · Chassis Seal',
        passcodeStatus: 'NONE · NVME LOCKED',
        qaCheckpoint: 'QA-36 · WireGuard Kill-Switch Drop',
        camera: {
          scaleFrom: 1.04,
          scaleTo: 1.15,
          panXFrom: -1.5,
          panXTo: 1.5,
          panYFrom: 1.0,
          panYTo: -1.0,
        },
        callouts: [
          {
            id: 'l5',
            label: 'EMI / RF Shield Cans',
            spec: 'Clean PCB visual audit',
            x: 42,
            y: 45,
            align: 'left',
          },
          {
            id: 'l6',
            label: 'Brass u.FL Leads + Key',
            spec: 'Dual Wi-Fi 6 + FIDO2 check',
            x: 67,
            y: 57,
            align: 'right',
          },
        ],
      },
    ],
  },
] as const;

export function getTeardownStageAtTime(reel: TeardownReel, timeSec: number): TeardownStage {
  const safe = Math.max(0, Math.min(reel.durationSec, timeSec));
  for (let i = 0; i < reel.stages.length; i++) {
    const stage = reel.stages[i];
    if (safe >= stage.startSec && safe < stage.endSec) {
      return stage;
    }
  }
  return reel.stages[reel.stages.length - 1];
}

export function getTeardownStageProgress(stage: TeardownStage, timeSec: number): number {
  const span = stage.endSec - stage.startSec;
  if (span <= 0) return 1;
  const raw = (timeSec - stage.startSec) / span;
  return Math.max(0, Math.min(1, raw));
}

export interface InterpolatedCamera {
  scale: number;
  panX: number;
  panY: number;
}

export function interpolateTeardownCamera(
  stage: TeardownStage,
  progress: number,
): InterpolatedCamera {
  const t = Math.max(0, Math.min(1, progress));
  // Smooth cosine ease for optical cinema dolly without mechanical jerk
  const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);
  const { scaleFrom, scaleTo, panXFrom, panXTo, panYFrom, panYTo } = stage.camera;
  return {
    scale: scaleFrom + (scaleTo - scaleFrom) * eased,
    panX: panXFrom + (panXTo - panXFrom) * eased,
    panY: panYFrom + (panYTo - panYFrom) * eased,
  };
}
