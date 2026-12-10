import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, ShieldCheck, ArrowRight, Check, Landmark } from 'lucide-react';
import { DOC_CHAPTERS, DocChapter, filterDocChapters, getDocChapterById } from '../data/docsContent';
import {
  AU_APP_COMPATIBILITY,
  AuAppCategory,
  filterAuCompatibility,
} from '../data/auCompatibility';
import { ForensicFrame } from './ForensicFrame';

interface DocsPortalProps {
  initialChapterId?: string | null;
  onNavigateView: (view: 'configurator' | 'teardowns' | 'tracker') => void;
}

const AU_MATRIX_ID = 'au-banking';

const VERIFY_STEPS = [
  'Inspect 85×22mm void-evident seal strip for intact micro-print before opening.',
  'Confirm bootloader yellow/green AVB SHA-256 key hash matches your printed A5 manifest.',
  'Run independent Auditor app hardware attestation prior to entering personal credentials.',
  'Enable USB-C "Charging-only when locked" and verify Auto-Reboot timer is active.',
] as const;

export const DocsPortal: React.FC<DocsPortalProps> = ({ initialChapterId, onNavigateView }) => {
  const [selectedId, setSelectedId] = useState<string>(() =>
    initialChapterId === AU_MATRIX_ID ? AU_MATRIX_ID : getDocChapterById(initialChapterId).id,
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | DocChapter['category']>('all');
  const [auCategory, setAuCategory] = useState<'all' | AuAppCategory>('all');
  const [auSearch, setAuSearch] = useState<string>('');
  const [checkedSteps, setCheckedSteps] = useState<number[]>([0, 1]);

  useEffect(() => {
    if (initialChapterId) {
      setSelectedId(
        initialChapterId === AU_MATRIX_ID
          ? AU_MATRIX_ID
          : getDocChapterById(initialChapterId).id,
      );
    }
  }, [initialChapterId]);

  const filteredChapters = useMemo(
    () => filterDocChapters(searchQuery, categoryFilter),
    [searchQuery, categoryFilter],
  );

  const filteredAuApps = useMemo(
    () => filterAuCompatibility(auSearch, auCategory),
    [auSearch, auCategory],
  );

  const isAuMatrixActive = selectedId === AU_MATRIX_ID;

  const activeChapter = useMemo(() => {
    const inFiltered = filteredChapters.find((c) => c.id === selectedId);
    return inFiltered ?? filteredChapters[0] ?? getDocChapterById(selectedId);
  }, [filteredChapters, selectedId]);

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  return (
    <section
      aria-label="Deadbolt Tech Sovereign Engineering Documentation"
      className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
    >
      {/* Masthead */}
      <div className="border-b border-[#243042] pb-6 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs tracking-[0.14em] text-[#3B82F6] uppercase">
            Sovereign Engineering Dossier · Verifiable Endpoints, Zero Blind Trust
          </p>
          <h1 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl tracking-[0.03em] text-[#DCE3EC]">
            TECHNICAL DOCS &amp; COMPANY ETHOS
          </h1>
          <p className="mt-2 font-sans text-sm sm:text-base text-[#8C9BB0] max-w-2xl">
            Complete engineering documentation on GrapheneOS Verified Boot, Australian Banking &amp; myGov compatibility, open-source hardware ethos, Zero-Access OEM repairs, and physical tamper seals.
          </p>
        </div>

        {/* Live Search + Direct AU Banking Matrix Jump */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
          <button
            type="button"
            data-testid="open-au-banking-matrix-btn"
            onClick={() => setSelectedId(AU_MATRIX_ID)}
            className={`inline-flex items-center justify-center gap-2 h-10 px-4 border font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap chamfer-sm ${
              isAuMatrixActive
                ? 'bg-[#1A2436] border-[#06B6D4] text-[#06B6D4]'
                : 'bg-[#141A24] border-[#243042] hover:border-[#3B82F6]/70 text-[#DCE3EC]'
            }`}
          >
            <Landmark className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>AU Banking &amp; myGov Matrix</span>
            <span className="text-[#10B981]">10/10 PASS</span>
          </button>

          <div className="w-full sm:w-64">
            <label htmlFor="docs-search" className="sr-only">
              Search engineering documentation
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="docs-search"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (isAuMatrixActive && e.target.value.trim()) {
                    setSelectedId(DOC_CHAPTERS[0].id);
                  }
                }}
                placeholder="Search GrapheneOS, MTE, ethos..."
                className="w-full h-10 pl-10 pr-3.5 bg-[#141A24] border border-[#243042] focus:border-[#3B82F6] focus:outline-none font-mono text-xs text-[#DCE3EC] placeholder:text-[#475569]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric Monograph Split: Sticky Numbered Index (4 cols) + Technical Reader (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Navigation Index */}
        <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-4">
          {/* Category Filter Strip */}
          <div className="grid grid-cols-4 gap-1.5 font-mono text-[11px]">
            {(
              [
                ['all', 'All'],
                ['architecture', 'Arch'],
                ['ethos', 'Ethos'],
                ['operations', 'Lab'],
              ] as const
            ).map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                aria-pressed={categoryFilter === cat && !isAuMatrixActive}
                onClick={() => {
                  setCategoryFilter(cat);
                  if (isAuMatrixActive) setSelectedId(DOC_CHAPTERS[0].id);
                }}
                className={`py-1.5 px-2 border transition-colors cursor-pointer uppercase ${
                  categoryFilter === cat && !isAuMatrixActive
                    ? 'bg-[#2563EB] border-[#3B82F6] text-white font-semibold'
                    : 'bg-[#141A24] border-[#243042] text-[#8C9BB0] hover:text-[#DCE3EC]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <ForensicFrame className="divide-y divide-[#243042]">
            {filteredChapters.length === 0 ? (
              <div className="p-5 font-sans text-sm text-[#8C9BB0]">
                No chapters matched &ldquo;{searchQuery}&rdquo;. Clear search to view all {DOC_CHAPTERS.length} chapters.
              </div>
            ) : (
              filteredChapters.map((chapter) => {
                const active = !isAuMatrixActive && chapter.id === activeChapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setSelectedId(chapter.id)}
                    className={`relative w-full text-left px-4 py-3.5 transition-colors cursor-pointer block ${
                      active
                        ? 'bg-[#1A2436] text-[#DCE3EC]'
                        : 'bg-transparent text-[#8C9BB0] hover:bg-[#18202D] hover:text-[#DCE3EC]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="docs-chapter-indicator"
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#2563EB] to-[#06B6D4]"
                      />
                    )}
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className={active ? 'text-[#06B6D4] font-semibold' : 'text-[#64748B]'}>
                        CHAPTER {chapter.number}
                      </span>
                      <span className="text-[#64748B] tabular-nums">{chapter.readTimeMin} min</span>
                    </div>
                    <div className="mt-1 font-sans text-sm font-semibold">{chapter.shortTitle}</div>
                  </button>
                );
              })
            )}

            {/* Chapter 06: Live Australian Banking & myGov Matrix */}
            <button
              type="button"
              data-testid="docs-chapter-au-banking"
              onClick={() => setSelectedId(AU_MATRIX_ID)}
              className={`relative w-full text-left px-4 py-3.5 transition-colors cursor-pointer block ${
                isAuMatrixActive
                  ? 'bg-[#1A2436] text-[#DCE3EC]'
                  : 'bg-transparent text-[#8C9BB0] hover:bg-[#18202D] hover:text-[#DCE3EC]'
              }`}
            >
              {isAuMatrixActive && (
                <motion.span
                  layoutId="docs-chapter-indicator"
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#2563EB] to-[#06B6D4]"
                />
              )}
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className={isAuMatrixActive ? 'text-[#06B6D4] font-semibold' : 'text-[#64748B]'}>
                  CHAPTER 06
                </span>
                <span className="text-[#10B981] font-semibold tabular-nums">
                  {AU_APP_COMPATIBILITY.length}/{AU_APP_COMPATIBILITY.length} PASS
                </span>
              </div>
              <div className="mt-1 font-sans text-sm font-semibold">
                AU Banking &amp; myGov Matrix
              </div>
            </button>
          </ForensicFrame>

          {/* Interactive Arrival Verification Checklist */}
          <ForensicFrame chamfered className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.1em] text-[#06B6D4] uppercase">
                Arrival Attestation Checklist
              </span>
              <span className="font-mono text-xs text-[#10B981] font-semibold tabular-nums">
                {checkedSteps.length}/{VERIFY_STEPS.length} PASS
              </span>
            </div>
            <div className="space-y-2">
              {VERIFY_STEPS.map((step, idx) => {
                const done = checkedSteps.includes(idx);
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => toggleStep(idx)}
                    className="w-full text-left flex items-start gap-2.5 cursor-pointer group"
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 transition-colors ${
                        done
                          ? 'bg-[#10B981]/20 border-[#10B981] text-[#10B981]'
                          : 'bg-[#080C12] border-[#334155]'
                      }`}
                    >
                      {done && <Check className="w-3 h-3" />}
                    </span>
                    <span
                      className={`font-sans text-xs leading-snug ${
                        done ? 'text-[#DCE3EC]' : 'text-[#8C9BB0] group-hover:text-[#DCE3EC]'
                      }`}
                    >
                      {step}
                    </span>
                  </button>
                );
              })}
            </div>
          </ForensicFrame>
        </aside>

        {/* Right Technical Reader */}
        <div className="lg:col-span-8">
          {isAuMatrixActive ? (
            <motion.article
              key="au-banking-matrix"
              data-testid="au-banking-matrix-panel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <ForensicFrame showRuler className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-[#243042] pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-[#06B6D4] font-semibold uppercase">
                      SECTION 06 · AUSTRALIAN LAB BENCH VERIFICATION
                    </span>
                    <span className="text-[#10B981] font-semibold inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>TESTED ON PIXEL 9 PRO · TITAN M2 RELOCKED</span>
                    </span>
                  </div>
                  <h2 className="mt-2 font-display font-bold uppercase text-3xl sm:text-4xl tracking-[0.02em] text-[#DCE3EC]">
                    AUSTRALIAN BANKING &amp; myGov COMPATIBILITY MATRIX
                  </h2>
                  <p className="mt-3 font-sans text-sm sm:text-base text-[#8C9BB0] leading-relaxed">
                    Every Deadbolt Tech Pixel ships with an optional pre-isolated secondary &ldquo;AU Banking &amp; ID&rdquo; GrapheneOS profile. Sandboxed Google Play runs strictly as an unprivileged app inside that profile — keeping your primary Owner profile completely de-Googled.
                  </p>
                </div>

                {/* Matrix Controls: Category Filter + App Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {(
                      [
                        ['all', `All (${AU_APP_COMPATIBILITY.length})`],
                        ['banking', 'Banking'],
                        ['gov-id', 'Gov & ID'],
                        ['transit', 'Transit'],
                        ['comms', 'Comms'],
                      ] as const
                    ).map(([cat, label]) => (
                      <button
                        key={cat}
                        type="button"
                        data-testid={`au-filter-${cat}`}
                        aria-pressed={auCategory === cat}
                        onClick={() => setAuCategory(cat)}
                        className={`px-3 py-1.5 border uppercase transition-colors cursor-pointer ${
                          auCategory === cat
                            ? 'bg-[#2563EB] border-[#3B82F6] text-white font-semibold'
                            : 'bg-[#0C111A] border-[#243042] text-[#8C9BB0] hover:text-[#DCE3EC]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-56">
                    <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={auSearch}
                      onChange={(e) => setAuSearch(e.target.value)}
                      placeholder="Filter CommBank, myID..."
                      className="w-full h-9 pl-9 pr-3 bg-[#080C12] border border-[#243042] focus:border-[#3B82F6] focus:outline-none font-mono text-xs text-[#DCE3EC] placeholder:text-[#475569]"
                    />
                  </div>
                </div>

                {/* Live Matrix Rows */}
                <div className="space-y-3">
                  {filteredAuApps.length === 0 ? (
                    <div className="p-6 bg-[#080C12] border border-[#243042] font-sans text-sm text-[#8C9BB0]">
                      No Australian apps matched &ldquo;{auSearch}&rdquo;. Clear the filter to inspect all verified apps.
                    </div>
                  ) : (
                    filteredAuApps.map((app) => (
                      <div
                        key={app.id}
                        className="bg-[#0C111A] border border-[#243042] hover:border-[#3B82F6]/50 transition-colors p-4 space-y-2 chamfer-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="font-sans text-sm sm:text-base font-semibold text-[#DCE3EC]">
                            {app.name}
                          </div>
                          <div className="flex items-center gap-2 font-mono text-[11px]">
                            <span className="text-[#8C9BB0] tabular-nums">
                              Bench {app.verifiedDate}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#10B981]/15 border border-[#10B981]/50 text-[#10B981] font-semibold">
                              <ShieldCheck className="w-3 h-3" />
                              <span>{app.status}</span>
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px]">
                          <span className="text-[#06B6D4]">{app.profileMode}</span>
                          <span className="text-[#64748B]">·</span>
                          <span className="text-[#8C9BB0]">Exploit Guard: {app.exploitCompat}</span>
                        </div>

                        <p className="font-sans text-xs sm:text-sm text-[#B8C4D4] leading-relaxed">
                          {app.notes}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {/* Handoff CTA */}
                <div className="pt-4 border-t border-[#243042] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#8C9BB0]">
                    Pre-isolated AU Banking profile included free on all GrapheneOS builds.
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigateView('configurator')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-mono text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Configure GrapheneOS Pixel</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </ForensicFrame>
            </motion.article>
          ) : (
            <motion.article
              key={activeChapter.id}
              data-testid="docs-active-chapter"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <ForensicFrame showRuler className="p-6 sm:p-8 space-y-8">
                {/* Chapter Header */}
                <div className="border-b border-[#243042] pb-6">
                  <div className="flex items-center justify-between font-mono text-xs text-[#8C9BB0]">
                    <span className="text-[#06B6D4] font-semibold uppercase">
                      SECTION {activeChapter.number} · {activeChapter.category.toUpperCase()}
                    </span>
                    <span className="tabular-nums">{activeChapter.readTimeMin} MIN READ</span>
                  </div>
                  <h2 className="mt-2 font-display font-bold uppercase text-3xl sm:text-4xl tracking-[0.02em] text-[#DCE3EC]">
                    {activeChapter.title}
                  </h2>
                  <p className="mt-3 font-sans text-sm sm:text-base text-[#8C9BB0] leading-relaxed">
                    {activeChapter.summary}
                  </p>
                </div>

                {/* Key Technical Parameters Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeChapter.keyMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-[#0C111A] border border-[#243042] px-4 py-3"
                    >
                      <div className="font-mono text-[10px] tracking-[0.12em] text-[#8C9BB0] uppercase">
                        {metric.label}
                      </div>
                      <div
                        className={`mt-1 font-mono text-xs sm:text-sm font-semibold flex items-center gap-1.5 ${
                          metric.verified ? 'text-[#10B981]' : 'text-[#DCE3EC]'
                        }`}
                      >
                        {metric.verified && <ShieldCheck className="w-3.5 h-3.5 shrink-0" />}
                        <span>{metric.value}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subsections */}
                <div className="space-y-7">
                  {activeChapter.subsections.map((sub, idx) => (
                    <div key={sub.heading} className="space-y-2.5">
                      <h3 className="font-display font-bold uppercase text-2xl tracking-[0.02em] text-[#DCE3EC]">
                        <span className="font-mono text-sm text-[#3B82F6] mr-2.5">
                          {activeChapter.number}.{idx + 1}
                        </span>
                        {sub.heading}
                      </h3>
                      <p className="font-sans text-sm sm:text-[15px] text-[#B8C4D4] leading-relaxed">
                        {sub.body}
                      </p>
                      {sub.bullets && (
                        <ul className="mt-3 space-y-2 border-t border-[#243042]/70 pt-3">
                          {sub.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 font-sans text-sm text-[#DCE3EC] leading-snug"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 w-1.5 h-1.5 bg-[#06B6D4] shrink-0"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                {/* Optional Engineering Comparison Matrix (GrapheneOS chapter) */}
                {activeChapter.comparisonRows && (
                  <div className="border-t border-[#243042] pt-6">
                    <h3 className="font-display font-bold uppercase text-2xl text-[#DCE3EC] mb-4">
                      Architecture Comparison: Deadbolt Tech vs. Standard Retail
                    </h3>
                    <div className="overflow-x-auto border border-[#243042]">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#0C111A] border-b border-[#243042] font-mono text-[11px] uppercase text-[#8C9BB0]">
                            <th className="px-4 py-2.5">Control Layer</th>
                            <th className="px-4 py-2.5 text-[#06B6D4]">Deadbolt Tech Spec</th>
                            <th className="px-4 py-2.5">Standard Retail</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#243042] text-xs sm:text-sm">
                          {activeChapter.comparisonRows.map((row) => (
                            <tr key={row.label} className="bg-[#080C12]/60">
                              <td className="px-4 py-3 font-mono text-xs text-[#DCE3EC] font-semibold">
                                {row.label}
                              </td>
                              <td className="px-4 py-3 font-sans text-[#DCE3EC]">
                                {row.deadboltSpec}
                              </td>
                              <td className="px-4 py-3 font-sans text-[#8C9BB0]">
                                {row.typicalRetail}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Chapter Footer Handoff CTA */}
                {activeChapter.relatedAction && (
                  <div className="pt-4 border-t border-[#243042] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#8C9BB0]">
                      deadbolttech.com.au · Technical Specification {activeChapter.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateView(activeChapter.relatedAction!.targetView)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-mono text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>{activeChapter.relatedAction.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </ForensicFrame>
            </motion.article>
          )}
        </div>
      </div>
    </section>
  );
};
