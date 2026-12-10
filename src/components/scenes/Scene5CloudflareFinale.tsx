import React from 'react';
import { Globe, Terminal, CreditCard, Landmark, ShieldCheck } from 'lucide-react';
import { DeadboltMark } from '../DeadboltMark';
import { easeDeadboltSnap, easeOutCubic, rangeProgress } from '../../video/timeline';

interface Scene5Props {
  time: number;
}

const STACK_NODES = [
  {
    code: 'LAYER 01',
    title: 'Cloudflare Pages',
    metric: '$0/mo',
    desc: 'Global edge CDN hosting the React 19 + Astryx static production bundle with zero origin server attack surface.',
    icon: Globe,
  },
  {
    code: 'LAYER 02',
    title: 'Cloudflare Workers',
    metric: '/api/intake',
    desc: 'Stateless edge endpoints for intake dispatch, seal validation, and zero-telemetry order routing.',
    icon: Terminal,
  },
  {
    code: 'LAYER 03',
    title: 'Stripe Payment Links',
    metric: 'Zero PCI Scope',
    desc: 'Hosted cryptographic checkout links — card credentials never touch Deadbolt Tech infrastructure.',
    icon: CreditCard,
  },
  {
    code: 'LAYER 04',
    title: 'PayID Australia',
    metric: '$0 Surcharge',
    desc: 'Instant Osko NPP bank settlement across Australia with zero card processing fee passed to buyers.',
    icon: Landmark,
  },
];

