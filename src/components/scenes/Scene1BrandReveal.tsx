import React from 'react';
import { DeadboltMark } from '../DeadboltMark';
import { easeDeadboltSnap, easeOutCubic, rangeProgress } from '../../video/timeline';

interface Scene1Props {
  time: number;
}

const WORDMARK_FULL = 'DEADBOLT TECH.';

export const Scene1BrandReveal: React.FC<Scene1Props> = ({ time }) => {
  // Local scene time: 0s -> 12s
  const localT = Math.max(0, Math.min(12, time));

  const housingProgress = easeOutCubic(rangeProgress(localT, 0.25, 1.15));
  const boltProgress = easeDeadboltSnap(rangeProgress(localT, 1.1, 2.05));
  const lockImpact = rangeProgress(localT, 1.85, 2.55);
  const lockFlashOpacity = lockImpact > 0 && lockImpact < 1 ? (1 - lockImpact) * 0.55 : 0;

  // Crisp letter-by-letter reveal for "DEADBOLT TECH." from 2.25s to 4.5s
  const typeProgress = rangeProgress(localT, 2.25, 4.45);
  const visibleChars = Math.round(typeProgress * WORDMARK_FULL.length);
  const typedText = WORDMARK_FULL.slice(0, visibleChars);
  const hasPeriod = typedText.endsWith('.');
  const mainLetters = hasPeriod ? typedText.slice(0, -1) : typedText;
  const cursorVisible = localT >= 2.2 && localT < 5.0 && Math.floor(localT * 6) % 2 === 0;

  // Horizontal precision divider rule and subtitle reveal
  const ruleProgress = easeOutCubic(rangeProgress(localT, 4.5, 5.4));
  const subtitleOpacity = easeOutCubic(rangeProgress(localT, 5.1, 6.0));
  const specsOpacity = easeOutCubic(rangeProgress(localT, 6.5, 7.6));

  // Smooth exit fade at end of Scene 1 (11.4s -> 12.0s)
  const exitOpacity = 1 - rangeProgress(localT, 11.4, 12.0);

  return (
    <div
      className="relative w-full h-full bg-[#080C12] forensic-grid overflow-hidden flex flex-col justify-between px-24 py-20"
      style={{ opacity: exitOpacity }}
    >
      {/* Subtle machined vignette & architectural perimeter ticks */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 65% at 46% 50%, rgba(37, 99, 235, 0.08) 0%, rgba(8, 12, 18, 0) 68%)',
        }}
      />

      {/* Top Architectural Ruler Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#243042]/70 pb-5">
        <div className="flex items-center gap-6 font-mono text-[15px] tracking-[0.14em] text-[#8C9BB0]">
          <span className="text-[#DCE3EC] font-semibold">01. BRAND ARCHITECTURE</span>
          <span aria-hidden="true" className="text-[#243042]">|</span>
          <span>MARK: V2-C SLIDING DEADBOLT PIN</span>
        </div>
        <div className="flex items-center gap-6 font-mono text-[15px] tracking-[0.12em] text-[#8C9BB0] tabular-nums">
          <span>AUSTRALIA-WIDE SOVEREIGN LAB</span>
          <span aria-hidden="true" className="text-[#243042]">|</span>
          <span className="text-[#3B82F6]">deadbolttech.com.au</span>
        </div>
      </div>

      {/* Main Centered Lockup Stage */}
      <div className="relative z-10 flex items-center justify-center gap-16 my-auto">
        {/* Left: Milled V2-C Sliding Deadbolt Pin Mark */}
        <div className="relative shrink-0">
          {/* Machined Lock Seam Impact Line when bolt clicks locked */}
          <div
            className="pointer-events-none absolute top-1/2 -right-5 w-16 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#06B6D4] to-transparent"
            style={{
              opacity: lockFlashOpacity,
              transform: `translateY(-50%) scaleX(${0.6 + lockImpact * 1.1})`,
              transformOrigin: 'left center',
            }}
          />
          <DeadboltMark
            size={300}
            housingProgress={housingProgress}
            boltProgress={boltProgress}
            showCallouts
          />
          {/* Subtle CAD axis label below mark */}
          <div
            className="mt-4 flex items-center justify-between gap-6 px-4 font-mono text-[13px] tracking-[0.08em] text-[#8C9BB0] tabular-nums"
            style={{ opacity: housingProgress }}
          >
            <span>TI-6AL-4V HOUSING</span>
            <span className={boltProgress >= 0.96 ? 'text-[#06B6D4] font-semibold' : 'text-[#8C9BB0]'}>
              {boltProgress >= 0.96 ? 'BOLT: LOCKED' : 'BOLT: SLIDING'}
            </span>
          </div>
        </div>

        {/* Right: Tall Barlow Condensed Wordmark + Monospace Subtitle */}
        <div className="flex flex-col min-w-[940px]">
          <div className="h-[176px] flex items-center">
            <h1 className="font-display font-bold uppercase text-[158px] leading-none tracking-[0.04em] text-[#DCE3EC] whitespace-nowrap">
              {mainLetters}
              {hasPeriod && <span className="text-[#3B82F6]">.</span>}
              {cursorVisible && (
                <span className="inline-block w-[6px] h-[126px] ml-2 bg-[#06B6D4] align-middle" />
              )}
            </h1>
          </div>

          {/* Precision Horizontal Rule */}
          <div className="relative w-full h-[2px] bg-[#1E293B] mt-3 mb-7 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4]"
              style={{
                transform: `scaleX(${ruleProgress})`,
                transformOrigin: 'left center',
              }}
            />
          </div>

          {/* Subtitle in JetBrains Mono */}
          <div
            className="flex items-center gap-5 font-mono text-[26px] tracking-[0.02em] text-[#DCE3EC]"
            style={{
              opacity: subtitleOpacity,
              transform: `translateY(${(1 - subtitleOpacity) * 14}px)`,
            }}
          >
            <span>Verifiable Endpoints. Zero Telemetry.</span>
            <span aria-hidden="true" className="text-[#3B82F6]">|</span>
            <span className="text-[#06B6D4]">deadbolttech.com.au</span>
          </div>

          {/* Grounded Descriptor Line */}
          <p
            className="mt-6 font-sans text-[23px] leading-relaxed text-[#8C9BB0] max-w-[820px]"
            style={{
              opacity: specsOpacity,
              transform: `translateY(${(1 - specsOpacity) * 12}px)`,
            }}
          >
            Australia&apos;s digital-first sovereign privacy hardware and zero-access OEM repair laboratory.
          </p>
        </div>
      </div>

      {/* Bottom Quiet Technical Footer */}
      <div
        className="relative z-10 flex items-center justify-between border-t border-[#243042]/70 pt-5 font-mono text-[15px] text-[#8C9BB0]"
        style={{ opacity: specsOpacity }}
      >
        <div className="flex items-center gap-4">
          <span>Sovereign Mail-In Hardware</span>
          <span aria-hidden="true" className="text-[#3B82F6]">·</span>
          <span>Zero-Access OEM Repair</span>
          <span aria-hidden="true" className="text-[#3B82F6]">·</span>
          <span>Open-Source Firmware Verification</span>
        </div>
        <div className="tabular-nums text-[#DCE3EC]">
          1920 × 1080 · 30 FPS MASTER
        </div>
      </div>
    </div>
  );
};
