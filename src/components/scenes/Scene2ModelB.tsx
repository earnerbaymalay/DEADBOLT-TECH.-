import React from 'react';
import { Package, ShieldCheck, Wrench, Send, FileCheck2, ArrowRight } from 'lucide-react';
import { easeOutCubic, rangeProgress } from '../../video/timeline';

interface Scene2Props {
  time: number;
}

interface LoopNode {
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: 'seal' | 'verified';
}

const LOOP_NODES: readonly LoopNode[] = [
  {
    step: '01',
    title: 'Online Intake',
    subtitle: 'Digital-First Configuration',
    detail: 'Zero-telemetry order & Repair Mode prep checklist',
    icon: FileCheck2,
  },
  {
    step: '02',
    title: 'Plain AusPost Express',
    subtitle: 'Unbranded Satchel Kit',
    detail: 'Discreet Australia-wide two-way Express Post',
    icon: Package,
  },
  {
    step: '03',
    title: 'Void-Evident Seal',
    subtitle: 'DBT-AU-20261210-0941',
    detail: 'Serialized tamper strip verified before opening',
    icon: ShieldCheck,
    highlight: 'seal',
  },
  {
    step: '04',
    title: 'Zero-Access Bench',
    subtitle: '40-Point QA & OEM Parts',
    detail: 'ESD lab service with zero passcode access',
    icon: Wrench,
  },
  {
    step: '05',
    title: 'Verified Return',
    subtitle: 'VERIFIED BOOT: PASS',
    detail: 'Chain-of-custody manifest + ACL warranty',
    icon: Send,
    highlight: 'verified',
  },
];

const BENCHMARK_CALLOUTS = [
  {
    label: '$0/mo Retail Lease',
    sub: '100% online sovereign mail-in efficiency',
  },
  {
    label: '12–24 Month ACL Warranty',
    sub: 'Full Australian Consumer Law backing',
  },
  {
    label: 'OAIC Privacy Act 1988 Aligned',
    sub: 'Minimal retention, zero passcode custody',
  },
];

