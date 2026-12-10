import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  Pause,
  RotateCcw,
  ArrowRight,
  Wrench,
  BookOpen,
  ShieldCheck,
  Check,
} from 'lucide-react';
import {
  getTeardownStageAtTime,
  getTeardownStageProgress,
  interpolateTeardownCamera,
  TEARDOWN_REELS,
} from '../data/teardowns';
import { formatAud, generateSerializedSealCode } from '../data/hardwareCatalog';
import { createRepairSealRecord, REPAIR_SERVICES, SealRecord } from '../data/seals';
import { ForensicFrame } from './ForensicFrame';

interface TeardownLabProps {
  onConfigureModel: (modelId: string) => void;
  onOpenDoc: (docId: string) => void;
  onCreateSealRecord: (record: SealRecord) => void;
  onInspectSeal: (sealCode: string) => void;
}

export const TeardownLab: React.FC<TeardownLabProps> = ({
  onConfigureModel,
  onOpenDoc,
  onCreateSealRecord,
  onInspectSeal,
}) => {
  const [reelIndex, setReelIndex] = useState<number>(0);
  const [timeSec, setTimeSec] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<1 | 1.5>(1);

  // Zero-Access Mail-In Repair Quick-Intake state
  const [selectedRepairId, setSelectedRepairId] = useState<string>(REPAIR_SERVICES[0].id);
  const [repairModeChecked, setRepairModeChecked] = useState<boolean>(true);
  const [repairPostcode, setRepairPostcode] = useState<string>('');
  const [repairPostcodeError, setRepairPostcodeError] = useState<string | null>(null);
  const [bookedRepairSeal, setBookedRepairSeal] = useState<SealRecord | null>(null);

  const timeRef = useRef<number>(0);
  const reel = TEARDOWN_REELS[reelIndex];

  useEffect(() => {
    timeRef.current = 0;
    setTimeSec(0);
    setIsPlaying(true);
  }, [reelIndex]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.1, (now - lastTs) / 1000)) * speed;
      lastTs = now;
      const next = (timeRef.current + dt) % reel.durationSec;
      timeRef.current = next;
      setTimeSec(next);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, speed, reel.durationSec]);

  const activeStage = getTeardownStageAtTime(reel, timeSec);
  const stageProgress = getTeardownStageProgress(activeStage, timeSec);
  const cam = interpolateTeardownCamera(activeStage, stageProgress);
  const totalPct = (timeSec / reel.durationSec) * 100;

  const selectedRepair =
    REPAIR_SERVICES.find((s) => s.id === selectedRepairId) ?? REPAIR_SERVICES[0];

  const handleScrub = (nextSec: number) => {
    const clamped = Math.max(0, Math.min(reel.durationSec, nextSec));
    timeRef.current = clamped;
    setTimeSec(clamped);
  };

  const handleBookRepair = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = repairPostcode.trim();
    if (!/^\d{4}$/.test(cleaned)) {
      setRepairPostcodeError('Enter a valid 4-digit AU postcode for your prepaid return satchel.');
      return;
    }
    setRepairPostcodeError(null);
    const code = generateSerializedSealCode('20261210');
    const record = createRepairSealRecord(code, selectedRepair.id, `AU ${cleaned}`, repairModeChecked);
    onCreateSealRecord(record);
    setBookedRepairSeal(record);
  };

  return (
    <section
      aria-label="Condensed Hardware Teardown Video Lab"
      className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10"
    >
      {/* Header + Reel Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#243042] pb-6">
        <div>
          <p className="font-mono text-xs tracking-[0.14em] text-[#3B82F6] uppercase">
            01. Forensic Bench Telemetry · Condensed 15s Macro Teardowns
          </p>
          <h1 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl tracking-[0.03em] text-[#DCE3EC]">
            HARDWARE TEARDOWN BENCH REELS
          </h1>
          <p className="mt-2 font-sans text-sm sm:text-base text-[#8C9BB0] max-w-2xl">
            Condensed macro bench walkthroughs documenting thermal bezel release, OEM component verification, IP68 die-cut resealing, and M.2 / RF shield audits — all executed with zero passcode custody.
          </p>
        </div>

        {/* Reel Selector Tabs */}
        <div className="flex flex-wrap gap-2 shrink-0">
          {TEARDOWN_REELS.map((item, idx) => {
            const active = idx === reelIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setReelIndex(idx)}
                className={`relative px-4 py-2.5 text-left border transition-colors cursor-pointer chamfer-sm ${
                  active
                    ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                    : 'bg-[#141A24] border-[#243042] text-[#8C9BB0] hover:border-[#3B82F6]/50 hover:text-[#DCE3EC]'
                }`}
              >
                <div className="font-mono text-[10px] tracking-[0.12em] text-[#06B6D4] uppercase">
                  {item.code} · {item.durationSec}s
                </div>
                <div className="font-sans text-xs sm:text-sm font-semibold mt-0.5">
                  {idx === 0 ? 'Pixel 9 Pro OEM Repair' : 'ThinkPad & Beryl AX Audit'}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Asymmetric Split: 16:9 Animated Macro Video Frame (8 cols) + Live Bench Spec Rail (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          <ForensicFrame showRuler accent="cobalt" className="overflow-hidden">
            {/* 16:9 Animated Macro Hardware Stage */}
            <div
              data-testid="teardown-video-stage"
              className="relative aspect-video w-full bg-[#05080D] overflow-hidden select-none"
            >
              {/* All 3 macro stage layers kept mounted for instant zero-blank crossfades */}
              {reel.stages.map((stage) => {
                const isCurrent = stage.id === activeStage.id;
                return (
                  <div
                    key={stage.id}
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      isCurrent ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={stage.imagePath}
                      alt={stage.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover will-change-transform"
                      style={
                        isCurrent
                          ? {
                              transform: `scale(${cam.scale.toFixed(4)}) translate3d(${cam.panX.toFixed(2)}%, ${cam.panY.toFixed(2)}%, 0)`,
                            }
                          : undefined
                      }
                    />
                  </div>
                );
              })}

              {/* Subtle Vignette + Precision Horizontal Laser Calibration Scanline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C12]/85 via-transparent to-[#080C12]/55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#06B6D4]/75 to-transparent"
                style={{ top: `${(stageProgress * 100).toFixed(2)}%` }}
              />

              {/* Animated SVG CAD Callout Reticles & Leader Lines */}
              <svg
                viewBox="0 0 100 56.25"
                className="pointer-events-none absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                {activeStage.callouts.map((pin, idx) => {
                  const py = (pin.y / 100) * 56.25;
                  const px = pin.x;
                  const dir = pin.align === 'right' ? 1 : -1;
                  const elbowX = px + dir * 7;
                  const elbowY = py - 5;
                  const endX = elbowX + dir * 13;
                  const reveal = Math.min(1, Math.max(0, (stageProgress - 0.08 - idx * 0.12) * 3.5));

                  return (
                    <g key={pin.id} style={{ opacity: reveal }}>
                      <circle
                        cx={px}
                        cy={py}
                        r={1.15}
                        fill="#06B6D4"
                        stroke="#080C12"
                        strokeWidth={0.35}
                      />
                      <circle
                        cx={px}
                        cy={py}
                        r={2.5}
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth={0.28}
                        strokeDasharray="1.1 0.8"
                      />
                      <polyline
                        points={`${px},${py} ${elbowX},${elbowY} ${endX},${elbowY}`}
                        fill="none"
                        stroke="#06B6D4"
                        strokeWidth={0.32}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Crisp HTML CAD Callout Cards */}
              {activeStage.callouts.map((pin, idx) => {
                const reveal = stageProgress >= 0.08 + idx * 0.12;
                const leftPct = pin.align === 'right' ? Math.min(72, pin.x + 11) : Math.max(3, pin.x - 31);
                const topPct = Math.max(12, pin.y - 14);
                return (
                  <motion.div
                    key={pin.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: reveal ? 1 : 0, y: reveal ? 0 : 4 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none hidden sm:block absolute bg-[#080C12]/90 border border-[#3B82F6]/65 px-2.5 py-1.5 max-w-[190px]"
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  >
                    <div className="font-mono text-[10px] font-semibold text-[#06B6D4] uppercase tracking-[0.06em]">
                      {pin.label}
                    </div>
                    <div className="font-sans text-[11px] text-[#DCE3EC] leading-tight mt-0.5">
                      {pin.spec}
                    </div>
                  </motion.div>
                );
              })}

              {/* Top Camera Telemetry Strip */}
              <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="bg-[#080C12]/90 border border-[#243042] px-2.5 py-1 text-[#DCE3EC]">
                  <span className="text-[#06B6D4] font-semibold">{reel.code}</span> · STAGE {activeStage.code} / 03
                </span>
                <span className="bg-[#080C12]/90 border border-[#10B981]/50 px-2.5 py-1 text-[#10B981] font-semibold">
                  PASSCODE: {activeStage.passcodeStatus}
                </span>
              </div>

              {/* Bottom Stage Caption Bar Inside Cinema Margin */}
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-4">
                <div className="bg-[#080C12]/90 border border-[#243042] px-3.5 py-2 max-w-xl">
                  <div className="font-display font-bold uppercase text-lg sm:text-xl tracking-[0.03em] text-[#DCE3EC]">
                    {activeStage.code}. {activeStage.title}
                  </div>
                </div>
                <span className="bg-[#080C12]/90 border border-[#243042] px-2.5 py-1 font-mono text-xs text-[#DCE3EC] tabular-nums shrink-0">
                  00:{String(Math.max(0, Math.floor(timeSec))).padStart(2, '0')} / 00:{String(reel.durationSec).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Compact Precision Scrubber & Transport Controls */}
            <div className="bg-[#0C111A] border-t border-[#243042] px-4 py-3 space-y-2.5">
              {/* Timeline Scrubber */}
              <div className="relative h-2 bg-[#141A24] border border-[#243042] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
                  style={{ width: `${totalPct}%` }}
                />
                <div className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-[#080C12]" />
                <div className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-[#080C12]" />
                <input
                  type="range"
                  aria-label="Teardown video timeline"
                  min={0}
                  max={reel.durationSec}
                  step={0.05}
                  value={timeSec}
                  onChange={(e) => handleScrub(Number.parseFloat(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-mono text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleScrub(0);
                      setIsPlaying(true);
                    }}
                    aria-label="Restart teardown reel"
                    className="p-1.5 bg-[#141A24] hover:bg-[#1A2436] border border-[#243042] text-[#DCE3EC] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
                    className="px-2.5 py-1.5 bg-[#141A24] hover:bg-[#1A2436] border border-[#243042] font-mono text-xs text-[#06B6D4] tabular-nums transition-colors cursor-pointer"
                  >
                    {speed.toFixed(1)}× SPEED
                  </button>
                </div>

                {/* 3 Stage Jump Controls */}
                <div className="flex items-center gap-1.5">
                  {reel.stages.map((st) => {
                    const active = st.id === activeStage.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => handleScrub(st.startSec + 0.05)}
                        className={`px-2.5 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                            : 'bg-[#080C12] border-[#243042] text-[#8C9BB0] hover:text-[#DCE3EC]'
                        }`}
                      >
                        STAGE {st.code}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </ForensicFrame>
        </div>

        {/* RIGHT COLUMN (4 cols): Live Bench Parameter Telemetry & Direct Actions */}
        <div className="lg:col-span-4 space-y-4">
          <ForensicFrame chamfered className="p-6 space-y-5">
            <div>
              <div className="font-mono text-[11px] tracking-[0.12em] text-[#06B6D4] uppercase">
                ACTIVE BENCH STEP · STAGE {activeStage.code}
              </div>
              <h2 className="mt-1.5 font-display font-bold uppercase text-3xl text-[#DCE3EC] leading-tight">
                {activeStage.title}
              </h2>
              <p className="mt-2.5 font-sans text-sm text-[#8C9BB0] leading-relaxed">
                {activeStage.summary}
              </p>
            </div>

            {/* Bench Telemetry Specs */}
            <div className="border-t border-b border-[#243042] py-4 space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8C9BB0]">BENCH THERMAL</span>
                <span className="text-[#DCE3EC]">{activeStage.benchTempC}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8C9BB0]">TORQUE / PRESS</span>
                <span className="text-[#DCE3EC]">{activeStage.torqueSpec}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8C9BB0]">QA GATE</span>
                <span className="text-[#06B6D4]">{activeStage.qaCheckpoint}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8C9BB0]">PASSCODE CUSTODY</span>
                <span className="text-[#10B981] font-semibold">{activeStage.passcodeStatus}</span>
              </div>
            </div>

            {/* Stage Overview Steps */}
            <div className="space-y-2">
              {reel.stages.map((st) => {
                const isCurrent = st.id === activeStage.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleScrub(st.startSec + 0.05)}
                    className={`w-full text-left px-3 py-2.5 border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isCurrent
                        ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                        : 'bg-[#0C111A] border-[#243042] text-[#8C9BB0] hover:text-[#DCE3EC]'
                    }`}
                  >
                    <span className="font-sans text-xs font-medium truncate">
                      <span className="font-mono text-[#06B6D4] mr-2">{st.code}</span>
                      {st.title}
                    </span>
                    <span className="font-mono text-[10px] text-[#64748B] shrink-0 tabular-nums">
                      00:{String(st.startSec).padStart(2, '0')}–00:{String(st.endSec).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Handoff Actions */}
            <div className="pt-1 space-y-2.5">
              <button
                type="button"
                onClick={() => onConfigureModel(reel.relatedModelId)}
                className="w-full h-10 px-4 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-mono text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>Configure This Hardware</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenDoc(reel.relatedDocId)}
                className="w-full h-10 px-4 bg-[#0C111A] hover:bg-[#1A2436] border border-[#243042] text-[#DCE3EC] font-mono text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>Read Bench Engineering Docs</span>
              </button>
            </div>
          </ForensicFrame>
        </div>
      </div>

      {/* Zero-Access OEM Mail-In Repair & BYO Hardening Quick-Intake */}
      <ForensicFrame showRuler accent="cobalt" className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#243042] pb-5">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] text-[#06B6D4] uppercase">
              02. Zero-Access Mail-In Bench Booking · Your PIN Stays Yours
            </p>
            <h2 className="mt-1.5 font-display font-bold uppercase text-3xl sm:text-4xl text-[#DCE3EC]">
              BOOK AN OEM REPAIR OR BYO HARDENING KIT
            </h2>
            <p className="mt-1.5 font-sans text-sm text-[#8C9BB0] max-w-2xl">
              We post an unbranded AusPost Express return box to any Australian address, service your hardware in Repair Mode with zero passcode custody, and dispatch back under a serialized void-evident seal.
            </p>
          </div>
          <span className="font-mono text-xs text-[#10B981] font-semibold inline-flex items-center gap-1.5 shrink-0">
            <ShieldCheck className="w-4 h-4" />
            <span>12-MONTH ACL REPAIR WARRANTY</span>
          </span>
        </div>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {REPAIR_SERVICES.map((svc) => {
            const active = svc.id === selectedRepair.id;
            return (
              <button
                key={svc.id}
                type="button"
                data-testid={`repair-service-${svc.id}`}
                aria-pressed={active}
                onClick={() => {
                  setSelectedRepairId(svc.id);
                  setBookedRepairSeal(null);
                }}
                className={`text-left p-4 border transition-colors cursor-pointer chamfer-sm flex flex-col justify-between gap-3 ${
                  active
                    ? 'bg-[#1A2436] border-[#3B82F6]'
                    : 'bg-[#0C111A] border-[#243042] hover:border-[#3B82F6]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#8C9BB0]">{svc.code}</span>
                    <span className="text-[#06B6D4] font-semibold tabular-nums">
                      {formatAud(svc.priceAud)}
                    </span>
                  </div>
                  <div className="mt-1.5 font-sans text-sm font-semibold text-[#DCE3EC]">
                    {svc.name}
                  </div>
                  <p className="mt-1.5 font-sans text-xs text-[#8C9BB0] leading-snug">
                    {svc.specNote}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#243042]/80 font-mono text-[10px] text-[#64748B] flex justify-between">
                  <span>{svc.turnaround}</span>
                  <span>GST Incl.</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Compact Repair Intake Form */}
        <form
          onSubmit={handleBookRepair}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end bg-[#080C12] border border-[#243042] p-4 sm:p-5"
        >
          <div className="lg:col-span-5">
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={repairModeChecked}
                onChange={(e) => setRepairModeChecked(e.target.checked)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 transition-colors ${
                  repairModeChecked
                    ? 'bg-[#2563EB] border-[#3B82F6] text-white'
                    : 'bg-[#0C111A] border-[#475569]'
                }`}
              >
                {repairModeChecked && <Check className="w-3 h-3" />}
              </span>
              <span className="font-sans text-xs sm:text-sm text-[#DCE3EC] leading-snug">
                I will enable Android / GrapheneOS Repair Mode before posting — <span className="text-[#06B6D4] font-mono text-xs">ZERO PASSCODE COLLECTED</span>
              </span>
            </label>
          </div>

          <div className="lg:col-span-3">
            <label
              htmlFor="repair-postcode"
              className="block font-mono text-[11px] uppercase text-[#8C9BB0] mb-1"
            >
              Return Satchel Postcode (AU)
            </label>
            <input
              id="repair-postcode"
              data-testid="repair-postcode-input"
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={repairPostcode}
              onChange={(e) => {
                setRepairPostcode(e.target.value);
                if (repairPostcodeError) setRepairPostcodeError(null);
              }}
              placeholder="e.g. 3000"
              className="w-full h-10 px-3 bg-[#0C111A] border border-[#243042] focus:border-[#3B82F6] focus:outline-none font-mono text-sm text-[#DCE3EC] placeholder:text-[#475569]"
            />
          </div>

          <div className="lg:col-span-4">
            <button
              type="submit"
              data-testid="book-repair-btn"
              className="w-full h-10 px-4 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-mono text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book {selectedRepair.code} ({formatAud(selectedRepair.priceAud)})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {repairPostcodeError && (
            <p role="alert" className="lg:col-span-12 font-sans text-xs text-rose-400">
              {repairPostcodeError}
            </p>
          )}
        </form>

        {/* Live Booked Repair Seal Receipt */}
        {bookedRepairSeal && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            data-testid="repair-booking-receipt"
            className="bg-[#080C12] border border-[#10B981]/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#10B981]">
                <ShieldCheck className="w-4 h-4" />
                <span>ZERO-ACCESS REPAIR SEAL ISSUED · PASS</span>
              </div>
              <div className="mt-1 font-mono text-sm sm:text-base font-bold text-[#06B6D4]">
                {bookedRepairSeal.sealCode} · {bookedRepairSeal.deviceLabel}
              </div>
              <div className="font-sans text-xs text-[#8C9BB0] mt-0.5">
                {bookedRepairSeal.orderRef} · {formatAud(bookedRepairSeal.totalAud)} GST incl. · Plain AusPost Express satchel queued
              </div>
            </div>
            <button
              type="button"
              data-testid="inspect-repair-seal-btn"
              onClick={() => onInspectSeal(bookedRepairSeal.sealCode)}
              className="px-4 py-2.5 bg-[#141A24] hover:bg-[#1A2436] border border-[#3B82F6]/70 text-[#DCE3EC] font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Track {bookedRepairSeal.sealCode} →
            </button>
          </motion.div>
        )}
      </ForensicFrame>
    </section>
  );
};
