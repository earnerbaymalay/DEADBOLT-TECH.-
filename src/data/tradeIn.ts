export type TradeInCondition = 'flawless' | 'good' | 'cracked';

export interface TradeInDevice {
  id: string;
  label: string;
  category: 'pixel' | 'laptop' | 'apple';
  baseBuybackAud: number;
}

export const TRADE_IN_DEVICES: readonly TradeInDevice[] = [
  { id: 'none', label: 'No Trade-In Device', category: 'pixel', baseBuybackAud: 0 },
  { id: 'pixel-8-pro', label: 'Google Pixel 8 Pro (Unlocked)', category: 'pixel', baseBuybackAud: 440 },
  { id: 'pixel-8', label: 'Google Pixel 8 (Unlocked)', category: 'pixel', baseBuybackAud: 330 },
  { id: 'pixel-7-pro', label: 'Google Pixel 7 Pro (Unlocked)', category: 'pixel', baseBuybackAud: 270 },
  { id: 'pixel-7a', label: 'Google Pixel 7 / 7a (Unlocked)', category: 'pixel', baseBuybackAud: 200 },
  { id: 'thinkpad-x1-prev', label: 'ThinkPad X1 Carbon Gen 9/10', category: 'laptop', baseBuybackAud: 560 },
  { id: 'iphone-15-pro', label: 'iPhone 14 Pro / 15 Pro (Unlocked)', category: 'apple', baseBuybackAud: 620 },
] as const;

export const TRADE_IN_CONDITIONS: readonly {
  id: TradeInCondition;
  label: string;
  multiplier: number;
  note: string;
}[] = [
  {
    id: 'flawless',
    label: 'Flawless',
    multiplier: 1.0,
    note: 'Clean glass, 88%+ battery, full function',
  },
  {
    id: 'good',
    label: 'Good Wear',
    multiplier: 0.82,
    note: 'Light casing scuffs, clean screen',
  },
  {
    id: 'cracked',
    label: 'Cracked Screen',
    multiplier: 0.48,
    note: 'Powers on, display/glass cracked (refurb candidate)',
  },
] as const;

export function calculateTradeInCreditAud(
  deviceId: string,
  condition: TradeInCondition,
): number {
  const device = TRADE_IN_DEVICES.find((d) => d.id === deviceId);
  if (!device || device.baseBuybackAud <= 0) return 0;
  const cond = TRADE_IN_CONDITIONS.find((c) => c.id === condition) ?? TRADE_IN_CONDITIONS[0];
  // Round to nearest $5 AUD for clean pricing
  return Math.round((device.baseBuybackAud * cond.multiplier) / 5) * 5;
}
