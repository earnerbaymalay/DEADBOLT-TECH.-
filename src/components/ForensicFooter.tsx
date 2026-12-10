import React, { useState } from 'react';
import { ShieldCheck, Copy, Check } from 'lucide-react';
import { DeadboltMark } from './DeadboltMark';
import type { AppViewMode } from '../video/timeline';

interface ForensicFooterProps {
  onNavigateView: (view: AppViewMode) => void;
  onOpenAuMatrix: () => void;
}

const PGP_FINGERPRINT = '4F9A 882E C104 7D21 B90E 6D3A 11C0 948F E20B 7A1C';

export const ForensicFooter: React.FC<ForensicFooterProps> = ({
  onNavigateView,
  onOpenAuMatrix,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyFingerprint = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(PGP_FINGERPRINT).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      aria-label="Deadbolt Tech Forensic Lab Credentials and Warrant Canary"
      className="w-full border-t border-[#1E293B] bg-[#06090F] text-[#8C9BB0] shrink-0"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Column 1: V2-C Identity & Sovereign AU Credentials */}
        <div className="md:col-span-5 space-y-3">
          <div className="inline-flex items-center gap-2.5">
            <DeadboltMark size={26} boltProgress={1} housingProgress={1} className="w-6 h-6 shrink-0" />
            <span className="font-display font-bold uppercase text-xl tracking-[0.05em] text-[#DCE3EC]">
              DEADBOLT TECH<span className="text-[#3B82F6]">.</span>
            </span>
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#8C9BB0] leading-relaxed max-w-md">
            Australia&rsquo;s digital-first sovereign mail-in privacy hardware and zero-access OEM repair lab. Built on verifiable open-source firmware, circular 40-point QA, and zero retail bloat.
          </p>
          <div className="font-mono text-[11px] text-[#64748B] space-y-1">
            <div>ABN 64 819 402 731 · Melbourne ESD Lab · Australia-Wide Mail-In</div>
            <div>OAIC Privacy Act 1988 Aligned · 12–24 Month Australian Consumer Law Warranty</div>
          </div>
        </div>

        {/* Column 2: Quarterly PGP Warrant Canary */}
        <div className="md:col-span-4 bg-[#0C111A] border border-[#243042] p-4 space-y-2.5 chamfer-sm">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
            <span className="text-[#06B6D4] uppercase tracking-[0.08em]">
              PGP Warrant Canary · Q4 2026
            </span>
            <span className="inline-flex items-center gap-1 text-[#10B981] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>PASS</span>
            </span>
          </div>
          <p className="font-sans text-xs text-[#B8C4D4] leading-snug">
            As of 10 Dec 2026, Deadbolt Tech has received zero covert surveillance notices, zero TCN/TAN directives, and retains zero customer passcodes.
          </p>
          <div className="pt-1 flex items-center justify-between gap-2 border-t border-[#243042]/80">
            <code className="font-mono text-[10px] text-[#DCE3EC] truncate">
              {PGP_FINGERPRINT}
            </code>
            <button
              type="button"
              data-testid="copy-pgp-btn"
              onClick={handleCopyFingerprint}
              className="inline-flex items-center gap-1 px-2 py-1 bg-[#141A24] hover:bg-[#1A2436] border border-[#243042] font-mono text-[10px] text-[#06B6D4] transition-colors cursor-pointer shrink-0"
            >
              {copied ? <Check className="w-3 h-3 text-[#10B981]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'COPIED' : 'COPY PGP'}</span>
            </button>
          </div>
        </div>

        {/* Column 3: Direct Lab Navigation */}
        <div className="md:col-span-3 space-y-2.5">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#DCE3EC]">
            Sovereign Lab Portals
          </div>
          <ul className="space-y-2 font-mono text-xs">
            <li>
              <button
                type="button"
                onClick={onOpenAuMatrix}
                className="text-[#8C9BB0] hover:text-[#06B6D4] transition-colors cursor-pointer"
              >
                AU Banking &amp; myGov Matrix →
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateView('configurator')}
                className="text-[#8C9BB0] hover:text-[#06B6D4] transition-colors cursor-pointer"
              >
                Configure Sovereign Hardware →
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateView('teardowns')}
                className="text-[#8C9BB0] hover:text-[#06B6D4] transition-colors cursor-pointer"
              >
                Zero-Access OEM Repairs →
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateView('tracker')}
                className="text-[#8C9BB0] hover:text-[#06B6D4] transition-colors cursor-pointer"
              >
                Verify Serialized Seal Code →
              </button>
            </li>
            <li>
              <a
                href="/deadbolt-tech-unit-economics-plan.pdf"
                download="deadbolt-tech-unit-economics-plan.pdf"
                data-testid="download-economics-pdf"
                className="text-[#06B6D4] hover:text-[#DCE3EC] transition-colors inline-block pt-1"
              >
                Unit Economics &amp; Outlay Plan (PDF) ↓
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
