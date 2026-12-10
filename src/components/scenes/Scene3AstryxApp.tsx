import React from 'react';
import { Shield, Laptop, Wrench, Layers, Check, Lock, Cpu, Wifi } from 'lucide-react';
import { DeadboltMark } from '../DeadboltMark';
import { easeOutCubic, getPillarAtTime, rangeProgress, SCENE_3_PILLARS } from '../../video/timeline';

interface Scene3Props {
  time: number;
  onSeek?: (seconds: number) => void;
}

const PIXEL_GRADES = [
  {
    grade: 'Open-Box',
    model: 'Pixel 9 Pro · 256 GB',
    battery: '100% OEM Health',
    price: '$1,249 AUD',
    notes: 'Factory flawless chassis, GrapheneOS pre-flashed & relocked',
  },
  {
    grade: 'A-Grade',
    model: 'Pixel 9 · 128 GB',
    battery: '96% OEM Health',
    price: '$899 AUD',
    notes: '40-Point QA certified, zero screen blemishes, Faraday pouch included',
  },
  {
    grade: 'B-Grade',
    model: 'Pixel 8a · 128 GB',
    battery: '91% OEM Health',
    price: '$649 AUD',
    notes: 'Minor frame wear, full Titan M2 Verified Boot & 12-mo ACL warranty',
  },
];

const ASTRYX_TOKENS = [
  { name: 'Navy-Noir Canvas', token: '--db-canvas', hex: '#080C12' },
  { name: 'Graphite Surface', token: '--db-surface', hex: '#141A24' },
  { name: 'Cold Titanium Ink', token: '--db-ink', hex: '#DCE3EC' },
  { name: 'Forensic Cobalt', token: '--db-accent', hex: '#2563EB' },
  { name: 'Electric Cyan', token: '--db-signal', hex: '#06B6D4' },
  { name: 'Signal Emerald (Pass Only)', token: '--db-verified', hex: '#10B981' },
];

