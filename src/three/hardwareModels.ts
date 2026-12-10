import * as THREE from 'three';

export interface BuiltHardwareAsset {
  group: THREE.Group;
  dispose: () => void;
}

/**
 * Helper to create a rounded rectangle Shape centered at (0, 0) for crisp ExtrudeGeometry silhouettes.
 */
function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  s.moveTo(x + r, y);
  s.lineTo(x + width - r, y);
  s.quadraticCurveTo(x + width, y, x + width, y + r);
  s.lineTo(x + width, y + height - r);
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  s.lineTo(x + r, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/**
 * Procedural OLED screen CanvasTexture for GrapheneOS Pixels showing authentic lockscreen & Verified Boot status.
 */
function createPixelScreenTexture(
  modelLabel: string,
  storageLabel: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Deep forensic obsidian wallpaper
  const grad = ctx.createLinearGradient(0, 0, 0, 1024);
  grad.addColorStop(0, '#070B12');
  grad.addColorStop(0.55, '#0C1422');
  grad.addColorStop(1, '#080C12');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 1024);

  // Subtle architectural reticle grid
  ctx.strokeStyle = 'rgba(220, 227, 236, 0.045)';
  ctx.lineWidth = 1;
  for (let x = 32; x < 512; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }
  for (let y = 32; y < 1024; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Subtle Cobalt radial aura behind lock icon
  const rad = ctx.createRadialGradient(256, 360, 16, 256, 360, 220);
  rad.addColorStop(0, 'rgba(37, 99, 235, 0.24)');
  rad.addColorStop(0.6, 'rgba(6, 182, 212, 0.08)');
  rad.addColorStop(1, 'rgba(8, 12, 18, 0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 120, 512, 480);

  // Status bar
  ctx.fillStyle = '#8C9BB0';
  ctx.font = '600 22px monospace';
  ctx.fillText('10:24', 44, 58);
  ctx.textAlign = 'right';
  ctx.fillText('VPN · 100%', 468, 58);
  ctx.textAlign = 'center';

  // Top punch-hole selfie lens
  ctx.fillStyle = '#030508';
  ctx.beginPath();
  ctx.arc(256, 48, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Clock
  ctx.fillStyle = '#DCE3EC';
  ctx.font = '700 116px sans-serif';
  ctx.fillText('10:24', 256, 248);

  ctx.fillStyle = '#8C9BB0';
  ctx.font = '500 26px monospace';
  ctx.fillText('GRAPHENEOS · TITAN M2', 256, 298);

  // Deadbolt V2-C geometric emblem center
  ctx.strokeStyle = '#DCE3EC';
  ctx.lineWidth = 6;
  ctx.strokeRect(184, 368, 144, 144);
  ctx.fillStyle = '#2563EB';
  ctx.fillRect(216, 424, 108, 32);
  ctx.fillStyle = '#06B6D4';
  ctx.fillRect(292, 424, 32, 32);

  // Verified Boot status box
  ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2;
  ctx.fillRect(58, 578, 396, 84);
  ctx.strokeRect(58, 578, 396, 84);

  ctx.fillStyle = '#10B981';
  ctx.font = '700 24px monospace';
  ctx.fillText('VERIFIED BOOT: PASS', 256, 616);
  ctx.fillStyle = '#DCE3EC';
  ctx.font = '500 18px monospace';
  ctx.fillText('AVB SHA-256 RELOCKED', 256, 646);

  // Hardware spec readout panel
  ctx.fillStyle = 'rgba(20, 26, 36, 0.9)';
  ctx.strokeStyle = '#243042';
  ctx.fillRect(58, 700, 396, 178);
  ctx.strokeRect(58, 700, 396, 178);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#8C9BB0';
  ctx.font = '500 19px monospace';
  ctx.fillText('ENDPOINT', 82, 742);
  ctx.fillText('STORAGE', 82, 788);
  ctx.fillText('USB-C', 82, 834);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#DCE3EC';
  ctx.font = '600 20px monospace';
  ctx.fillText(modelLabel.toUpperCase(), 430, 742);
  ctx.fillStyle = '#06B6D4';
  ctx.fillText(storageLabel.toUpperCase(), 430, 788);
  ctx.fillStyle = '#DCE3EC';
  ctx.fillText('CHARGE ONLY', 430, 834);

  // Bottom gesture bar
  ctx.fillStyle = '#64748B';
  ctx.fillRect(186, 976, 140, 7);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural ThinkPad 16:10 matte Linux terminal + LUKS2 attestation screen texture.
 */
function createLaptopScreenTexture(storageLabel: string, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#070B12';
  ctx.fillRect(0, 0, 1024, 640);

  // Top bar
  ctx.fillStyle = '#141A24';
  ctx.fillRect(0, 0, 1024, 44);
  ctx.fillStyle = '#3B82F6';
  ctx.fillRect(0, 42, 1024, 2);

  ctx.fillStyle = '#DCE3EC';
  ctx.font = '700 20px monospace';
  ctx.fillText('DEADBOLT TECH. // THINKPAD X1 CARBON GEN 11', 28, 29);
  ctx.fillStyle = '#10B981';
  ctx.textAlign = 'right';
  ctx.fillText('TPM 2.0 + LUKS2 PASS', 996, 29);
  ctx.textAlign = 'left';

  // Terminal telemetry lines
  const lines = [
    ['# systemd-cryptenroll --tpm2-device=auto /dev/nvme0n1p3', '#8C9BB0'],
    ['[OK] Discrete TPM 2.0 PCR0+PCR7 measurement verified', '#10B981'],
    [`[OK] NVMe Volume: ${storageLabel} PCIe Gen4 (Argon2id + AES-XTS-512)`, '#06B6D4'],
    ['[OK] UEFI Supervisor Lock: ENABLED · Secure Boot Custom Keys', '#DCE3EC'],
    ['[OK] Thunderbolt DMA Kernel Protection: STRICT', '#DCE3EC'],
    ['[OK] Hardware RF Kill & Webcam Privacy Shutter: VERIFIED', '#DCE3EC'],
    ['', '#DCE3EC'],
    ['deadbolt@sovereign:~$ sha256sum /boot/efi/EFI/deadbolt/bootx64.efi', '#8C9BB0'],
    ['e4a19b70c321d8f9...7712b9a40c  VERIFIED BOOT: PASS', '#10B981'],
  ] as const;

  ctx.font = '500 22px monospace';
  lines.forEach(([text, color], idx) => {
    ctx.fillStyle = color;
    ctx.fillText(text, 34, 106 + idx * 46);
  });

  // Clean bottom architecture strip
  ctx.fillStyle = '#141A24';
  ctx.strokeStyle = '#243042';
  ctx.fillRect(34, 534, 956, 72);
  ctx.strokeRect(34, 534, 956, 72);
  ctx.fillStyle = '#06B6D4';
  ctx.font = '600 20px monospace';
  ctx.fillText('ZERO TELEMETRY · FEDORA / DEBIAN HARDENED · 40-POINT QA CERTIFIED', 60, 578);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural ThinkPad keyboard deck texture with crisp island keys and red TrackPoint alignment.
 */
function createKeyboardTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#11161F';
  ctx.fillRect(0, 0, 1024, 512);

  // Recessed key well
  ctx.fillStyle = '#090C11';
  ctx.fillRect(62, 34, 900, 272);

  // 6 rows of ThinkPad island keys
  const rows = 6;
  const cols = 15;
  const kw = 52;
  const kh = 36;
  const gapX = 7;
  const gapY = 7;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Spacebar span on bottom row
      if (r === 5 && c >= 4 && c <= 9) {
        if (c === 4) {
          ctx.fillStyle = '#1B222D';
          ctx.fillRect(72 + c * (kw + gapX), 46 + r * (kh + gapY), kw * 6 + gapX * 5, kh);
        }
        continue;
      }
      ctx.fillStyle = '#1A202B';
      ctx.fillRect(72 + c * (kw + gapX), 46 + r * (kh + gapY), kw, kh);
      ctx.strokeStyle = '#2A3444';
      ctx.lineWidth = 1;
      ctx.strokeRect(72 + c * (kw + gapX), 46 + r * (kh + gapY), kw, kh);
    }
  }

  // Three TrackPoint buttons (with subtle crimson center stripe)
  const btnY = 320;
  ctx.fillStyle = '#1B222D';
  ctx.fillRect(366, btnY, 92, 28);
  ctx.fillRect(464, btnY, 96, 28);
  ctx.fillRect(566, btnY, 92, 28);
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(486, btnY + 4, 52, 4);

  // Matte glass trackpad
  ctx.fillStyle = '#151B25';
  ctx.strokeStyle = '#2C384B';
  ctx.lineWidth = 2;
  ctx.fillRect(346, 358, 332, 134);
  ctx.strokeRect(346, 358, 332, 134);

  // Subtle ThinkPad palmrest badge
  ctx.fillStyle = '#8C9BB0';
  ctx.font = '700 22px sans-serif';
  ctx.fillText('ThinkPad', 824, 466);
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.arc(888, 450, 4.5, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural top face plate for GL.iNet Beryl AX travel router showing embossed geometry & WireGuard spec.
 */
function createRouterTopTexture(storageLabel: string, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#161C26';
  ctx.fillRect(0, 0, 512, 512);

  // Precision machined ventilation grooves along top
  ctx.fillStyle = '#090D14';
  for (let i = 0; i < 14; i++) {
    ctx.fillRect(56 + i * 29, 44, 14, 118);
  }

  // Subtle center engraved hairline border
  ctx.strokeStyle = '#2B374B';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 198, 428, 250);

  ctx.fillStyle = '#DCE3EC';
  ctx.font = '700 40px sans-serif';
  ctx.fillText('BERYL AX', 70, 268);

  ctx.fillStyle = '#06B6D4';
  ctx.font = '600 20px monospace';
  ctx.fillText('GL-MT3000 · OPENWRT 24.10', 70, 310);

  ctx.fillStyle = '#8C9BB0';
  ctx.font = '500 18px monospace';
  ctx.fillText('WIREGUARD KERNEL KILL-SWITCH', 70, 356);
  ctx.fillText(`FLASH: ${storageLabel.toUpperCase()}`, 70, 392);

  ctx.fillStyle = '#10B981';
  ctx.font = '700 18px monospace';
  ctx.fillText('ZERO CLOUD TELEMETRY', 70, 428);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a circular precision calibration dial texture for the turntable base beneath the hardware.
 */
export function createTurntableRingTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 512);
  const cx = 256;
  const cy = 256;

  // Soft contact shadow core
  const shadow = ctx.createRadialGradient(cx, cy, 24, cx, cy, 232);
  shadow.addColorStop(0, 'rgba(3, 6, 12, 0.72)');
  shadow.addColorStop(0.55, 'rgba(6, 10, 18, 0.38)');
  shadow.addColorStop(1, 'rgba(8, 12, 18, 0)');
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.arc(cx, cy, 232, 0, Math.PI * 2);
  ctx.fill();

  // Outer precision Cobalt/Slate concentric rings
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.36)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(220, 227, 236, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 192, 0, Math.PI * 2);
  ctx.stroke();

  // 72 radial Vernier degree ticks around the turntable perimeter
  for (let i = 0; i < 72; i++) {
    const angle = (i / 72) * Math.PI * 2;
    const isMajor = i % 9 === 0;
    const r0 = isMajor ? 202 : 212;
    const r1 = 224;
    ctx.strokeStyle = isMajor ? 'rgba(6, 182, 212, 0.72)' : 'rgba(220, 227, 236, 0.24)';
    ctx.lineWidth = isMajor ? 2.5 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r0, cy + Math.sin(angle) * r0);
    ctx.lineTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds an accurate multi-part upright Google Pixel (9 Pro, 9, or 8a) centered cleanly around (0, y, 0).
 */
function buildPixelModel(
  variant: 'pixel-9-pro' | 'pixel-9' | 'pixel-8a',
  swatchHex: string,
  storageLabel: string,
  maxAnisotropy: number,
): BuiltHardwareAsset {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const isCompact = variant === 'pixel-8a';
  const width = isCompact ? 1.12 : 1.18;
  const height = isCompact ? 2.34 : 2.48;
  const depth = isCompact ? 0.14 : 0.135;
  const cornerRadius = isCompact ? 0.18 : 0.145;

  const bodyColor = new THREE.Color(swatchHex);
  const frameColor =
    variant === 'pixel-9-pro'
      ? new THREE.Color(swatchHex).lerp(new THREE.Color('#DCE3EC'), 0.48)
      : new THREE.Color(swatchHex).lerp(new THREE.Color('#94A3B8'), 0.28);

  // 1. Machined Metallic Perimeter Rail (ExtrudeGeometry with smooth bevels)
  const railShape = createRoundedRectShape(width, height, cornerRadius);
  const railGeo = track(
    new THREE.ExtrudeGeometry(railShape, {
      depth: depth * 0.72,
      bevelEnabled: true,
      bevelThickness: depth * 0.14,
      bevelSize: 0.018,
      bevelSegments: 4,
      curveSegments: 16,
    }),
  );
  railGeo.center();

  const railMat = track(
    new THREE.MeshPhysicalMaterial({
      color: frameColor,
      metalness: variant === 'pixel-9-pro' ? 0.92 : 0.78,
      roughness: variant === 'pixel-9-pro' ? 0.18 : 0.34,
      clearcoat: variant === 'pixel-9-pro' ? 0.45 : 0.15,
    }),
  );
  const railMesh = new THREE.Mesh(railGeo, railMat);
  railMesh.castShadow = true;
  railMesh.receiveShadow = true;
  group.add(railMesh);

  // 2. Matte Back Glass / Composite Panel (distinct roughness vs metallic frame)
  const backShape = createRoundedRectShape(width - 0.05, height - 0.05, cornerRadius - 0.02);
  const backGeo = track(
    new THREE.ExtrudeGeometry(backShape, {
      depth: 0.012,
      bevelEnabled: false,
      curveSegments: 14,
    }),
  );
  backGeo.center();
  const backMat = track(
    new THREE.MeshPhysicalMaterial({
      color: bodyColor,
      metalness: 0.08,
      roughness: variant === 'pixel-8a' ? 0.58 : 0.42,
      clearcoat: variant === 'pixel-8a' ? 0.12 : 0.35,
      clearcoatRoughness: 0.32,
    }),
  );
  const backMesh = new THREE.Mesh(backGeo, backMat);
  backMesh.position.z = -depth * 0.5 - 0.002;
  group.add(backMesh);

  // 3. Subtle Rear "G" Emblem Ring on Back
  const badgeGeo = track(new THREE.RingGeometry(0.065, 0.086, 28));
  const badgeMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(swatchHex).lerp(new THREE.Color('#DCE3EC'), 0.36),
      metalness: 0.7,
      roughness: 0.3,
      side: THREE.DoubleSide,
    }),
  );
  const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
  badgeMesh.position.set(0, -0.04, -depth * 0.5 - 0.012);
  badgeMesh.rotation.y = Math.PI;
  group.add(badgeMesh);

  // 4. Front Gloss Black Bezel + Crisp GrapheneOS OLED Screen
  const bezelShape = createRoundedRectShape(width - 0.055, height - 0.055, cornerRadius - 0.025);
  const bezelGeo = track(
    new THREE.ExtrudeGeometry(bezelShape, {
      depth: 0.008,
      bevelEnabled: false,
      curveSegments: 14,
    }),
  );
  bezelGeo.center();
  const bezelMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#06080C',
      metalness: 0.1,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    }),
  );
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  bezelMesh.position.z = depth * 0.5 + 0.002;
  group.add(bezelMesh);

  const label =
    variant === 'pixel-9-pro' ? 'Pixel 9 Pro' : variant === 'pixel-9' ? 'Pixel 9' : 'Pixel 8a';
  const screenTex = track(createPixelScreenTexture(label, storageLabel, maxAnisotropy));
  const screenGeo = track(new THREE.PlaneGeometry(width - 0.13, height - 0.15));
  const screenMat = track(
    new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 0.55,
      roughness: 0.18,
      metalness: 0.05,
    }),
  );
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = depth * 0.5 + 0.011;
  group.add(screenMesh);

  // 5. Model-Accurate Camera Visor Assembly on Rear (-Z)
  const visorY = height * 0.27;
  const visorMat = track(
    new THREE.MeshPhysicalMaterial({
      color: variant === 'pixel-8a' ? frameColor : new THREE.Color(swatchHex).lerp(new THREE.Color('#CBD5E1'), 0.35),
      metalness: 0.88,
      roughness: variant === 'pixel-9-pro' ? 0.16 : 0.32,
      clearcoat: 0.5,
    }),
  );

  const visorWidth = variant === 'pixel-8a' ? width + 0.01 : width * 0.82;
  const visorHeight = variant === 'pixel-8a' ? 0.31 : 0.38;
  const visorDepth = variant === 'pixel-8a' ? 0.055 : 0.095;
  const visorShape = createRoundedRectShape(
    visorWidth,
    visorHeight,
    variant === 'pixel-8a' ? 0.04 : visorHeight / 2,
  );
  const visorGeo = track(
    new THREE.ExtrudeGeometry(visorShape, {
      depth: visorDepth,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 3,
      curveSegments: 16,
    }),
  );
  visorGeo.center();
  const visorMesh = new THREE.Mesh(visorGeo, visorMat);
  visorMesh.position.set(0, visorY, -depth * 0.5 - visorDepth * 0.52);
  group.add(visorMesh);

  // Dark optical glass pill inset inside visor
  const glassW = variant === 'pixel-8a' ? width * 0.72 : visorWidth - 0.1;
  const glassH = visorHeight - 0.085;
  const glassShape = createRoundedRectShape(glassW, glassH, glassH / 2);
  const glassGeo = track(
    new THREE.ExtrudeGeometry(glassShape, { depth: 0.008, bevelEnabled: false, curveSegments: 14 }),
  );
  glassGeo.center();
  const darkGlassMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#04060A',
      metalness: 0.2,
      roughness: 0.05,
      clearcoat: 1.0,
    }),
  );
  const glassMesh = new THREE.Mesh(glassGeo, darkGlassMat);
  glassMesh.position.set(0, visorY, -depth * 0.5 - visorDepth - 0.014);
  group.add(glassMesh);

  // Individual optical lenses (3 lenses + thermometer on 9 Pro; 2 lenses on Pixel 9 & 8a)
  const lensRimMat = track(
    new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.9, roughness: 0.2 }),
  );
  const lensOpticMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#0F1C36',
      metalness: 0.3,
      roughness: 0.04,
      clearcoat: 1.0,
      emissive: '#1D4ED8',
      emissiveIntensity: 0.14,
    }),
  );
  const lensZ = -depth * 0.5 - visorDepth - 0.022;

  const lensPositions =
    variant === 'pixel-9-pro'
      ? [-0.25, -0.02, 0.2]
      : variant === 'pixel-9'
        ? [-0.2, 0.04]
        : [-0.2, 0.02];

  const lensRimGeo = track(new THREE.RingGeometry(0.055, 0.078, 24));
  const lensCoreGeo = track(new THREE.CircleGeometry(0.054, 24));

  lensPositions.forEach((lx, idx) => {
    const isPeriscope = variant === 'pixel-9-pro' && idx === 2;
    if (isPeriscope) {
      const sqGeo = track(new THREE.PlaneGeometry(0.12, 0.1));
      const sq = new THREE.Mesh(sqGeo, lensOpticMat);
      sq.position.set(lx, visorY, lensZ);
      sq.rotation.y = Math.PI;
      group.add(sq);
    } else {
      const rim = new THREE.Mesh(lensRimGeo, lensRimMat);
      rim.position.set(lx, visorY, lensZ);
      rim.rotation.y = Math.PI;
      group.add(rim);

      const core = new THREE.Mesh(lensCoreGeo, lensOpticMat);
      core.position.set(lx, visorY, lensZ - 0.001);
      core.rotation.y = Math.PI;
      group.add(core);
    }
  });

  // LED Flash dot (+ infrared sensor below it on Pixel 9 Pro)
  const flashMat = track(
    new THREE.MeshStandardMaterial({
      color: '#F1F5F9',
      emissive: '#E2E8F0',
      emissiveIntensity: 0.25,
      roughness: 0.2,
    }),
  );
  const flashGeo = track(new THREE.CircleGeometry(0.032, 16));
  const flash = new THREE.Mesh(flashGeo, flashMat);
  flash.position.set(variant === 'pixel-9-pro' ? 0.35 : 0.27, visorY + (variant === 'pixel-9-pro' ? 0.055 : 0), lensZ);
  flash.rotation.y = Math.PI;
  group.add(flash);

  if (variant === 'pixel-9-pro') {
    const tempGeo = track(new THREE.CircleGeometry(0.024, 16));
    const tempSensor = new THREE.Mesh(tempGeo, lensRimMat);
    tempSensor.position.set(0.35, visorY - 0.055, lensZ);
    tempSensor.rotation.y = Math.PI;
    group.add(tempSensor);
  }

  // 6. Side Hardware Power & Volume Rocker Buttons (+X edge)
  const btnGeo1 = track(new THREE.BoxGeometry(0.026, 0.18, 0.042));
  const btnGeo2 = track(new THREE.BoxGeometry(0.026, 0.34, 0.042));
  const powerBtn = new THREE.Mesh(btnGeo1, railMat);
  powerBtn.position.set(width / 2 + 0.022, 0.34, 0);
  group.add(powerBtn);

  const volBtn = new THREE.Mesh(btnGeo2, railMat);
  volBtn.position.set(width / 2 + 0.022, -0.02, 0);
  group.add(volBtn);

  // 7. Bottom USB-C Port Aperture
  const portGeo = track(new THREE.BoxGeometry(0.18, 0.014, 0.052));
  const portMat = track(new THREE.MeshStandardMaterial({ color: '#05070B', roughness: 0.8 }));
  const portMesh = new THREE.Mesh(portGeo, portMat);
  portMesh.position.set(0, -height / 2 - 0.015, 0);
  group.add(portMesh);

  // Lift cleanly so bottom edge sits slightly above turntable ring at y = 0
  group.position.y = height / 2 + 0.14;

  return {
    group,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

/**
 * Builds an accurate multi-part open ThinkPad X1 Carbon Gen 11 centered cleanly around its upright rotation axis.
 */
function buildThinkPadModel(
  swatchHex: string,
  storageLabel: string,
  maxAnisotropy: number,
): BuiltHardwareAsset {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const chassisW = 2.42;
  const chassisD = 1.66;
  const baseH = 0.09;

  const carbonMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(swatchHex),
      metalness: 0.32,
      roughness: 0.44,
      clearcoat: 0.18,
      clearcoatRoughness: 0.4,
    }),
  );
  const trimMat = track(
    new THREE.MeshStandardMaterial({
      color: '#2B3544',
      metalness: 0.8,
      roughness: 0.25,
    }),
  );

  // 1. Main Bottom Carbon Chassis Base
  const baseGeo = track(new THREE.BoxGeometry(chassisW, baseH, chassisD));
  const baseMesh = new THREE.Mesh(baseGeo, carbonMat);
  baseMesh.position.set(0, baseH / 2, 0.16);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // 2. Top Keyboard & Trackpad Deck Texture
  const kbTex = track(createKeyboardTexture(maxAnisotropy));
  const kbGeo = track(new THREE.PlaneGeometry(chassisW - 0.08, chassisD - 0.12));
  const kbMat = track(
    new THREE.MeshStandardMaterial({
      map: kbTex,
      roughness: 0.62,
      metalness: 0.12,
    }),
  );
  const kbMesh = new THREE.Mesh(kbGeo, kbMat);
  kbMesh.rotation.x = -Math.PI / 2;
  kbMesh.position.set(0, baseH + 0.004, 0.18);
  group.add(kbMesh);

  // 3. Iconic Crimson TrackPoint Nub (centered in keyboard)
  const trackPointGeo = track(new THREE.CylinderGeometry(0.036, 0.04, 0.032, 18));
  const trackPointMat = track(
    new THREE.MeshStandardMaterial({
      color: '#DC2626',
      emissive: '#7F1D1D',
      emissiveIntensity: 0.25,
      roughness: 0.65,
    }),
  );
  const trackPoint = new THREE.Mesh(trackPointGeo, trackPointMat);
  trackPoint.position.set(-0.04, baseH + 0.018, 0.11);
  group.add(trackPoint);

  // 4. Dual Machined Metal Hinges
  const hingeGeo = track(new THREE.CylinderGeometry(0.044, 0.044, 0.28, 16));
  hingeGeo.rotateZ(Math.PI / 2);
  const hingeLeft = new THREE.Mesh(hingeGeo, trimMat);
  hingeLeft.position.set(-0.78, baseH + 0.01, -chassisD / 2 + 0.2);
  const hingeRight = new THREE.Mesh(hingeGeo, trimMat);
  hingeRight.position.set(0.78, baseH + 0.01, -chassisD / 2 + 0.2);
  group.add(hingeLeft, hingeRight);

  // 5. Open Display Lid Assembly (pivoted at rear hinge, angled 106° for crisp upright read)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, baseH + 0.02, -chassisD / 2 + 0.2);
  lidPivot.rotation.x = -0.24; // Opened slightly past vertical for iconic studio silhouette

  const lidH = 1.56;
  const lidT = 0.052;
  const lidGeo = track(new THREE.BoxGeometry(chassisW, lidH, lidT));
  const lidMesh = new THREE.Mesh(lidGeo, carbonMat);
  lidMesh.position.set(0, lidH / 2, 0);
  lidMesh.castShadow = true;
  lidPivot.add(lidMesh);

  // Communications bar / webcam bump on top bezel
  const camBumpGeo = track(new THREE.BoxGeometry(0.68, 0.055, lidT + 0.012));
  const camBump = new THREE.Mesh(camBumpGeo, trimMat);
  camBump.position.set(0, lidH + 0.016, 0);
  lidPivot.add(camBump);

  // 14" 16:10 Matte Linux Terminal Screen
  const scrTex = track(createLaptopScreenTexture(storageLabel, maxAnisotropy));
  const scrGeo = track(new THREE.PlaneGeometry(chassisW - 0.14, lidH - 0.14));
  const scrMat = track(
    new THREE.MeshStandardMaterial({
      map: scrTex,
      emissiveMap: scrTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 0.62,
      roughness: 0.35,
      metalness: 0.04,
    }),
  );
  const scrMesh = new THREE.Mesh(scrGeo, scrMat);
  scrMesh.position.set(0, lidH / 2, lidT / 2 + 0.005);
  lidPivot.add(scrMesh);

  // Rear Lid Crimson Status Dot (signature ThinkPad detail visible as it spins 360°)
  const rearDotGeo = track(new THREE.CircleGeometry(0.032, 16));
  const rearDotMat = track(
    new THREE.MeshStandardMaterial({
      color: '#EF4444',
      emissive: '#EF4444',
      emissiveIntensity: 0.8,
      side: THREE.DoubleSide,
    }),
  );
  const rearDot = new THREE.Mesh(rearDotGeo, rearDotMat);
  rearDot.position.set(0.84, lidH - 0.22, -lidT / 2 - 0.005);
  rearDot.rotation.y = Math.PI;
  lidPivot.add(rearDot);

  // Subtle rear lid machined ThinkPad bar
  const rearBarGeo = track(new THREE.PlaneGeometry(0.38, 0.055));
  const rearBar = new THREE.Mesh(rearBarGeo, trimMat);
  rearBar.position.set(0.62, lidH - 0.24, -lidT / 2 - 0.004);
  rearBar.rotation.y = Math.PI;
  lidPivot.add(rearBar);

  group.add(lidPivot);

  // 6. Side USB-C Thunderbolt & HDMI Ports on Left Flank (-X)
  const portMat = track(new THREE.MeshStandardMaterial({ color: '#05080E', roughness: 0.7 }));
  const usbCGeo = track(new THREE.BoxGeometry(0.015, 0.028, 0.11));
  const port1 = new THREE.Mesh(usbCGeo, portMat);
  port1.position.set(-chassisW / 2 - 0.004, baseH * 0.5, -0.28);
  const port2 = new THREE.Mesh(usbCGeo, portMat);
  port2.position.set(-chassisW / 2 - 0.004, baseH * 0.5, -0.06);
  group.add(port1, port2);

  // Center visually at upright pedestal origin
  group.position.set(0, 0.24, 0);

  return {
    group,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

/**
 * Builds an accurate multi-part GL.iNet Beryl AX (GL-MT3000) pocket travel router with dual upright Wi-Fi 6 paddle antennas,
 * physical WireGuard hardware switch, front LED status bar, and rear 2.5G WAN + 1G LAN ports.
 */
function buildBerylRouterModel(
  swatchHex: string,
  storageLabel: string,
  maxAnisotropy: number,
): BuiltHardwareAsset {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const bodyW = 1.68;
  const bodyH = 0.54;
  const bodyD = 1.32;

  const shellMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(swatchHex),
      metalness: 0.42,
      roughness: 0.36,
      clearcoat: 0.25,
    }),
  );
  const accentMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#2B3648',
      metalness: 0.76,
      roughness: 0.28,
    }),
  );

  // 1. Main Chamfered Rectangular Router Body
  const shape = createRoundedRectShape(bodyW, bodyD, 0.12);
  const bodyGeo = track(
    new THREE.ExtrudeGeometry(shape, {
      depth: bodyH - 0.06,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
      curveSegments: 14,
    }),
  );
  bodyGeo.center();
  bodyGeo.rotateX(Math.PI / 2);

  const bodyMesh = new THREE.Mesh(bodyGeo, shellMat);
  bodyMesh.position.y = bodyH / 2;
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  // 2. Top Engraved OpenWrt / Beryl AX Specification Faceplate
  const topTex = track(createRouterTopTexture(storageLabel, maxAnisotropy));
  const topGeo = track(new THREE.PlaneGeometry(bodyW - 0.16, bodyD - 0.16));
  const topMat = track(
    new THREE.MeshStandardMaterial({
      map: topTex,
      roughness: 0.45,
      metalness: 0.18,
    }),
  );
  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.rotation.x = -Math.PI / 2;
  topMesh.position.y = bodyH + 0.005;
  group.add(topMesh);

  // 3. Front Machined Status Bezel + Subtle Cobalt/Cyan WireGuard Indicator Light
  const bezelGeo = track(new THREE.BoxGeometry(bodyW * 0.72, 0.12, 0.03));
  const bezelMesh = new THREE.Mesh(bezelGeo, accentMat);
  bezelMesh.position.set(0, bodyH * 0.5, bodyD / 2 + 0.025);
  group.add(bezelMesh);

  const ledGeo = track(new THREE.BoxGeometry(0.42, 0.032, 0.02));
  const ledMat = track(
    new THREE.MeshStandardMaterial({
      color: '#06B6D4',
      emissive: '#06B6D4',
      emissiveIntensity: 1.6,
      roughness: 0.15,
    }),
  );
  const ledMesh = new THREE.Mesh(ledGeo, ledMat);
  ledMesh.position.set(0, bodyH * 0.5, bodyD / 2 + 0.042);
  group.add(ledMesh);

  // 4. Dual Articulated Upright Flat-Blade Wi-Fi 6 Paddle Antennas (Left & Right Flanks)
  const hingeGeo = track(new THREE.CylinderGeometry(0.075, 0.075, 0.18, 16));
  hingeGeo.rotateZ(Math.PI / 2);

  const bladeShape = createRoundedRectShape(0.24, 1.58, 0.06);
  const bladeGeo = track(
    new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: 10,
    }),
  );
  bladeGeo.center();
  bladeGeo.rotateY(Math.PI / 2);

  [-1, 1].forEach((side) => {
    const hinge = new THREE.Mesh(hingeGeo, accentMat);
    hinge.position.set(side * (bodyW / 2 + 0.06), bodyH * 0.52, -0.22);
    group.add(hinge);

    const blade = new THREE.Mesh(bladeGeo, shellMat);
    blade.position.set(side * (bodyW / 2 + 0.12), bodyH * 0.52 + 0.72, -0.22);
    blade.rotation.z = side * -0.06; // Crisp slight outward stance
    blade.castShadow = true;
    group.add(blade);
  });

  // 5. Right-Side Physical Hardware WireGuard Toggle Switch
  const switchSlotGeo = track(new THREE.BoxGeometry(0.03, 0.12, 0.26));
  const switchSlotMat = track(new THREE.MeshStandardMaterial({ color: '#05080E', roughness: 0.8 }));
  const switchSlot = new THREE.Mesh(switchSlotGeo, switchSlotMat);
  switchSlot.position.set(bodyW / 2 + 0.025, bodyH * 0.5, 0.28);
  group.add(switchSlot);

  const toggleKnobGeo = track(new THREE.BoxGeometry(0.055, 0.09, 0.11));
  const toggleKnobMat = track(
    new THREE.MeshStandardMaterial({
      color: '#3B82F6',
      metalness: 0.5,
      roughness: 0.3,
    }),
  );
  const toggleKnob = new THREE.Mesh(toggleKnobGeo, toggleKnobMat);
  toggleKnob.position.set(bodyW / 2 + 0.04, bodyH * 0.5, 0.23);
  group.add(toggleKnob);

  // 6. Rear Recessed 2.5G WAN + 1G LAN RJ45 Ethernet Ports + USB-C Power
  const rj45Geo = track(new THREE.BoxGeometry(0.24, 0.18, 0.04));
  const portDarkMat = track(new THREE.MeshStandardMaterial({ color: '#04060A', roughness: 0.8 }));
  const wanRingMat = track(new THREE.MeshStandardMaterial({ color: '#2563EB', roughness: 0.3 }));

  const wanFrame = new THREE.Mesh(track(new THREE.BoxGeometry(0.28, 0.22, 0.025)), wanRingMat);
  wanFrame.position.set(-0.42, bodyH * 0.5, -bodyD / 2 - 0.022);
  const wanPort = new THREE.Mesh(rj45Geo, portDarkMat);
  wanPort.position.set(-0.42, bodyH * 0.5, -bodyD / 2 - 0.03);

  const lanPort = new THREE.Mesh(rj45Geo, portDarkMat);
  lanPort.position.set(-0.06, bodyH * 0.5, -bodyD / 2 - 0.03);

  const usb3Port = new THREE.Mesh(track(new THREE.BoxGeometry(0.22, 0.11, 0.04)), wanRingMat);
  usb3Port.position.set(0.28, bodyH * 0.5, -bodyD / 2 - 0.028);

  const usbCPower = new THREE.Mesh(track(new THREE.BoxGeometry(0.15, 0.075, 0.04)), portDarkMat);
  usbCPower.position.set(0.56, bodyH * 0.5, -bodyD / 2 - 0.028);

  group.add(wanFrame, wanPort, lanPort, usb3Port, usbCPower);

  // Ground cleanly on turntable
  group.position.set(0, 0.24, 0);

  return {
    group,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

export function buildHardwareModelById(
  modelId: string,
  swatchHex: string,
  storageLabel: string,
  maxAnisotropy: number,
): BuiltHardwareAsset {
  if (modelId === 'thinkpad-x1') {
    return buildThinkPadModel(swatchHex, storageLabel, maxAnisotropy);
  }
  if (modelId === 'beryl-ax-router') {
    return buildBerylRouterModel(swatchHex, storageLabel, maxAnisotropy);
  }
  if (modelId === 'pixel-9') {
    return buildPixelModel('pixel-9', swatchHex, storageLabel, maxAnisotropy);
  }
  if (modelId === 'pixel-8a') {
    return buildPixelModel('pixel-8a', swatchHex, storageLabel, maxAnisotropy);
  }
  return buildPixelModel('pixel-9-pro', swatchHex, storageLabel, maxAnisotropy);
}