export const Scene2ModelB: React.FC<Scene2Props> = ({ time }) => {
  // Local time: 0s -> 14s (global 12s -> 26s)
  const localT = Math.max(0, Math.min(14, time - 12));
  const enterOpacity = easeOutCubic(rangeProgress(localT, 0, 0.55));
  const exitOpacity = 1 - rangeProgress(localT, 13.4, 14.0);
  const benchmarkProgress = easeOutCubic(rangeProgress(localT, 6.4, 8.2));
  const calloutsProgress = easeOutCubic(rangeProgress(localT, 8.2, 9.6));

  return (
    <div
      className="relative w-full h-full bg-[#080C12] forensic-grid overflow-hidden flex flex-col justify-between px-20 py-16"
      style={{ opacity: Math.min(enterOpacity, exitOpacity) }}
    >
      {/* Top Scene Header */}
      <div className="flex items-end justify-between border-b border-[#243042] pb-6">
        <div>
          <p className="font-mono text-[15px] tracking-[0.16em] text-[#3B82F6] uppercase mb-2">
            02. Sovereign Mail-In Architecture · Roobotech Circular Trust Benchmark
          </p>
          <h2 className="font-display font-bold uppercase text-[68px] leading-[0.95] tracking-[0.03em] text-[#DCE3EC]">
            MODEL B AUSTRALIA-WIDE SOVEREIGN LOOP
          </h2>
        </div>
        <div className="text-right font-mono text-[16px] text-[#8C9BB0]">
          <div className="text-[#DCE3EC] font-medium">100% Online · Zero Storefront Overhead</div>
          <div className="text-[14px] mt-1">AusPost Express National Corridor · SYD · MEL · BNE · PER · ADL</div>
        </div>
      </div>

      {/* Main 5-Stage Architectural Flow Diagram */}
      <div className="my-auto">
        <div className="grid grid-cols-5 gap-6 items-stretch">
          {LOOP_NODES.map((node, idx) => {
            const nodeStart = 0.6 + idx * 1.05;
            const nodeP = easeOutCubic(rangeProgress(localT, nodeStart, nodeStart + 0.85));
            const connectorP = easeOutCubic(rangeProgress(localT, nodeStart + 0.55, nodeStart + 1.15));
            const Icon = node.icon;
            const isSeal = node.highlight === 'seal';
            const isVerified = node.highlight === 'verified';

            return (
              <div key={node.step} className="relative flex items-stretch">
                <div
                  className={`flex-1 flex flex-col justify-between bg-[#141A24] border p-7 rounded-sm ${
                    isSeal
                      ? 'border-[#06B6D4]/80'
                      : isVerified
                        ? 'border-[#10B981]/60'
                        : 'border-[#243042]'
                  }`}
                  style={{
                    opacity: nodeP,
                    transform: `translateY(${(1 - nodeP) * 24}px)`,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-[15px] font-semibold tracking-[0.14em] text-[#8C9BB0] tabular-nums">
                        STAGE {node.step}
                      </span>
                      <div
                        className={`w-11 h-11 flex items-center justify-center rounded-sm border ${
                          isSeal
                            ? 'bg-[#06B6D4]/12 border-[#06B6D4]/50 text-[#06B6D4]'
                            : isVerified
                              ? 'bg-[#10B981]/12 border-[#10B981]/50 text-[#10B981]'
                              : 'bg-[#2563EB]/12 border-[#3B82F6]/40 text-[#3B82F6]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="font-display font-bold uppercase text-[34px] leading-tight tracking-[0.02em] text-[#DCE3EC]">
                      {node.title}
                    </h3>

                    <p
                      className={`mt-2 font-mono text-[15px] font-semibold ${
                        isSeal
                          ? 'text-[#06B6D4]'
                          : isVerified
                            ? 'text-[#10B981]'
                            : 'text-[#3B82F6]'
                      }`}
                    >
                      {node.subtitle}
                    </p>
                  </div>

                  <p className="mt-6 pt-5 border-t border-[#243042]/80 font-sans text-[17px] leading-snug text-[#8C9BB0]">
                    {node.detail}
                  </p>
                </div>

                {/* Directional Connector Arrow between stages */}
                {idx < LOOP_NODES.length - 1 && (
                  <div
                    className="pointer-events-none absolute -right-[21px] top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 bg-[#080C12] border border-[#3B82F6]/60 rounded-sm text-[#3B82F6]"
                    style={{
                      opacity: connectorP,
                      transform: `translateY(-50%) scale(${0.7 + 0.3 * connectorP})`,
                    }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Roobotech Circular Trust Benchmark + 40-Point QA Bar */}
        <div
          className="mt-8 grid grid-cols-12 gap-6"
          style={{
            opacity: benchmarkProgress,
            transform: `translateY(${(1 - benchmarkProgress) * 18}px)`,
          }}
        >
          <div className="col-span-7 bg-[#141A24] border border-[#243042] px-8 py-6 rounded-sm flex items-center justify-between">
            <div>
              <div className="font-mono text-[13px] tracking-[0.14em] text-[#8C9BB0] uppercase">
                Roobotech Circular Refurbishing Benchmark
              </div>
              <div className="mt-1.5 font-sans text-[21px] font-medium text-[#DCE3EC]">
                Storefront lease cost redirected into ESD bench precision, OEM parts &amp; cryptographic QA.
              </div>
            </div>
            <div className="pl-8 border-l border-[#243042] text-right shrink-0">
              <div className="font-mono text-[32px] font-bold text-[#DCE3EC] tabular-nums">40-PT</div>
              <div className="font-mono text-[13px] text-[#10B981] font-semibold">QA GRADING: PASS</div>
            </div>
          </div>

          <div className="col-span-5 bg-[#141A24] border border-[#243042] px-8 py-6 rounded-sm flex items-center justify-between">
            <div>
              <div className="font-mono text-[13px] tracking-[0.14em] text-[#8C9BB0] uppercase">
                Active Serialized Custody Seal
              </div>
              <div className="mt-1.5 font-mono text-[24px] font-semibold text-[#06B6D4] tracking-[0.04em] tabular-nums">
                DBT-AU-20261210-0941
              </div>
            </div>
            <div className="font-mono text-[13px] text-right text-[#8C9BB0]">
              <div>VOID-EVIDENT PET</div>
              <div className="text-[#DCE3EC] mt-0.5">85 × 22 mm STRIP</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3 Requested Benchmark Callouts */}
      <div
        className="grid grid-cols-3 gap-6 pt-6 border-t border-[#243042]"
        style={{
          opacity: calloutsProgress,
          transform: `translateY(${(1 - calloutsProgress) * 16}px)`,
        }}
      >
        {BENCHMARK_CALLOUTS.map((item, idx) => (
          <div
            key={item.label}
            className="bg-[#141A24] border border-[#243042] px-7 py-5 rounded-sm flex items-center justify-between gap-4"
          >
            <div>
              <div className="font-mono text-[20px] font-semibold text-[#DCE3EC]">
                {item.label}
              </div>
              <div className="font-sans text-[15px] text-[#8C9BB0] mt-1">{item.sub}</div>
            </div>
            <span className="font-mono text-[13px] font-semibold text-[#3B82F6] shrink-0">
              0{idx + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
