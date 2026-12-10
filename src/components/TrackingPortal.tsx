import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShieldCheck, CheckCircle2, Clock, PackageCheck, FileCheck2 } from 'lucide-react';
import {
  isValidSealFormat,
  lookupSealRecord,
  normalizeSealCode,
  QaCategory,
  SealRecord,
  SEED_SEAL_RECORDS,
} from '../data/seals';
import { formatAud } from '../data/hardwareCatalog';
import { QrCodeSvg } from './QrCodeSvg';
import { ForensicFrame } from './ForensicFrame';

interface TrackingPortalProps {
  customRecords: readonly SealRecord[];
  initialSealCode?: string | null;
}

const QA_CATEGORY_LABELS: Record<'all' | QaCategory, string> = {
  all: 'All 40 Checks',
  cryptographic: 'Cryptographic (10)',
  'display-touch': 'Display & Acoustics (10)',
  'power-thermal': 'Power & Thermal (10)',
  'rf-chassis': 'RF, Faraday & Seal (10)',
};

export const TrackingPortal: React.FC<TrackingPortalProps> = ({
  customRecords,
  initialSealCode,
}) => {
  const defaultCode = initialSealCode || SEED_SEAL_RECORDS[0].sealCode;
  const [queryInput, setQueryInput] = useState<string>(defaultCode);
  const [activeRecord, setActiveRecord] = useState<SealRecord | null>(() =>
    lookupSealRecord(defaultCode, customRecords),
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [qaFilter, setQaFilter] = useState<'all' | QaCategory>('all');

  useEffect(() => {
    if (initialSealCode) {
      setQueryInput(initialSealCode);
      const found = lookupSealRecord(initialSealCode, customRecords);
      setActiveRecord(found);
      setErrorMessage(
        found ? null : `No custody record found for ${normalizeSealCode(initialSealCode)}.`,
      );
      setQaFilter('all');
    }
  }, [initialSealCode, customRecords]);

  const handleLookup = (rawCode: string) => {
    const normalized = normalizeSealCode(rawCode);
    setQueryInput(normalized);

    if (!normalized) {
      setErrorMessage('Enter a serialized seal code in format DBT-AU-YYYYMMDD-XXXX.');
      setActiveRecord(null);
      return;
    }

    if (!isValidSealFormat(normalized)) {
      setErrorMessage(
        'Invalid seal code format. Expected DBT-AU-YYYYMMDD-XXXX (e.g., DBT-AU-20261210-0941).',
      );
      setActiveRecord(null);
      return;
    }

    const record = lookupSealRecord(normalized, customRecords);
    if (!record) {
      setErrorMessage(
        `No chain-of-custody record found for ${normalized}. Verify the 85×22mm seal strip or A5 manifest.`,
      );
      setActiveRecord(null);
      return;
    }

    setErrorMessage(null);
    setActiveRecord(record);
    setQaFilter('all');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLookup(queryInput);
  };

  const availableSamples = useMemo(
    () => [...customRecords, ...SEED_SEAL_RECORDS],
    [customRecords],
  );

  const filteredChecks = useMemo(() => {
    if (!activeRecord) return [];
    if (qaFilter === 'all') return activeRecord.qaChecks;
    return activeRecord.qaChecks.filter((c) => c.category === qaFilter);
  }, [activeRecord, qaFilter]);

  return (
    <section
      aria-label="Serialized Seal Chain-of-Custody Tracking Portal"
      className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
    >
      {/* Header */}
      <div className="border-b border-[#243042] pb-6 mb-8">
        <p className="font-mono text-xs tracking-[0.14em] text-[#3B82F6] uppercase">
          02. Chain-of-Custody Verification · deadbolttech.com.au/verify
        </p>
        <h1 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl tracking-[0.03em] text-[#DCE3EC]">
          SERIALIZED SEAL TRACKING PORTAL
        </h1>
        <p className="mt-2 font-sans text-sm sm:text-base text-[#8C9BB0] max-w-2xl">
          Enter your 85×22mm void-evident seal code to inspect live AusPost Express custody status, 40-point forensic QA grading results, and signed zero-access bench logs.
        </p>
      </div>

      {/* Seal Lookup Bar */}
      <ForensicFrame showRuler className="p-5 sm:p-6 mb-8">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="seal-code-input" className="sr-only">
              Serialized seal code
            </label>
            <input
              id="seal-code-input"
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="DBT-AU-YYYYMMDD-XXXX (e.g., DBT-AU-20261210-0941)"
              className="w-full h-11 px-4 bg-[#080C12] border border-[#243042] focus:border-[#3B82F6] focus:outline-none font-mono text-sm sm:text-base text-[#DCE3EC] placeholder:text-[#475569] uppercase tracking-[0.04em]"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-mono text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4" />
            <span>Verify Seal Code</span>
          </button>
        </form>

        {/* Validation / Not-Found Error State */}
        {errorMessage && (
          <div
            role="alert"
            data-testid="seal-error"
            className="mt-4 px-4 py-3 bg-rose-950/35 border border-rose-500/40 font-sans text-sm text-rose-300"
          >
            {errorMessage}
          </div>
        )}

        {/* Quick-Lookup Active Seals */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono">
          <span className="text-[#8C9BB0]">Active Demo Seals:</span>
          {availableSamples.map((sample) => {
            const isCurrent = activeRecord?.sealCode === sample.sealCode;
            return (
              <button
                key={sample.sealCode}
                type="button"
                onClick={() => handleLookup(sample.sealCode)}
                className={`py-0.5 border-b transition-colors cursor-pointer tabular-nums ${
                  isCurrent
                    ? 'text-[#06B6D4] border-[#06B6D4] font-semibold'
                    : 'text-[#8C9BB0] border-transparent hover:text-[#DCE3EC] hover:border-[#3B82F6]'
                }`}
              >
                {sample.sealCode}
              </button>
            );
          })}
        </div>
      </ForensicFrame>

      {/* Verified Custody Dossier */}
      <AnimatePresence mode="wait">
        {activeRecord && (
          <motion.div
            key={activeRecord.sealCode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            data-testid="seal-dossier"
            className="space-y-6"
          >
            {/* Top Dossier Summary Strip */}
            <ForensicFrame
              chamfered
              className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#8C9BB0]">
                  <span className="text-[#06B6D4] font-semibold">{activeRecord.sealCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeRecord.orderRef}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeRecord.serviceType}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeRecord.warrantyLabel}</span>
                </div>
                <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl text-[#DCE3EC]">
                  {activeRecord.deviceLabel}
                </h2>
                <p className="font-sans text-sm text-[#8C9BB0]">{activeRecord.configSummary}</p>
                <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs">
                  <span className="text-[#DCE3EC]">
                    STATUS: <strong className="text-[#06B6D4]">{activeRecord.headlineStatus}</strong>
                  </span>
                  <span className="text-[#8C9BB0]">
                    AUSPOST: <span className="text-[#DCE3EC]">{activeRecord.ausPostTracking}</span>
                  </span>
                  <span className="text-[#8C9BB0]">
                    PASSCODE:{' '}
                    <span className="text-[#10B981] font-semibold">{activeRecord.passcodeCustody}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-5 shrink-0 border-t lg:border-t-0 lg:border-l border-[#243042] pt-4 lg:pt-0 lg:pl-6">
                <div className="text-left lg:text-right font-mono">
                  <div className="text-xs text-[#8C9BB0]">40-POINT QA GRADE</div>
                  <div className="mt-0.5 text-2xl font-bold text-[#DCE3EC] tabular-nums">
                    {activeRecord.qaScorePassed} / {activeRecord.qaScoreTotal}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#10B981]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>VERIFIED BOOT: {activeRecord.verifiedBootStatus}</span>
                  </div>
                  <div className="mt-1 text-xs text-[#8C9BB0] tabular-nums">
                    {formatAud(activeRecord.totalAud)}
                  </div>
                </div>
                <div className="p-1.5 bg-[#DCE3EC] shrink-0">
                  <QrCodeSvg
                    value={`https://deadbolttech.com.au/verify?seal=${activeRecord.sealCode}`}
                    size={74}
                  />
                </div>
              </div>
            </ForensicFrame>

            {/* 5-Stage Model B Live Custody Timeline */}
            <ForensicFrame className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC]">
                  Live Model B Custody Status
                </h3>
                <span className="font-mono text-xs text-[#8C9BB0] tabular-nums">
                  Stage 0{activeRecord.currentStageIndex + 1} / 05
                </span>
              </div>

              {/* Animated Custody Progress Beam */}
              <div className="h-1 w-full bg-[#0C111A] mb-5 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: (activeRecord.currentStageIndex + 1) / 5 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {activeRecord.stages.map((ev, idx) => {
                  const isDone = ev.status === 'completed';
                  const isActive = ev.status === 'active';
                  return (
                    <motion.div
                      key={ev.stage}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: isDone || isActive ? 1 : 0.65, y: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      className={`p-4 border flex flex-col justify-between chamfer-sm ${
                        isActive
                          ? 'bg-[#1A2436] border-[#3B82F6]'
                          : isDone
                            ? 'bg-[#0C111A] border-[#243042]'
                            : 'bg-[#080C12] border-[#1E293B]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-xs mb-2">
                          <span className={isActive ? 'text-[#06B6D4] font-semibold' : 'text-[#8C9BB0]'}>
                            STAGE {ev.stage}
                          </span>
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                          ) : isActive ? (
                            <PackageCheck className="w-4 h-4 text-[#06B6D4]" />
                          ) : (
                            <Clock className="w-4 h-4 text-[#475569]" />
                          )}
                        </div>
                        <div className="font-sans text-sm font-semibold text-[#DCE3EC]">
                          {ev.label}
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-[#8C9BB0]">
                          {ev.timestamp}
                        </div>
                        <div className="font-mono text-[11px] text-[#64748B]">{ev.location}</div>
                      </div>
                      <p className="mt-3 pt-3 border-t border-[#243042]/70 font-sans text-xs text-[#8C9BB0] leading-snug">
                        {ev.detail}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </ForensicFrame>

            {/* Lower Split: 40-Point QA Inspection + Verified Repair & Cryptographic Logs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* 40-Point QA Grading Table (7 cols) */}
              <ForensicFrame className="lg:col-span-7 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC]">
                      40-Point Forensic QA Grading
                    </h3>
                    <p className="font-mono text-xs text-[#8C9BB0] mt-0.5 tabular-nums">
                      {activeRecord.qaGrade} · Showing {filteredChecks.length} of 40 checkpoints
                    </p>
                  </div>
                </div>

                {/* Category Filter Controls */}
                <div className="flex flex-wrap gap-1.5 mb-4 pb-4 border-b border-[#243042]">
                  {(Object.keys(QA_CATEGORY_LABELS) as ('all' | QaCategory)[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={qaFilter === cat}
                      onClick={() => setQaFilter(cat)}
                      className={`px-3 py-1.5 text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                        qaFilter === cat
                          ? 'bg-[#2563EB] border-[#3B82F6] text-white'
                          : 'bg-[#080C12] border-[#243042] text-[#8C9BB0] hover:text-[#DCE3EC]'
                      }`}
                    >
                      {QA_CATEGORY_LABELS[cat]}
                    </button>
                  ))}
                </div>

                <div className="max-h-[420px] overflow-y-auto pr-1 divide-y divide-[#243042]/70">
                  {filteredChecks.map((check) => (
                    <div
                      key={check.id}
                      className="py-2.5 flex items-center justify-between gap-4 font-mono text-xs"
                    >
                      <div className="min-w-0 flex items-baseline gap-3">
                        <span className="text-[#64748B] tabular-nums shrink-0">
                          {String(check.id).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div className="font-sans text-sm text-[#DCE3EC] truncate">
                            {check.name}
                          </div>
                          <div className="font-mono text-[11px] text-[#8C9BB0]">
                            {check.measurement}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`font-semibold shrink-0 ${
                          check.status === 'PASS' ? 'text-[#10B981]' : 'text-[#8C9BB0]'
                        }`}
                      >
                        {check.status}
                      </span>
                    </div>
                  ))}
                </div>
              </ForensicFrame>

              {/* Verified Repair Logs & SHA-256 Digest (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                {/* Cryptographic Verified Boot Digest */}
                <ForensicFrame accent="emerald" className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC]">
                      Verified Boot SHA-256 Digest
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#10B981]">
                      {activeRecord.verifiedBootStatus}
                    </span>
                  </div>
                  <div className="bg-[#080C12] border border-[#243042] p-4 font-mono text-xs text-[#06B6D4] break-all leading-relaxed">
                    {activeRecord.sha256Fingerprint}
                  </div>
                  <p className="mt-3 font-sans text-xs text-[#8C9BB0] leading-relaxed">
                    Compare this fingerprint against your device&apos;s boot screen yellow/green key hash or Auditor app attestation prior to entering personal credentials.
                  </p>
                </ForensicFrame>

                {/* Signed Bench & Repair Logs */}
                <ForensicFrame className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FileCheck2 className="w-4 h-4 text-[#3B82F6]" />
                    <h3 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC]">
                      Verified Bench &amp; Repair Logs
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {activeRecord.repairLogs.map((entry, idx) => (
                      <div
                        key={`${entry.timestamp}-${idx}`}
                        className="bg-[#080C12] border border-[#243042] p-4 space-y-2 chamfer-sm"
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] text-[#8C9BB0]">
                          <span>{entry.timestamp}</span>
                          <span className="text-[#DCE3EC]">{entry.technicianId}</span>
                        </div>
                        <p className="font-sans text-sm text-[#DCE3EC] leading-snug">
                          {entry.action}
                        </p>
                        <div className="pt-2 border-t border-[#243042]/70 flex flex-col gap-1 font-mono text-[11px]">
                          <span className="text-[#8C9BB0] truncate">{entry.verificationHash}</span>
                          <span className="text-[#10B981] font-semibold">
                            PASSCODE: {entry.passcodeStatus}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </ForensicFrame>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