export const Scene5CloudflareFinale: React.FC<Scene5Props> = ({ time }) => {
  // Global 62s -> 90s (local 0s -> 28s)
  // Phase A: 0s -> 12.2s ($0/mo Cloudflare Stack Architecture)
  // Phase B: 11.8s -> 28s (Smooth Zoom to V2-C Sliding Deadbolt Pin Final Lockup & VERIFIED BOOT: LOCKED)
  const localT = Math.max(0, Math.min(28, time - 62));

  const stackEnter = easeOutCubic(rangeProgress(localT, 0, 0.65));
  const stackExit = 1 - easeOutCubic(rangeProgress(localT, 11.4, 12.7));
  const stackOpacity = Math.min(stackEnter, stackExit);

  const finaleEnter = easeOutCubic(rangeProgress(localT, 12.2, 13.4));
  const finaleBolt = easeDeadboltSnap(rangeProgress(localT, 12.8, 13.9));
  const badgeReveal = easeOutCubic(rangeProgress(localT, 14.0, 14.9));
  const taglineReveal = easeOutCubic(rangeProgress(localT, 14.8, 15.8));

  // Subtle dignified scale zoom during hold (13s -> 28s)
  const zoomScale = 0.96 + easeOutCubic(rangeProgress(localT, 12.2, 17.5)) * 0.04;

  return (
    <div className="relative w-full h-full bg-[#080C12] forensic-grid overflow-hidden">
      {/* Subtle Cobalt Studio Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 60% at 50% 50%, rgba(37, 99, 235, 0.1) 0%, rgba(8, 12, 18, 0) 70%)',
        }}
      />

      {/* PHASE A: $0/MO CLOUDFLARE EDGE ARCHITECTURE (62s – 74s) */}
      {stackOpacity > 0.01 && (
        <div
          className="absolute inset-0 flex flex-col justify-between px-20 py-16"
          style={{
            opacity: stackOpacity,
            transform: `scale(${1 + (1 - stackExit) * 0.06})`,
          }}
        >
          <div className="flex items-end justify-between border-b border-[#243042] pb-6">
            <div>
              <p className="font-mono text-[15px] tracking-[0.16em] text-[#3B82F6] uppercase mb-2">
                05. Zero-Cost Sovereign Infrastructure
              </p>
              <h2 className="font-display font-bold uppercase text-[68px] leading-[0.95] text-[#DCE3EC]">
                $0/MO CLOUDFLARE EDGE ARCHITECTURE
              </h2>
            </div>
            <div className="text-right font-mono">
              <div className="text-[36px] font-bold text-[#06B6D4] tabular-nums">$0.00 / MO</div>
              <div className="text-[14px] text-[#8C9BB0]">FIXED HOSTING &amp; COMPUTE OVERHEAD</div>
            </div>
          </div>

          {/* 4-Column Edge Stack Cards */}
          <div className="grid grid-cols-4 gap-7 my-auto">
            {STACK_NODES.map((node, idx) => {
              const p = easeOutCubic(rangeProgress(localT, 0.7 + idx * 0.75, 1.55 + idx * 0.75));
              const Icon = node.icon;
              return (
                <div
                  key={node.title}
                  className="bg-[#141A24] border border-[#243042] p-8 rounded-sm flex flex-col justify-between min-h-[380px]"
                  style={{
                    opacity: p,
                    transform: `translateY(${(1 - p) * 26}px)`,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-7">
                      <span className="font-mono text-[14px] text-[#8C9BB0] tracking-[0.14em]">
                        {node.code}
                      </span>
                      <div className="w-12 h-12 rounded-sm bg-[#2563EB]/12 border border-[#3B82F6]/40 flex items-center justify-center text-[#3B82F6]">
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>

                    <h3 className="font-display font-bold uppercase text-[38px] leading-tight text-[#DCE3EC]">
                      {node.title}
                    </h3>
                    <div className="mt-2 font-mono text-[22px] font-semibold text-[#06B6D4]">
                      {node.metric}
                    </div>
                  </div>

                  <p className="mt-6 pt-5 border-t border-[#243042] font-sans text-[17px] leading-relaxed text-[#8C9BB0]">
                    {node.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom Edge Integrity Strip */}
          <div className="bg-[#141A24] border border-[#243042] px-9 py-5 rounded-sm flex items-center justify-between font-mono text-[16px]">
            <div className="flex items-center gap-6">
              <span className="text-[#DCE3EC]">EDGE: SYD · MEL · BNE · PER</span>
              <span aria-hidden="true" className="text-[#243042]">|</span>
              <span className="text-[#8C9BB0]">TELEMETRY &amp; TRACKERS: ZERO</span>
              <span aria-hidden="true" className="text-[#243042]">|</span>
              <span className="text-[#8C9BB0]">OPEN-SOURCE AUDITABLE</span>
            </div>
            <span className="text-[#10B981] font-semibold">INTEGRITY CHECK: PASS</span>
          </div>
        </div>
      )}

      {/* PHASE B: LAUNCH FINALE V2-C LOCKUP (74s – 90s) */}
      {finaleEnter > 0.01 && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center px-20"
          style={{
            opacity: finaleEnter,
            transform: `scale(${zoomScale})`,
          }}
        >
          {/* V2-C Hero Mark */}
          <DeadboltMark
            size={280}
            housingProgress={finaleEnter}
            boltProgress={finaleBolt}
            showCallouts
          />

          {/* Main Wordmark */}
          <h2 className="mt-6 font-display font-bold uppercase text-[144px] leading-none tracking-[0.045em] text-[#DCE3EC]">
            DEADBOLT TECH<span className="text-[#3B82F6]">.</span>
          </h2>

          {/* URL */}
          <div className="mt-4 font-mono text-[32px] tracking-[0.06em] text-[#06B6D4]">
            deadbolttech.com.au
          </div>

          {/* Strict Signal Emerald Cryptographic Badge: VERIFIED BOOT: LOCKED */}
          <div
            className="mt-9 flex items-center gap-3.5 px-7 py-3.5 bg-[#10B981]/10 border border-[#10B981]/60 rounded-sm font-mono text-[20px] font-semibold tracking-[0.14em] text-[#10B981]"
            style={{
              opacity: badgeReveal,
              transform: `translateY(${(1 - badgeReveal) * 14}px)`,
            }}
          >
            <ShieldCheck className="w-6 h-6" />
            <span>VERIFIED BOOT: LOCKED</span>
          </div>

          {/* Closing Line */}
          <p
            className="mt-9 font-sans text-[24px] text-[#8C9BB0] tracking-[0.02em]"
            style={{
              opacity: taglineReveal,
              transform: `translateY(${(1 - taglineReveal) * 10}px)`,
            }}
          >
            Verifiable Endpoints. Zero Blind Trust.
          </p>

          {/* Subtle Australian Sovereign Footer Line */}
          <div
            className="mt-10 flex items-center gap-5 font-mono text-[14px] text-[#64748B]"
            style={{ opacity: taglineReveal }}
          >
            <span>Sovereign Privacy Hardware</span>
            <span aria-hidden="true">·</span>
            <span>Zero-Access OEM Repair</span>
            <span aria-hidden="true">·</span>
            <span>Australia-Wide Express Dispatch</span>
          </div>
        </div>
      )}
    </div>
  );
};