export const Scene3AstryxApp: React.FC<Scene3Props> = ({ time, onSeek }) => {
  // Global 26s -> 46s (20 seconds across 4 pillars of 5s each)
  const localT = Math.max(0, Math.min(20, time - 26));
  const enterOpacity = easeOutCubic(rangeProgress(localT, 0, 0.5));
  const exitOpacity = 1 - rangeProgress(localT, 19.4, 20.0);

  const activePillar = getPillarAtTime(time);
  const pillarLocalT = Math.max(0, time - activePillar.start);
  const panelEnter = easeOutCubic(rangeProgress(pillarLocalT, 0, 0.45));

  // Pillar 1 live auto-switching across storage/grade + YubiKey/Faraday add-ons (v2)
  const activeGradeIdx = pillarLocalT < 1.5 ? 0 : pillarLocalT < 3.1 ? 1 : 2;
  const activePixel = PIXEL_GRADES[activeGradeIdx];
  const yubikeyAdded = pillarLocalT >= 1.8;
  const faradayAdded = pillarLocalT >= 2.8;
  const liveConfigTotalAud =
    (activeGradeIdx === 0 ? 1249 : activeGradeIdx === 1 ? 899 : 649) +
    (yubikeyAdded ? 95 : 0) +
    (faradayAdded ? 59 : 0);

  // Pillar 2 live toggle between BYO Mail-In Laptop Hardening (0) and Pre-Hardened Routers (1)
  const isRouterMode = pillarLocalT >= 2.55;

  // Pillar 3 progressive checkbox completion
  const check1 = pillarLocalT >= 0.7;
  const check2 = pillarLocalT >= 1.7;
  const check3 = pillarLocalT >= 2.7;

  // Pillar 4 smooth scroll offset for Astryx Style Guide & SHA-256 hash guide
  const scrollOffset = easeOutCubic(rangeProgress(pillarLocalT, 0.8, 4.4)) * 120;

  return (
    <div
      className="relative w-full h-full bg-[#080C12] forensic-grid overflow-hidden flex flex-col justify-between px-16 py-12"
      style={{ opacity: Math.min(enterOpacity, exitOpacity) }}
    >
      {/* Top Scene Context Strip */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-5">
          <span className="font-mono text-[15px] font-semibold tracking-[0.15em] text-[#3B82F6]">
            03. FOUR SOVEREIGN PILLARS
          </span>
          <span aria-hidden="true" className="text-[#243042]">|</span>
          <span className="font-mono text-[15px] text-[#8C9BB0]">
            React 19 + Meta Astryx 0.7.20 Production Web Application
          </span>
        </div>
        <div className="font-mono text-[15px] text-[#DCE3EC] tabular-nums">
          PILLAR 0{activePillar.index + 1} / 04 · {activePillar.label.toUpperCase()}
        </div>
      </div>

      {/* Desktop Astryx Web App Browser Frame */}
      <div className="flex-1 bg-[#0C111A] border border-[#243042] rounded-md overflow-hidden flex flex-col shadow-2xl">
        {/* Minimal Browser Bar */}
        <div className="h-12 bg-[#141A24] border-b border-[#243042] px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-[#243042]" />
            <span className="w-3 h-3 rounded-full bg-[#243042]" />
            <span className="w-3 h-3 rounded-full bg-[#243042]" />
          </div>
          <div className="flex items-center gap-2.5 px-5 py-1 bg-[#080C12] border border-[#243042] rounded-sm font-mono text-[14px] text-[#DCE3EC]">
            <Lock className="w-3.5 h-3.5 text-[#10B981]" />
            <span>https://deadbolttech.com.au/{activePillar.id}</span>
          </div>
          <div className="font-mono text-[13px] text-[#8C9BB0]">
            ASTRYX 0.7.20 · FORENSIC COBALT
          </div>
        </div>

        {/* App Top Navigation (Strict 3-Zone Contract) */}
        <div className="h-16 bg-[#080C12] border-b border-[#243042] px-9 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <DeadboltMark size={30} boltProgress={1} housingProgress={1} />
            <span className="font-display font-bold uppercase text-[28px] tracking-[0.04em] text-[#DCE3EC] whitespace-nowrap">
              DEADBOLT TECH<span className="text-[#3B82F6]">.</span>
            </span>
          </div>

          {/* Zone 2: 4 Pillar Tabs */}
          <div className="flex items-center gap-2">
            {SCENE_3_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => onSeek?.(pillar.start + 0.6)}
                  className={`px-4 py-2 text-[15px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#8C9BB0] hover:text-[#DCE3EC] hover:bg-[#141A24]'
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
          </div>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <span className="px-4 py-2 text-[14px] font-mono font-semibold text-[#DCE3EC] bg-[#141A24] border border-[#3B82F6]/60 rounded-sm whitespace-nowrap">
              Book Mail-In Kit
            </span>
          </div>
        </div>

        {/* Active Pillar Viewport */}
        <div
          className="flex-1 p-10 bg-[#080C12] overflow-hidden"
          style={{
            opacity: panelEnter,
            transform: `translateY(${(1 - panelEnter) * 14}px)`,
          }}
        >
          {/* PILLAR 1: ENCRYPTED PIXELS */}
          {activePillar.id === 'pixels' && (
            <div className="grid grid-cols-12 gap-10 h-full items-stretch">
              {/* Left: Studio Pixel Photo + Cryptographic Spec */}
              <div className="col-span-5 bg-[#141A24] border border-[#243042] rounded-sm overflow-hidden flex flex-col">
                <div className="relative flex-1 bg-[#0B1018] overflow-hidden">
                  <img
                    src="/src/assets/images/pixel_hardware_studio_1796884548614.jpg"
                    alt="Matte obsidian Google Pixel smartphone running GrapheneOS on dark brushed slate"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141A24] via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between">
                    <span className="font-mono text-[14px] text-[#DCE3EC] bg-[#080C12]/90 border border-[#243042] px-3 py-1.5">
                      GRAPHENEOS · TITAN M2
                    </span>
                    <span className="font-mono text-[14px] font-semibold text-[#10B981] bg-[#080C12]/90 border border-[#10B981]/50 px-3 py-1.5">
                      VERIFIED BOOT: PASS
                    </span>
                  </div>
                </div>
                <div className="p-6 border-t border-[#243042] grid grid-cols-2 gap-4 font-mono text-[14px]">
                  <div>
                    <div className="text-[#8C9BB0]">SHIELDING</div>
                    <div className="text-[#DCE3EC] mt-1">Faraday Pouch Included</div>
                  </div>
                  <div>
                    <div className="text-[#8C9BB0]">AU COMPATIBILITY</div>
                    <div className="text-[#06B6D4] mt-1">Sandboxed Banking &amp; myGov</div>
                  </div>
                </div>
              </div>

              {/* Right: Interactive Grade Switcher Catalog */}
              <div className="col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 font-mono text-[14px] text-[#3B82F6] uppercase tracking-[0.14em]">
                    <Shield className="w-4 h-4" />
                    <span>Pillar 01 · Sovereign Mobile Hardware</span>
                  </div>
                  <h3 className="mt-2 font-display font-bold uppercase text-[56px] leading-none text-[#DCE3EC]">
                    ENCRYPTED GOOGLE PIXELS
                  </h3>
                  <p className="mt-3 font-sans text-[19px] text-[#8C9BB0] max-w-[780px]">
                    Hardware-verified GrapheneOS endpoints with relocked bootloaders, zero telemetry, and transparent 40-point circular grading.
                  </p>

                  {/* Segmented Grade Switcher */}
                  <div className="mt-7 grid grid-cols-3 gap-4">
                    {PIXEL_GRADES.map((item, i) => {
                      const selected = i === activeGradeIdx;
                      return (
                        <div
                          key={item.grade}
                          className={`p-5 rounded-sm border transition-all ${
                            selected
                              ? 'bg-[#1A2436] border-[#3B82F6]'
                              : 'bg-[#141A24] border-[#243042] opacity-75'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display font-bold uppercase text-[28px] text-[#DCE3EC]">
                              {item.grade}
                            </span>
                            <span className="font-mono text-[13px] text-[#06B6D4]">{item.battery}</span>
                          </div>
                          <div className="mt-2 font-mono text-[22px] font-bold text-[#DCE3EC] tabular-nums">
                            {item.price}
                          </div>
                          <div className="mt-1 font-sans text-[14px] text-[#8C9BB0]">{item.model}</div>
                        </div>
                      );
                    })}
                  </div>
                  {/* Interactive Storage, Color & Security Add-On Strip (v2) */}
                  <div className="mt-5 grid grid-cols-3 gap-4 font-mono text-[14px]">
                    <div className="bg-[#141A24] border border-[#243042] px-4 py-3 rounded-sm flex items-center justify-between">
                      <span className="text-[#8C9BB0]">FINISH</span>
                      <span className="flex items-center gap-2 text-[#DCE3EC]">
                        <span className="w-3.5 h-3.5 rounded-sm bg-[#4E5855] border border-[#DCE3EC]/30" />
                        Hazel Slate
                      </span>
                    </div>
                    <div
                      className={`px-4 py-3 rounded-sm border flex items-center justify-between ${
                        yubikeyAdded
                          ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                          : 'bg-[#141A24] border-[#243042] text-[#8C9BB0]'
                      }`}
                    >
                      <span>YubiKey 5C NFC</span>
                      <span className="text-[#06B6D4]">+$95</span>
                    </div>
                    <div
                      className={`px-4 py-3 rounded-sm border flex items-center justify-between ${
                        faradayAdded
                          ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                          : 'bg-[#141A24] border-[#243042] text-[#8C9BB0]'
                      }`}
                    >
                      <span>Faraday Pouch</span>
                      <span className="text-[#06B6D4]">+$59</span>
                    </div>
                  </div>
                </div>

                {/* Selected Spec Breakdown with Real-Time AUD Total */}
                <div className="bg-[#141A24] border border-[#243042] p-6 rounded-sm flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[14px] text-[#06B6D4] uppercase">
                      Live v2 Configurator · {activePixel.grade} ({activePixel.model})
                    </div>
                    <div className="mt-1.5 font-sans text-[18px] text-[#DCE3EC]">{activePixel.notes}</div>
                  </div>
                  <div className="text-right font-mono shrink-0 pl-6">
                    <div className="text-[32px] font-bold text-[#DCE3EC] tabular-nums">
                      ${liveConfigTotalAud.toLocaleString('en-AU')} AUD
                    </div>
                    <div className="text-[13px] text-[#8C9BB0]">Inc. GST · PayID $0 Surcharge</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PILLAR 2: LAPTOP & NETWORK HARDENING */}
          {activePillar.id === 'hardening' && (
            <div className="grid grid-cols-12 gap-10 h-full items-stretch">
              <div className="col-span-5 bg-[#141A24] border border-[#243042] rounded-sm overflow-hidden flex flex-col">
                <div className="relative flex-1 bg-[#0B1018] overflow-hidden">
                  <img
                    src="/src/assets/images/thinkpad_router_studio_1796884547742.jpg"
                    alt="Matte black ThinkPad laptop alongside dual-antenna travel router and USB-C security key"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141A24] via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between font-mono text-[13px]">
                    <span className="bg-[#080C12]/90 border border-[#243042] px-3 py-1.5 text-[#DCE3EC]">
                      {isRouterMode ? 'GL.iNet / OPENWRT / OPNSENSE' : 'THINKPAD BYO / REFURBISHED'}
                    </span>
                    <span className="bg-[#080C12]/90 border border-[#10B981]/50 px-3 py-1.5 text-[#10B981] font-semibold">
                      TPM 2.0 SEAL: PASS
                    </span>
                  </div>
                </div>
                <div className="p-6 border-t border-[#243042] flex items-center justify-between font-mono text-[14px]">
                  <span className="text-[#8C9BB0]">HARDWARE KEY PAIRING</span>
                  <span className="text-[#DCE3EC]">YubiKey 5C NFC · FIDO2 + LUKS2</span>
                </div>
              </div>

              <div className="col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 font-mono text-[14px] text-[#3B82F6] uppercase tracking-[0.14em]">
                    {isRouterMode ? <Wifi className="w-4 h-4" /> : <Laptop className="w-4 h-4" />}
                    <span>Pillar 02 · Endpoint &amp; Edge Hardening</span>
                  </div>
                  <h3 className="mt-2 font-display font-bold uppercase text-[56px] leading-none text-[#DCE3EC]">
                    LAPTOP &amp; NETWORK HARDENING
                  </h3>

                  {/* Mode Switcher */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div
                      className={`p-5 rounded-sm border ${
                        !isRouterMode
                          ? 'bg-[#1A2436] border-[#3B82F6]'
                          : 'bg-[#141A24] border-[#243042] opacity-70'
                      }`}
                    >
                      <div className="font-mono text-[13px] text-[#06B6D4]">MODE A · MAIL-IN LAB</div>
                      <div className="font-display font-bold uppercase text-[30px] text-[#DCE3EC] mt-1">
                        BYO Laptop Hardening
                      </div>
                      <div className="font-mono text-[16px] text-[#DCE3EC] mt-1 tabular-nums">$290 AUD</div>
                    </div>
                    <div
                      className={`p-5 rounded-sm border ${
                        isRouterMode
                          ? 'bg-[#1A2436] border-[#06B6D4]'
                          : 'bg-[#141A24] border-[#243042] opacity-70'
                      }`}
                    >
                      <div className="font-mono text-[13px] text-[#06B6D4]">MODE B · PRE-HARDENED</div>
                      <div className="font-display font-bold uppercase text-[30px] text-[#DCE3EC] mt-1">
                        WireGuard + VLAN Routers
                      </div>
                      <div className="font-mono text-[16px] text-[#DCE3EC] mt-1 tabular-nums">$349 – $690 AUD</div>
                    </div>
                  </div>

                  {/* Active Spec Matrix */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    {(isRouterMode
                      ? [
                          { k: 'Hardware Targets', v: 'GL.iNet Beryl AX · OpenWrt · OPNsense' },
                          { k: 'VPN Architecture', v: 'Kernel WireGuard Kill-Switch Default' },
                          { k: 'Network Isolation', v: 'Tagged Work / IoT / Guest VLANs' },
                          { k: 'DNS Transport', v: 'Encrypted DoT / Unbound Recursive' },
                        ]
                      : [
                          { k: 'Disk Encryption', v: 'LUKS2 Argon2id + Detached Header Option' },
                          { k: 'Hardware Root', v: 'TPM 2.0 PCR Binding + Secure Boot' },
                          { k: 'Firmware Lock', v: 'UEFI Supervisor Lock & DMA Mitigation' },
                          { k: 'Token Auth', v: 'YubiKey 5 Challenge-Response Unlock' },
                        ]
                    ).map((spec) => (
                      <div key={spec.k} className="bg-[#141A24] border border-[#243042] p-4 rounded-sm">
                        <div className="font-mono text-[13px] text-[#8C9BB0] uppercase">{spec.k}</div>
                        <div className="mt-1 font-sans text-[17px] font-medium text-[#DCE3EC]">{spec.v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#141A24] border border-[#243042] px-6 py-4 rounded-sm flex items-center justify-between font-mono text-[15px]">
                  <span className="text-[#8C9BB0]">
                    {isRouterMode
                      ? 'Shipped pre-tested with signed OpenWrt / OPNsense checksum manifest'
                      : 'Includes signed UEFI configuration report & recovery key printout'}
                  </span>
                  <span className="text-[#10B981] font-semibold">AUDIT: PASS</span>
                </div>
              </div>
            </div>
          )}

          {/* PILLAR 3: ZERO-ACCESS REPAIR WIZARD */}
          {activePillar.id === 'repair' && (
            <div className="grid grid-cols-12 gap-10 h-full items-stretch">
              <div className="col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 font-mono text-[14px] text-[#3B82F6] uppercase tracking-[0.14em]">
                    <Wrench className="w-4 h-4" />
                    <span>Pillar 03 · 3-Step Zero-Access Repair Wizard</span>
                  </div>
                  <h3 className="mt-2 font-display font-bold uppercase text-[56px] leading-none text-[#DCE3EC]">
                    YOUR PIN STAYS YOURS.
                  </h3>

                  {/* 3-Step Indicator Bar */}
                  <div className="mt-6 grid grid-cols-3 gap-4 font-mono text-[14px]">
                    <div className="bg-[#141A24] border border-[#243042] px-4 py-3 text-[#8C9BB0]">
                      01. OEM Part Selection
                    </div>
                    <div className="bg-[#1A2436] border border-[#3B82F6] px-4 py-3 text-[#DCE3EC] font-semibold">
                      02. Zero-Access Repair Mode
                    </div>
                    <div className="bg-[#141A24] border border-[#243042] px-4 py-3 text-[#8C9BB0]">
                      03. AusPost Express Kit
                    </div>
                  </div>

                  {/* Interactive-Style Repair Mode Checkboxes */}
                  <div className="mt-6 space-y-4">
                    {[
                      {
                        checked: check1,
                        title: 'Android Repair Mode / GrapheneOS Secondary Profile',
                        desc: 'Isolates personal storage partition during display & battery calibration.',
                      },
                      {
                        checked: check2,
                        title: 'Apple Repair State / Find My Protection Ready',
                        desc: 'Zero device passcode requested on intake form or bench manifest.',
                      },
                      {
                        checked: check3,
                        title: 'Serialized Void-Evident Seal Kit Requested',
                        desc: 'Tamper-evident AusPost return pouch logged under DBT-AU-20261210-0941.',
                      },
                    ].map((row) => (
                      <div
                        key={row.title}
                        className={`p-5 rounded-sm border flex items-start gap-4 transition-colors ${
                          row.checked
                            ? 'bg-[#141A24] border-[#3B82F6]/70'
                            : 'bg-[#0E141E] border-[#243042]'
                        }`}
                      >
                        <div
                          className={`mt-0.5 w-6 h-6 rounded-sm border flex items-center justify-center shrink-0 ${
                            row.checked
                              ? 'bg-[#2563EB] border-[#3B82F6] text-white'
                              : 'bg-[#080C12] border-[#475569]'
                          }`}
                        >
                          {row.checked && <Check className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="font-sans text-[19px] font-semibold text-[#DCE3EC]">{row.title}</div>
                          <div className="font-sans text-[15px] text-[#8C9BB0] mt-0.5">{row.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Instant AUD Pricing Summary */}
              <div className="col-span-5 bg-[#141A24] border border-[#243042] p-8 rounded-sm flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[14px] text-[#06B6D4] uppercase tracking-[0.14em]">
                    Instant AUD Estimate · Pixel 8 Pro
                  </div>
                  <div className="mt-5 space-y-4 font-mono text-[17px]">
                    <div className="flex items-center justify-between pb-4 border-b border-[#243042]">
                      <span className="text-[#DCE3EC]">OEM LTPO OLED Display Assembly</span>
                      <span className="text-[#DCE3EC] font-semibold tabular-nums">$329.00</span>
                    </div>
                    <div className="flex items-center justify-between pb-4 border-b border-[#243042]">
                      <span className="text-[#DCE3EC]">Genuine Battery Cell + Adhesive Seal</span>
                      <span className="text-[#DCE3EC] font-semibold tabular-nums">$119.00</span>
                    </div>
                    <div className="flex items-center justify-between pb-4 border-b border-[#243042]">
                      <span className="text-[#8C9BB0]">2-Way AusPost Express + Void Seals</span>
                      <span className="text-[#06B6D4] font-semibold tabular-nums">$0.00</span>
                    </div>
                    <div className="flex items-center justify-between pb-4 border-b border-[#243042]">
                      <span className="text-[#8C9BB0]">Passcode / PIN Custody Required</span>
                      <span className="text-[#10B981] font-semibold">NONE · PASS</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-5">
                    <span className="font-mono text-[15px] text-[#8C9BB0] uppercase">Total (Inc. GST)</span>
                    <span className="font-mono text-[42px] font-bold text-[#DCE3EC] tabular-nums">
                      $448 AUD
                    </span>
                  </div>
                  <div className="w-full py-4 bg-[#2563EB] text-center font-mono text-[16px] font-semibold text-white rounded-sm">
                    DISPATCH MAIL-IN KIT · PAYID $0 SURCHARGE
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PILLAR 4: TRUST & LIVE ASTRYX STYLE GUIDE */}
          {activePillar.id === 'trust' && (
            <div className="grid grid-cols-12 gap-10 h-full items-stretch">
              <div className="col-span-6 flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="flex items-center gap-3 font-mono text-[14px] text-[#3B82F6] uppercase tracking-[0.14em]">
                    <Layers className="w-4 h-4" />
                    <span>Pillar 04 · Live Astryx 0.7.20 Design System</span>
                  </div>
                  <h3 className="mt-2 font-display font-bold uppercase text-[54px] leading-none text-[#DCE3EC]">
                    FORENSIC COBALT TOKENS
                  </h3>
                </div>

                <div
                  className="mt-6 grid grid-cols-2 gap-4"
                  style={{ transform: `translateY(${-scrollOffset * 0.25}px)` }}
                >
                  {ASTRYX_TOKENS.map((t) => (
                    <div
                      key={t.token}
                      className="bg-[#141A24] border border-[#243042] p-4 rounded-sm flex items-center gap-4"
                    >
                      <div
                        className="w-12 h-12 rounded-sm border border-[#DCE3EC]/20 shrink-0"
                        style={{ backgroundColor: t.hex }}
                      />
                      <div className="min-w-0">
                        <div className="font-sans text-[15px] font-semibold text-[#DCE3EC] truncate">
                          {t.name}
                        </div>
                        <div className="font-mono text-[13px] text-[#8C9BB0] mt-0.5">
                          {t.hex} · {t.token}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Live Serialized Seal Portal & Verified Boot SHA-256 Guide */}
              <div className="col-span-6 bg-[#141A24] border border-[#243042] p-8 rounded-sm flex flex-col justify-between overflow-hidden">
                <div style={{ transform: `translateY(${-scrollOffset * 0.25}px)` }}>
                  <div className="flex items-center justify-between border-b border-[#243042] pb-4">
                    <div className="flex items-center gap-2.5 font-mono text-[15px] text-[#DCE3EC] font-semibold">
                      <Cpu className="w-4 h-4 text-[#06B6D4]" />
                      <span>LIVE SEAL PORTAL · DBT-AU-20261210-0941</span>
                    </div>
                    <span className="font-mono text-[13px] font-semibold text-[#10B981]">
                      40/40 QA · PASS
                    </span>
                  </div>

                  <p className="mt-4 font-sans text-[17px] text-[#8C9BB0] leading-relaxed">
                    Customers verify their serialized seal code online to inspect live AusPost custody, 40-point QA grades, zero-access bench logs, and Titan M2 SHA-256 digests.
                  </p>

                  <div className="mt-4 bg-[#080C12] border border-[#243042] p-5 rounded-sm font-mono text-[14px] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[#8C9BB0]">STAGE 05 · VERIFIED RETURN DISPATCHED</span>
                      <span className="text-[#06B6D4]">AP-EXP-33X9-8841-AU</span>
                    </div>
                    <div className="text-[#06B6D4] break-all leading-relaxed">
                      SHA-256: 0F:9A:9C:C8:AC:7A:16:C3:BD:86:52:AC:85:9B:6E:11:B3:72:7D:D6
                    </div>
                    <div className="pt-3 border-t border-[#243042] flex items-center justify-between">
                      <span className="text-[#8C9BB0]">PASSCODE CUSTODY: ZERO ACCESS</span>
                      <span className="text-[#10B981] font-semibold">VERIFIED BOOT: PASS</span>
                    </div>
                  </div>

                  <div className="mt-4 bg-[#080C12] border border-[#243042] p-4 rounded-sm font-mono text-[13px] flex items-center justify-between">
                    <span className="text-[#DCE3EC]">BENCH SIGN-OFF: DBT-LAB-02 · PIXEL 9 PRO</span>
                    <span className="text-[#10B981] font-semibold">A+ GRADE</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
