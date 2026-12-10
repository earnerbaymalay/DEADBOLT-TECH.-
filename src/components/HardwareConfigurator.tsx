import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  ShieldCheck,
  ArrowRight,
  RotateCcw,
  PackageCheck,
  RefreshCw,
  Building2,
} from 'lucide-react';
import {
  calculateHardwarePrice,
  CONDITION_GRADES,
  ConditionGradeId,
  formatAud,
  generateSerializedSealCode,
  getDeviceById,
  getGradeById,
  HARDWARE_MODELS,
  HardwareConfiguration,
  SECURITY_ADDONS,
  SOVEREIGN_KITS,
  SovereignKitPreset,
} from '../data/hardwareCatalog';
import {
  calculateTradeInCreditAud,
  TRADE_IN_CONDITIONS,
  TRADE_IN_DEVICES,
  TradeInCondition,
} from '../data/tradeIn';
import { createSealRecordFromConfig, SealRecord } from '../data/seals';
import { QrCodeSvg } from './QrCodeSvg';
import { ForensicFrame, AnimatedAudPrice } from './ForensicFrame';
import { ErrorBoundary } from './ErrorBoundary';

const HardwareTurntable3D = lazy(() =>
  import('./HardwareTurntable3D').then((m) => ({ default: m.HardwareTurntable3D })),
);

interface HardwareConfiguratorProps {
  initialModelId?: string | null;
  onCreateSealRecord: (record: SealRecord) => void;
  onInspectSeal: (sealCode: string) => void;
}

const DEFAULT_ADDONS = SECURITY_ADDONS.filter((a) => a.includedByDefault).map((a) => a.id);

