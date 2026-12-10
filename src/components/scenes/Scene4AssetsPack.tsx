import React from 'react';
import { DeadboltMark } from '../DeadboltMark';
import { QrCodeSvg } from '../QrCodeSvg';
import { easeOutCubic, rangeProgress } from '../../video/timeline';

interface Scene4Props {
  time: number;
}

const SEAL_CODE = 'DBT-AU-20261210-0941';
const VERIFY_URL = `https://deadbolttech.com.au/verify?seal=${SEAL_CODE}`;

export const Scene4AssetsPack: React.FC<Scene4Props> = ({ time }) => {
  // Local time: 0s -> 16s (global 46s -> 62s)
  const localT = Math.max(0, Math.min(16, time - 46));
  const enterOpacity = easeOutCubic(rangeProgress(localT, 0, 0.55));
  const exitOpacity = 1 - rangeProgress(localT, 15.35, 16.0);

  const bannerP = easeOutCubic(rangeProgress(localT, 0.4, 1.4));
  const redditP = easeOutCubic(rangeProgress(localT, 1.4, 2.5));
  const insertCardP = easeOutCubic(rangeProgress(localT, 2.5, 3.7));
  const manifestP = easeOutCubic(rangeProgress(localT, 3.6, 4.9));
  const sealStripP = easeOutCubic(rangeProgress(localT, 5.2, 6.6));

  // Subtle slow studio camera drift over the flatlay
  const driftX = (localT / 16) * -10;
  const driftY = (localT / 16) * -6;

  return (
    <div
      className="relative w-full h-full bg-[#080C12] overflow-hidden flex flex-col justify-between px-16 py-12"
      style={{ opacity: Math.min(enterOpacity, exitOpacity) }}
    >
      {/* Overhead ESD Forensic Workbench Background Photography + Navy-Noir Contrast Scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          transform: `scale(1.04) translate(${driftX}px, ${driftY}px)`,
        }}
      >
        <img
          src="/src/assets/images/forensic_esd_workbench_1796884546792.jpg"
          alt="Overhead dark anti-static forensic ESD workbench surface"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080C12]/85 via-[#080C12]/65 to-[#080C12]/90" />
      </div>

      {/* Top Architectural Header */}
      <div className="relative z-10 flex items-end justify-between border-b border-[#243042] pb-5">
        <div>
          <p className="font-mono text-[15px] tracking-[0.16em] text-[#3B82F6] uppercase">
            04. 51-Item Production Assets Pack &amp; Physical Chain-of-Custody Collateral
          </p>
          <h2 className="mt-1 font-display font-bold uppercase text-[62px] leading-[0.95] text-[#DCE3EC]">
            PHYSICAL KIT &amp; COMMUNITY PROOF SYSTEM
          </h2>
        </div>
        <div className="text-right font-mono text-[14px] text-[#8C9BB0] tabular-nums">
          <div className="text-[#DCE3EC] font-semibold">51 PRODUCTION DELIVERABLES</div>
          <div className="mt-0.5">PRINT-READY CMYK + WEB / YOUTUBE / REDDIT / LEMMY</div>
        </div>
      </div>

      {/* 3D Flatlay & Multi-Panel Collateral Composition */}
      <div className="relative z-10 flex-1 grid grid-cols-12 gap-7 mt-7 items-stretch">
        {/* LEFT COLUMN (5 cols): YouTube Banner + Reddit/Lemmy Proof Card */}
        <div className="col-span-5 flex flex-col gap-6">
          {/* 1. YouTube Teardown & Web Banner */}
          <div
            className="bg-[#141A24] border border-[#243042] rounded-sm p-6 shadow-2xl flex flex-col justify-between"
            style={{
              opacity: bannerP,
              transform: `perspective(1200px) rotateY(4deg) translateY(${(1 - bannerP) * 24}px)`,
            }}
          >
            <div className="flex items-center justify-between font-mono text-[12px] text-[#8C9BB0] mb-4">
              <span>YOUTUBE TEARDOWN BANNER · 2560 × 1440</span>
              <span className="text-[#3B82F6]">ASSET 14 / 51</span>
            </div>

            <div className="bg-[#080C12] border border-[#243042] p-6 rounded-sm forensic-grid-fine">
              <div className="flex items-center gap-4 mb-4">
                <DeadboltMark size={44} boltProgress={1} housingProgress={1} />
                <span className="font-display font-bold uppercase text-[28px] tracking-[0.04em] text-[#DCE3EC]">
                  DEADBOLT TECH<span className="text-[#3B82F6]">.</span>
                </span>
              </div>
              <div className="font-display font-bold uppercase text-[42px] leading-[0.98] text-[#DCE3EC]">
                ZERO-ACCESS PIXEL REPAIR — <span className="text-[#06B6D4]">NO PASSCODE NEEDED</span>
              </div>
              <div className="mt-4 pt-3 border-t border-[#243042] flex items-center justify-between font-mono text-[13px] text-[#8C9BB0]">
                <span>OEM OLED + BATTERY BENCH TEARDOWN</span>
                <span className="text-[#DCE3EC]">deadbolttech.com.au</span>
              </div>
            </div>
          </div>

          {/* 2. Reddit / Lemmy Verified-Boot Proof Card */}
          <div
            className="flex-1 bg-[#141A24] border border-[#243042] rounded-sm p-6 shadow-2xl flex flex-col justify-between"
            style={{
              opacity: redditP,
              transform: `perspective(1200px) rotateY(3deg) translateY(${(1 - redditP) * 24}px)`,
            }}
          >
            <div className="flex items-center justify-between font-mono text-[12px] text-[#8C9BB0]">
              <span>REDDIT / LEMMY PROOF CARD · r/GrapheneOS · !privacy@lemmy.world</span>
              <span className="text-[#10B981] font-semibold">VERIFIED BOOT: PASS</span>
            </div>

            <div className="my-4 bg-[#080C12] border border-[#243042] p-5 rounded-sm font-mono text-[14px]">
              <div className="flex items-center justify-between text-[#8C9BB0] text-[12px] mb-2">
                <span>TITAN M2 HARDWARE ATTESTATION DIGEST</span>
                <span className="text-[#06B6D4]">RELOCKED</span>
              </div>
              <div className="text-[#DCE3EC] tracking-[0.02em] leading-relaxed">
                SHA-256: 0F9A 9CC8 AC7A 16C3 BD86 52AC 859B 6E11
              </div>
              <div className="mt-3 flex items-center justify-between text-[13px] pt-3 border-t border-[#243042]">
                <span className="text-[#8C9BB0]">BOOTLOADER STATE: LOCKED (YELLOW KEY)</span>
                <span className="text-[#10B981] font-semibold">PASS</span>
              </div>
            </div>

            <div className="font-sans text-[15px] text-[#8C9BB0]">
              Community-verifiable hardware hash cards designed for transparent peer audit.
            </div>
          </div>
        </div>

        {/* CENTER COLUMN (3 cols): Print-Ready A6 Tamper-Seal Insert Card */}
        <div className="col-span-3 flex flex-col justify-between">
          <div
            className="flex-1 bg-[#111722] border border-[#334155] rounded-sm p-7 shadow-2xl flex flex-col justify-between"
            style={{
              opacity: insertCardP,
              transform: `perspective(1200px) rotate(-1.5deg) translateY(${(1 - insertCardP) * 28}px)`,
            }}
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[12px] text-[#8C9BB0] border-b border-[#243042] pb-3">
                <span>A6 PRINT INSERT</span>
                <span>105 × 148 mm</span>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <DeadboltMark size={40} boltProgress={1} housingProgress={1} />
                <div>
                  <div className="font-display font-bold uppercase text-[26px] leading-none text-[#DCE3EC]">
                    DEADBOLT TECH<span className="text-[#3B82F6]">.</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#06B6D4] mt-1">
                    TAMPER-EVIDENT CUSTODY CARD
                  </div>
                </div>
              </div>

              <h3 className="mt-6 font-display font-bold uppercase text-[34px] leading-tight text-[#DCE3EC]">
                INSPECT SEAL BEFORE BREAKING.
              </h3>

              <ol className="mt-5 space-y-3.5 font-sans text-[15px] text-[#8C9BB0]">
                <li className="flex gap-3">
                  <span className="font-mono text-[#3B82F6] font-semibold">01.</span>
                  <span>Confirm void-evident strip shows zero lifted checkerboard pattern.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[#3B82F6] font-semibold">02.</span>
                  <span>Match serialized code against your order email and A5 manifest.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[#3B82F6] font-semibold">03.</span>
                  <span>Scan QR to verify bench dispatch hash at deadbolttech.com.au/verify.</span>
                </li>
              </ol>
            </div>

            <div className="mt-6 pt-4 border-t border-[#243042] flex items-center justify-between font-mono text-[12px]">
              <span className="text-[#DCE3EC]">{SEAL_CODE}</span>
              <span className="text-[#8C9BB0]">350 GSM MATTE</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (4 cols): A5 Chain-of-Custody Manifest */}
        <div className="col-span-4 flex flex-col">
          <div
            className="flex-1 bg-[#141A24] border border-[#243042] rounded-sm p-7 shadow-2xl flex flex-col justify-between"
            style={{
              opacity: manifestP,
              transform: `perspective(1200px) rotateY(-4deg) translateY(${(1 - manifestP) * 28}px)`,
            }}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#243042] pb-4">
                <div>
                  <div className="font-mono text-[12px] text-[#06B6D4] uppercase">
                    A5 CHAIN-OF-CUSTODY MANIFEST · 148 × 210 mm
                  </div>
                  <div className="font-display font-bold uppercase text-[32px] text-[#DCE3EC] mt-0.5">
                    FORENSIC BENCH DISPATCH LOG
                  </div>
                </div>
                <QrCodeSvg value={VERIFY_URL} size={58} fgColor="#080C12" bgColor="#DCE3EC" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 font-mono text-[13px] bg-[#080C12] border border-[#243042] p-4 rounded-sm">
                <div>
                  <span className="text-[#8C9BB0]">SEAL ID: </span>
                  <span className="text-[#DCE3EC]">{SEAL_CODE}</span>
                </div>
                <div>
                  <span className="text-[#8C9BB0]">DEVICE: </span>
                  <span className="text-[#DCE3EC]">PIXEL 9 PRO</span>
                </div>
                <div>
                  <span className="text-[#8C9BB0]">PASSCODE: </span>
                  <span className="text-[#06B6D4]">NOT COLLECTED</span>
                </div>
                <div>
                  <span className="text-[#8C9BB0]">WARRANTY: </span>
                  <span className="text-[#DCE3EC]">24 MO ACL</span>
                </div>
              </div>

              {/* 40-Point QA Inspection Extract */}
              <div className="mt-5 space-y-2.5 font-mono text-[14px]">
                {[
                  ['01. Titan M2 Bootloader Relocked', 'PASS'],
                  ['02. GrapheneOS Release SHA-256 Match', 'PASS'],
                  ['03. OEM Display / Touch Calibration', 'PASS'],
                  ['04. Faraday Pouch RF Attenuation Check', 'PASS'],
                  ['05. Void-Evident Seal Applied & Logged', 'PASS'],
                ].map(([label, status]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between py-2 border-b border-[#243042]/70"
                  >
                    <span className="text-[#DCE3EC]">{label}</span>
                    <span className="text-[#10B981] font-semibold">{status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[12px] text-[#8C9BB0]">
              <span>BENCH TECH SIGN-OFF: DBT-LAB-02</span>
              <span className="text-[#DCE3EC]">AUSPOST EXPRESS VERIFIED</span>
            </div>
          </div>
        </div>
      </div>

      {/* FOREGROUND HERO ELEMENT: 85×22mm Serialized Void-Evident Security Seal Strip */}
      <div
        className="relative z-20 mt-6 bg-gradient-to-r from-[#16202F] via-[#1C283B] to-[#141A24] border-2 border-[#3B82F6]/70 rounded-sm px-8 py-4 flex items-center justify-between shadow-2xl"
        style={{
          opacity: sealStripP,
          transform: `translateY(${(1 - sealStripP) * 20}px)`,
        }}
      >
        {/* Left: Metallic Void Pattern & Brand Mark */}
        <div className="flex items-center gap-6">
          <DeadboltMark size={52} boltProgress={1} housingProgress={1} />
          <div>
            <div className="font-mono text-[12px] tracking-[0.2em] text-[#06B6D4] uppercase">
              85 × 22 mm SERIALIZED VOID-EVIDENT SECURITY SEAL STRIP
            </div>
            <div className="font-display font-bold uppercase text-[32px] leading-tight text-[#DCE3EC] tracking-[0.04em]">
              DEADBOLT TECH<span className="text-[#3B82F6]">.</span>{' '}
              <span className="text-[#8C9BB0] font-normal text-[24px] ml-2">
                VOID IF LIFTED · DO NOT ACCEPT IF BROKEN
              </span>
            </div>
          </div>
        </div>

        {/* Center-Right: Serial Code & Verification Endpoint */}
        <div className="flex items-center gap-8">
          <div className="text-right font-mono">
            <div className="text-[12px] tracking-[0.16em] text-[#8C9BB0]">SERIALIZED SEAL CODE</div>
            <div className="text-[28px] font-bold text-[#06B6D4] tracking-[0.06em] tabular-nums">
              {SEAL_CODE}
            </div>
            <div className="text-[13px] text-[#DCE3EC]">deadbolttech.com.au/verify</div>
          </div>

          {/* Crisp Scannable QR Matrix */}
          <div className="p-2 bg-[#DCE3EC] rounded-sm shrink-0">
            <QrCodeSvg value={VERIFY_URL} size={74} fgColor="#080C12" bgColor="#DCE3EC" />
          </div>
        </div>
      </div>
    </div>
  );
};