export const HardwareConfigurator: React.FC<HardwareConfiguratorProps> = ({
  initialModelId,
  onCreateSealRecord,
  onInspectSeal,
}) => {
  const startModel = getDeviceById(initialModelId ?? HARDWARE_MODELS[0].id);
  const [activeKitId, setActiveKitId] = useState<string | null>(null);
  const [modelId, setModelId] = useState<string>(startModel.id);
  const [gradeId, setGradeId] = useState<ConditionGradeId>('a-grade');
  const [storageId, setStorageId] = useState<string>(
    startModel.storageTiers[1]?.id ?? startModel.storageTiers[0].id,
  );
  const [colorId, setColorId] = useState<string>(startModel.colors[0].id);
  const [addonIds, setAddonIds] = useState<string[]>(DEFAULT_ADDONS);
  const [tradeInDeviceId, setTradeInDeviceId] = useState<string>('none');
  const [tradeInCondition, setTradeInCondition] = useState<TradeInCondition>('flawless');
  const [paymentMethod, setPaymentMethod] = useState<'payid' | 'card'>('payid');
  const [b2bInvoiceEnabled, setB2bInvoiceEnabled] = useState<boolean>(false);
  const [b2bAbnRef, setB2bAbnRef] = useState<string>('');
  const [dispatchPostcode, setDispatchPostcode] = useState<string>('');
  const [postcodeError, setPostcodeError] = useState<string | null>(null);
  const [generatedSeal, setGeneratedSeal] = useState<SealRecord | null>(null);

  useEffect(() => {
    if (initialModelId) {
      const next = getDeviceById(initialModelId);
      setActiveKitId(null);
      setModelId(next.id);
      setStorageId(next.storageTiers[0].id);
      setColorId(next.colors[0].id);
      setGeneratedSeal(null);
    }
  }, [initialModelId]);

  const activeKit = useMemo(
    () => SOVEREIGN_KITS.find((k) => k.id === activeKitId) ?? null,
    [activeKitId],
  );
  const selectedModel = useMemo(() => getDeviceById(modelId), [modelId]);
  const selectedGrade = useMemo(() => getGradeById(gradeId), [gradeId]);
  const selectedStorage = useMemo(
    () =>
      selectedModel.storageTiers.find((s) => s.id === storageId) ??
      selectedModel.storageTiers[0],
    [selectedModel, storageId],
  );
  const selectedColor = useMemo(
    () => selectedModel.colors.find((c) => c.id === colorId) ?? selectedModel.colors[0],
    [selectedModel, colorId],
  );
  const selectedTradeInDevice = useMemo(
    () => TRADE_IN_DEVICES.find((d) => d.id === tradeInDeviceId) ?? TRADE_IN_DEVICES[0],
    [tradeInDeviceId],
  );
  const tradeInCreditAud = useMemo(
    () => calculateTradeInCreditAud(tradeInDeviceId, tradeInCondition),
    [tradeInDeviceId, tradeInCondition],
  );

  const config: HardwareConfiguration = useMemo(
    () => ({
      modelId: selectedModel.id,
      gradeId,
      storageId: selectedStorage.id,
      colorId: selectedColor.id,
      addonIds,
      paymentMethod,
      bundleCreditAud: activeKit ? activeKit.savingsAud : 0,
      tradeInCreditAud,
    }),
    [
      selectedModel.id,
      gradeId,
      selectedStorage.id,
      selectedColor.id,
      addonIds,
      paymentMethod,
      activeKit,
      tradeInCreditAud,
    ],
  );

  const price = useMemo(() => calculateHardwarePrice(config), [config]);

  const handleApplyKit = (kit: SovereignKitPreset) => {
    setActiveKitId(kit.id);
    setModelId(kit.modelId);
    setGradeId(kit.gradeId);
    setStorageId(kit.storageId);
    setColorId(kit.colorId);
    setAddonIds([...kit.addonIds]);
    if (kit.b2bRecommended) {
      setB2bInvoiceEnabled(true);
    }
    setGeneratedSeal(null);
  };

  const handleSelectModel = (nextModelId: string) => {
    const next = getDeviceById(nextModelId);
    setActiveKitId(null);
    setModelId(next.id);
    setStorageId(next.storageTiers[0].id);
    setColorId(next.colors[0].id);
    setGeneratedSeal(null);
  };

  const handleToggleAddon = (id: string) => {
    setActiveKitId(null);
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setGeneratedSeal(null);
  };

  const handleReset = () => {
    setActiveKitId(null);
    setModelId(HARDWARE_MODELS[0].id);
    setGradeId('a-grade');
    setStorageId(HARDWARE_MODELS[0].storageTiers[1].id);
    setColorId(HARDWARE_MODELS[0].colors[0].id);
    setAddonIds(DEFAULT_ADDONS);
    setTradeInDeviceId('none');
    setTradeInCondition('flawless');
    setPaymentMethod('payid');
    setB2bInvoiceEnabled(false);
    setB2bAbnRef('');
    setDispatchPostcode('');
    setPostcodeError(null);
    setGeneratedSeal(null);
  };

  const handleReserveIntake = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = dispatchPostcode.trim();
    if (!/^\d{4}$/.test(cleaned)) {
      setPostcodeError('Enter a valid 4-digit Australian postcode (e.g., 3000, 2000, 4000).');
      return;
    }
    setPostcodeError(null);
    const code = generateSerializedSealCode('20261210');
    const record = createSealRecordFromConfig(code, config, `AU ${cleaned}`, {
      kitName: activeKit?.name,
      b2bAbnRef: b2bInvoiceEnabled ? b2bAbnRef.trim() || 'Requested' : undefined,
      tradeInDeviceLabel:
        tradeInCreditAud > 0 ? selectedTradeInDevice.label : undefined,
    });
    onCreateSealRecord(record);
    setGeneratedSeal(record);
  };

  return (
    <section
      aria-label="Sovereign Hardware Configurator"
      className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#243042] pb-6 mb-8">
        <div>
          <p className="font-mono text-xs tracking-[0.14em] text-[#3B82F6] uppercase">
            01. Sovereign Hardware Configurator · Live 360° Studio &amp; AUD Pricing
          </p>
          <h1 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl tracking-[0.03em] text-[#DCE3EC]">
            CONFIGURE YOUR VERIFIED ENDPOINT
          </h1>
          <p className="mt-2 font-sans text-sm sm:text-base text-[#8C9BB0] max-w-2xl">
            Start from a turnkey Sovereign Bundle or customize your device model, circular 40-point QA grade, encrypted storage, trade-in credit, and physical RF shielding.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 text-xs font-mono text-[#8C9BB0] hover:text-[#DCE3EC] bg-[#141A24] border border-[#243042] hover:border-[#3B82F6]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 chamfer-sm"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Configuration</span>
        </button>
      </div>

      {/* Main Two-Column Configurator Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN (7 cols): Turnkey Kits + Step-by-Step Hardware Options + Trade-In */}
        <div className="lg:col-span-7 space-y-8">
          {/* Turnkey Sovereign Starter Kits (High-Margin 1-Click Bundles) */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
              <div className="flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <h2 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC]">
                  Turnkey Sovereign Bundles
                </h2>
              </div>
              <span className="font-mono text-xs text-[#06B6D4]">
                Save up to $95 AUD · 1-Click Spec
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SOVEREIGN_KITS.map((kit) => {
                const active = activeKitId === kit.id;
                return (
                  <motion.button
                    key={kit.id}
                    type="button"
                    data-testid={`kit-preset-${kit.id}`}
                    whileTap={{ scale: 0.99 }}
                    aria-pressed={active}
                    onClick={() => handleApplyKit(kit)}
                    className={`text-left p-4 border transition-colors cursor-pointer chamfer-sm flex flex-col justify-between gap-2 ${
                      active
                        ? 'bg-[#1A2436] border-[#06B6D4]'
                        : 'bg-[#111722] border-[#243042] hover:border-[#3B82F6]/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase">
                        <span className="text-[#8C9BB0]">{kit.code} · {kit.audience}</span>
                        <span className="text-[#06B6D4] font-semibold tabular-nums">
                          -${kit.savingsAud}
                        </span>
                      </div>
                      <div className="mt-1 font-display font-bold uppercase text-xl text-[#DCE3EC] leading-tight">
                        {kit.name}
                      </div>
                      <p className="mt-1.5 font-sans text-xs text-[#8C9BB0] leading-snug">
                        {kit.summary}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#243042]/80 flex items-center justify-between font-mono text-[11px]">
                      <span className={active ? 'text-[#06B6D4] font-semibold' : 'text-[#8C9BB0]'}>
                        {active ? 'Bundle Applied' : 'Apply Bundle'}
                      </span>
                      <span className="text-[#64748B]">
                        {kit.b2bRecommended ? 'GST Ready' : 'PayID $0'}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="forensic-divider" />

          {/* Step 1: Device Model */}
          <div>
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC]">
                1. Device Model
              </h2>
              <span className="font-mono text-xs text-[#8C9BB0]">
                {HARDWARE_MODELS.length} Accurate 3D Targets
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HARDWARE_MODELS.map((device) => {
                const active = device.id === selectedModel.id;
                return (
                  <motion.button
                    key={device.id}
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    aria-pressed={active}
                    onClick={() => handleSelectModel(device.id)}
                    className={`relative text-left p-4 border transition-colors cursor-pointer chamfer-sm ${
                      active
                        ? 'bg-[#1A2436] border-[#3B82F6]'
                        : 'bg-[#141A24] border-[#243042] hover:border-[#3B82F6]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-sans text-base font-semibold text-[#DCE3EC]">
                        {device.name}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#06B6D4] tabular-nums shrink-0">
                        {formatAud(device.basePriceAud)}
                      </span>
                    </div>
                    <div className="mt-1.5 font-mono text-xs text-[#8C9BB0]">
                      {device.osLabel}
                    </div>
                    <p className="mt-2 font-sans text-xs text-[#8C9BB0] leading-relaxed">
                      {device.summary}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Condition Grade (for Pixels & Laptops) */}
          {selectedModel.supportsConditionGrades && (
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <h2 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC]">
                  2. Circular 40-Point QA Grade
                </h2>
                <span className="font-mono text-xs text-[#8C9BB0]">
                  ACL Warranty · {selectedGrade.warrantyMonths} Months
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CONDITION_GRADES.map((grade) => {
                  const active = grade.id === gradeId;
                  const deltaLabel =
                    grade.priceDeltaAud > 0
                      ? `+$${grade.priceDeltaAud} AUD`
                      : grade.priceDeltaAud < 0
                        ? `-$${Math.abs(grade.priceDeltaAud)} AUD`
                        : 'Base Price';
                  return (
                    <motion.button
                      key={grade.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      aria-pressed={active}
                      onClick={() => {
                        setActiveKitId(null);
                        setGradeId(grade.id);
                        setGeneratedSeal(null);
                      }}
                      className={`text-left p-4 border transition-colors cursor-pointer chamfer-sm ${
                        active
                          ? 'bg-[#1A2436] border-[#3B82F6]'
                          : 'bg-[#141A24] border-[#243042] hover:border-[#3B82F6]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold uppercase text-xl text-[#DCE3EC]">
                          {grade.label}
                        </span>
                        <span className="font-mono text-xs text-[#06B6D4] tabular-nums">
                          {deltaLabel}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-[#8C9BB0]">
                        {grade.batteryFloor} · {grade.warrantyMonths} mo ACL
                      </div>
                      <p className="mt-2 font-sans text-xs text-[#8C9BB0] leading-snug">
                        {grade.description}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3 & 4: Storage Tier & Color Variant */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC] mb-3">
                {selectedModel.supportsConditionGrades ? '3.' : '2.'} Storage Tier
              </h2>
              <div className="space-y-2.5">
                {selectedModel.storageTiers.map((tier) => {
                  const active = tier.id === selectedStorage.id;
                  return (
                    <motion.button
                      key={tier.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      aria-pressed={active}
                      onClick={() => {
                        setActiveKitId(null);
                        setStorageId(tier.id);
                        setGeneratedSeal(null);
                      }}
                      className={`w-full text-left px-4 py-3.5 border transition-colors flex items-center justify-between gap-4 cursor-pointer chamfer-sm ${
                        active
                          ? 'bg-[#1A2436] border-[#3B82F6]'
                          : 'bg-[#141A24] border-[#243042] hover:border-[#3B82F6]/50'
                      }`}
                    >
                      <div>
                        <div className="font-mono text-sm font-semibold text-[#DCE3EC]">
                          {tier.label}
                        </div>
                        <div className="font-sans text-xs text-[#8C9BB0] mt-0.5">
                          {tier.specNote}
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#06B6D4] tabular-nums shrink-0">
                        {tier.priceDeltaAud === 0 ? 'Included' : `+$${tier.priceDeltaAud} AUD`}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC] mb-3">
                {selectedModel.supportsConditionGrades ? '4.' : '3.'} Chassis Finish
              </h2>
              <div className="space-y-2.5">
                {selectedModel.colors.map((color) => {
                  const active = color.id === selectedColor.id;
                  return (
                    <motion.button
                      key={color.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      aria-pressed={active}
                      onClick={() => {
                        setColorId(color.id);
                        setGeneratedSeal(null);
                      }}
                      className={`w-full text-left px-4 py-3.5 border transition-colors flex items-center justify-between gap-4 cursor-pointer chamfer-sm ${
                        active
                          ? 'bg-[#1A2436] border-[#3B82F6]'
                          : 'bg-[#141A24] border-[#243042] hover:border-[#3B82F6]/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="w-6 h-6 border border-[#DCE3EC]/35 shrink-0"
                          style={{ backgroundColor: color.swatchHex }}
                        />
                        <span className="font-sans text-sm font-medium text-[#DCE3EC]">
                          {color.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#8C9BB0]">
                        {active ? 'Active Finish' : 'In Stock'}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 5: Physical Security Add-Ons */}
          <div>
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC]">
                {selectedModel.supportsConditionGrades ? '5.' : '4.'} Security Add-Ons &amp; RF Shielding
              </h2>
              <span className="font-mono text-xs text-[#8C9BB0] tabular-nums">
                {addonIds.length} Selected
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SECURITY_ADDONS.map((addon) => {
                const checked = addonIds.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`p-4 border flex items-start gap-3.5 transition-colors cursor-pointer chamfer-sm ${
                      checked
                        ? 'bg-[#1A2436] border-[#3B82F6]'
                        : 'bg-[#141A24] border-[#243042] hover:border-[#3B82F6]/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleAddon(addon.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 w-5 h-5 border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#2563EB] border-[#3B82F6] text-white'
                          : 'bg-[#080C12] border-[#475569]'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-sans text-sm font-semibold text-[#DCE3EC]">
                          {addon.name}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#06B6D4] tabular-nums shrink-0">
                          {addon.priceAud === 0 ? 'Included' : `+$${addon.priceAud} AUD`}
                        </span>
                      </div>
                      <p className="mt-1 font-sans text-xs text-[#8C9BB0] leading-snug">
                        {addon.description}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Step 6: Circular Buyback & Trade-In Credit Estimator */}
          <ForensicFrame chamfered className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-[#06B6D4]" />
                <h2 className="font-display font-bold uppercase text-2xl tracking-[0.03em] text-[#DCE3EC]">
                  {selectedModel.supportsConditionGrades ? '6.' : '5.'} Circular Buyback &amp; Trade-In Credit
                </h2>
              </div>
              <span className="font-mono text-xs font-semibold text-[#06B6D4] tabular-nums">
                {tradeInCreditAud > 0 ? `-${formatAud(tradeInCreditAud)} Credit` : 'Optional Offset'}
              </span>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#8C9BB0]">
              Trade in a previous Pixel, ThinkPad, or iPhone to cut upfront cost and feed our circular refurbishing pipeline. We ship a prepaid, unbranded AusPost Express return satchel with your new hardware.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-6">
                <label
                  htmlFor="trade-in-device"
                  className="block font-mono text-[11px] uppercase text-[#8C9BB0] mb-1.5"
                >
                  Trade-In Hardware Model
                </label>
                <select
                  id="trade-in-device"
                  data-testid="trade-in-device-select"
                  value={tradeInDeviceId}
                  onChange={(e) => {
                    setTradeInDeviceId(e.target.value);
                    setGeneratedSeal(null);
                  }}
                  className="w-full h-10 px-3 bg-[#080C12] border border-[#243042] focus:border-[#3B82F6] focus:outline-none font-mono text-xs text-[#DCE3EC]"
                >
                  {TRADE_IN_DEVICES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                      {item.baseBuybackAud > 0 ? ` (up to $${item.baseBuybackAud} AUD)` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-6">
                <div className="font-mono text-[11px] uppercase text-[#8C9BB0] mb-1.5">
                  Physical Condition
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {TRADE_IN_CONDITIONS.map((cond) => {
                    const active = tradeInCondition === cond.id;
                    const disabled = tradeInDeviceId === 'none';
                    return (
                      <button
                        key={cond.id}
                        type="button"
                        disabled={disabled}
                        aria-pressed={active && !disabled}
                        onClick={() => {
                          setTradeInCondition(cond.id);
                          setGeneratedSeal(null);
                        }}
                        className={`h-10 px-2 border font-mono text-[11px] transition-colors ${
                          disabled
                            ? 'bg-[#080C12]/60 border-[#1E293B] text-[#475569] cursor-not-allowed'
                            : active
                              ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC] cursor-pointer'
                              : 'bg-[#080C12] border-[#243042] text-[#8C9BB0] hover:text-[#DCE3EC] cursor-pointer'
                        }`}
                      >
                        {cond.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {tradeInCreditAud > 0 && (
              <div className="bg-[#080C12] border border-[#243042] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs">
                <span className="text-[#8C9BB0]">
                  Estimated Buyback ({selectedTradeInDevice.label} · {tradeInCondition.toUpperCase()})
                </span>
                <span className="text-[#06B6D4] font-semibold tabular-nums">
                  -{formatAud(tradeInCreditAud)} applied live
                </span>
              </div>
            )}
          </ForensicFrame>
        </div>

        {/* RIGHT COLUMN (5 cols): Accurate 360° Upright Centerpoint 3D Hardware Turntable + Live AUD Checkout */}
        <aside className="lg:col-span-5 lg:sticky lg:top-6">
          <ForensicFrame showRuler accent="cobalt" className="overflow-hidden">
            {/* Interactive 360° Continuous Upright Centerpoint Hardware Preview */}
            <ErrorBoundary
              fallback={
                <div className="relative h-72 sm:h-80 w-full bg-[#070B12] border-b border-[#243042] overflow-hidden">
                  <img
                    src={selectedModel.imagePath}
                    alt={selectedModel.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="relative h-72 sm:h-80 w-full bg-[#070B12] border-b border-[#243042] flex items-center justify-center font-mono text-xs text-[#8C9BB0]">
                    INITIALIZING 360° STUDIO TURNTABLE...
                  </div>
                }
              >
                <HardwareTurntable3D
                  modelId={selectedModel.id}
                  modelShortName={selectedModel.shortName}
                  swatchHex={selectedColor.swatchHex}
                  colorLabel={selectedColor.label}
                  storageLabel={selectedStorage.label}
                  className="h-72 sm:h-80 w-full border-b border-[#243042]"
                />
              </Suspense>
            </ErrorBoundary>

            <div className="p-6 space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#8C9BB0] uppercase">
                  <span>Live Build Summary · {price.warrantyMonths}-Mo ACL</span>
                  {activeKit && (
                    <span className="text-[#06B6D4] font-semibold">{activeKit.code}</span>
                  )}
                </div>
                <h3 className="mt-1 font-display font-bold uppercase text-3xl text-[#DCE3EC]">
                  {selectedModel.name}
                </h3>
              </div>

              {/* Itemized Real-Time AUD Breakdown */}
              <div className="space-y-2.5 border-t border-b border-[#243042] py-4 font-mono text-xs sm:text-sm tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#8C9BB0]">Base Hardware ({selectedModel.shortName})</span>
                  <span className="text-[#DCE3EC]">{formatAud(price.baseAud)}</span>
                </div>
                {selectedModel.supportsConditionGrades && (
                  <div className="flex justify-between">
                    <span className="text-[#8C9BB0]">QA Condition ({selectedGrade.label})</span>
                    <span className="text-[#DCE3EC]">
                      {price.gradeDeltaAud >= 0
                        ? `+${formatAud(price.gradeDeltaAud)}`
                        : `-${formatAud(Math.abs(price.gradeDeltaAud))}`}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#8C9BB0]">Storage ({selectedStorage.label})</span>
                  <span className="text-[#DCE3EC]">
                    {price.storageDeltaAud === 0 ? '$0 AUD' : `+${formatAud(price.storageDeltaAud)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C9BB0]">Security Add-Ons ({addonIds.length})</span>
                  <span className="text-[#06B6D4]">
                    {price.addonsAud === 0 ? '$0 AUD' : `+${formatAud(price.addonsAud)}`}
                  </span>
                </div>
                {price.bundleCreditAud > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#8C9BB0]">
                      Bundle Savings ({activeKit?.code})
                    </span>
                    <span className="text-[#06B6D4] font-semibold">
                      -{formatAud(price.bundleCreditAud)}
                    </span>
                  </div>
                )}
                {price.tradeInCreditAud > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#8C9BB0]">Circular Trade-In Credit</span>
                    <span className="text-[#06B6D4] font-semibold">
                      -{formatAud(price.tradeInCreditAud)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#8C9BB0]">
                    Settlement ({paymentMethod === 'payid' ? 'PayID Australia' : 'Stripe Link 1.75%'})
                  </span>
                  <span className={price.cardSurchargeAud === 0 ? 'text-[#06B6D4]' : 'text-[#DCE3EC]'}>
                    {price.cardSurchargeAud === 0
                      ? '$0 Surcharge'
                      : `+${formatAud(price.cardSurchargeAud)}`}
                  </span>
                </div>
              </div>

              {/* Payment Method Toggle */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={paymentMethod === 'payid'}
                  onClick={() => setPaymentMethod('payid')}
                  className={`py-2 px-3 text-xs font-mono border transition-colors cursor-pointer ${
                    paymentMethod === 'payid'
                      ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                      : 'bg-[#080C12] border-[#243042] text-[#8C9BB0]'
                  }`}
                >
                  PayID ($0 Surcharge)
                </button>
                <button
                  type="button"
                  aria-pressed={paymentMethod === 'card'}
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 px-3 text-xs font-mono border transition-colors cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-[#1A2436] border-[#3B82F6] text-[#DCE3EC]'
                      : 'bg-[#080C12] border-[#243042] text-[#8C9BB0]'
                  }`}
                >
                  Stripe Card Link
                </button>
              </div>

              {/* Animated Real-Time Total Readout */}
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="font-mono text-xs text-[#8C9BB0] uppercase">Total Price</div>
                  <div className="font-mono text-[11px] text-[#64748B] tabular-nums">
                    Includes {formatAud(price.gstIncludedAud, true)} GST
                  </div>
                </div>
                <AnimatedAudPrice
                  value={price.totalAud}
                  data-testid="configurator-total-aud"
                  className="font-mono text-3xl sm:text-4xl font-bold text-[#DCE3EC]"
                />
              </div>

              {/* Sovereign Intake Reference Generator Form */}
              <form onSubmit={handleReserveIntake} className="space-y-3 pt-2 border-t border-[#243042]">
                {/* B2B / Executive GST Tax Invoice Toggle */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      data-testid="b2b-invoice-toggle"
                      checked={b2bInvoiceEnabled}
                      onChange={(e) => {
                        setB2bInvoiceEnabled(e.target.checked);
                        setGeneratedSeal(null);
                      }}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 border flex items-center justify-center shrink-0 transition-colors ${
                        b2bInvoiceEnabled
                          ? 'bg-[#2563EB] border-[#3B82F6] text-white'
                          : 'bg-[#080C12] border-[#475569]'
                      }`}
                    >
                      {b2bInvoiceEnabled && <Check className="w-3 h-3" />}
                    </span>
                    <Building2 className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
                    <span className="font-mono text-xs text-[#DCE3EC]">
                      B2B / Executive GST Tax Invoice (ABN)
                    </span>
                  </label>
                  {b2bInvoiceEnabled && (
                    <input
                      type="text"
                      data-testid="b2b-abn-input"
                      value={b2bAbnRef}
                      onChange={(e) => setB2bAbnRef(e.target.value)}
                      placeholder="Optional Company Name or 11-digit ABN"
                      className="w-full h-9 px-3 bg-[#080C12] border border-[#243042] focus:border-[#3B82F6] focus:outline-none font-mono text-xs text-[#DCE3EC] placeholder:text-[#475569]"
                    />
                  )}
                </div>

                <div>
                  <label
                    htmlFor="dispatch-postcode"
                    className="block font-mono text-xs text-[#8C9BB0] uppercase mb-1.5"
                  >
                    AusPost Express Dispatch Postcode (AU)
                  </label>
                  <input
                    id="dispatch-postcode"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={dispatchPostcode}
                    onChange={(e) => {
                      setDispatchPostcode(e.target.value);
                      if (postcodeError) setPostcodeError(null);
                    }}
                    placeholder="e.g. 3000 (Melbourne) or 2000 (Sydney)"
                    className="w-full h-10 px-3.5 bg-[#080C12] border border-[#243042] focus:border-[#3B82F6] focus:outline-none font-mono text-sm text-[#DCE3EC] placeholder:text-[#475569]"
                  />
                  {postcodeError && (
                    <p role="alert" className="mt-1.5 font-sans text-xs text-rose-400">
                      {postcodeError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full h-11 px-4 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-mono text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Generate Sovereign Intake &amp; Seal Code</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Confirmation Receipt & Instant Handoff to Tracking Portal */}
              {generatedSeal && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  data-testid="generated-seal-receipt"
                  className="bg-[#080C12] border border-[#10B981]/50 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#10B981]">
                        <ShieldCheck className="w-4 h-4" />
                        <span>INTAKE LOGGED · ZERO TELEMETRY</span>
                      </div>
                      <div className="mt-1 font-mono text-base font-bold text-[#06B6D4] tabular-nums">
                        {generatedSeal.sealCode}
                      </div>
                      <div className="mt-0.5 font-sans text-xs text-[#8C9BB0]">
                        Order {generatedSeal.orderRef} · {formatAud(generatedSeal.totalAud)}
                      </div>
                    </div>
                    <div className="p-1 bg-[#DCE3EC] shrink-0">
                      <QrCodeSvg
                        value={`https://deadbolttech.com.au/verify?seal=${generatedSeal.sealCode}`}
                        size={52}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectSeal(generatedSeal.sealCode)}
                    className="w-full py-2 px-3 bg-[#141A24] hover:bg-[#1A2436] border border-[#3B82F6]/70 text-[#DCE3EC] font-mono text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Open {generatedSeal.sealCode} in Tracking Portal →
                  </button>
                </motion.div>
              )}
            </div>
          </ForensicFrame>
        </aside>
      </div>
    </section>
  );
};
