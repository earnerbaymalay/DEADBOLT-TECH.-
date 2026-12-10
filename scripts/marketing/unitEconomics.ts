export interface SkuEconomics {
  skuCode: string;
  name: string;
  sellPriceIncGstAud: number;
  sellPriceExGstAud: number;
  hardwareCogsAud: number;
  benchPartsAndConsumablesAud: number;
  ausPostExpressAndKitAud: number;
  warrantyReserveAud: number;
  contributionMarginAud: number;
  contributionMarginPct: number;
  maxAllowableCpaAud: number;
}

export interface FixedMonthlyOverhead {
  item: string;
  monthlyAud: number;
  notes: string;
}

export interface ScenarioProjection {
  name: 'Conservative' | 'Base Target' | 'Growth';
  monthlyHardwareUnits: number;
  monthlyRepairUnits: number;
  monthlyKitAttachRate: number;
  monthlyAdSpendAud: number;
  monthlyGrossRevenueAud: number;
  monthlyContributionAud: number;
  monthlyFixedOverheadAud: number;
  monthlyPreTaxNetAud: number;
  annualizedPreTaxNetAud: number;
  blendedRoas: number;
}

export const FIXED_MONTHLY_OVERHEAD: readonly FixedMonthlyOverhead[] = [
  {
    item: 'Hosting & Edge CDN (GitHub Pages / Cloudflare)',
    monthlyAud: 0,
    notes: 'Free tier static edge + custom domain DNS',
  },
  {
    item: 'Domain, Proton Business Mail & PGP Auth',
    monthlyAud: 22,
    notes: 'deadbolttech.com.au + encrypted intake inbox',
  },
  {
    item: 'Accounting & BAS Ledger Software',
    monthlyAud: 45,
    notes: 'Xero / Rounded GST & ABN compliance',
  },
  {
    item: 'Product & Public Liability Insurance (AU)',
    monthlyAud: 135,
    notes: 'ESD mail-in electronics & ACL coverage',
  },
  {
    item: 'ESD Bench Consumables & Thermal Calibration',
    monthlyAud: 65,
    notes: 'IPA, Kapton, ESD bags, thermal paste, seal stock',
  },
  {
    item: 'AusPost MyPost Business & Return Buffer',
    monthlyAud: 55,
    notes: 'Packaging inventory & tracking label buffer',
  },
] as const;

export const MINIMAL_STARTUP_OUTLAY: readonly {
  item: string;
  costAud: number;
  rationale: string;
}[] = [
  {
    item: 'ESD Bench Starter Kit (Hot-Air, Mat, Torx, Torque)',
    costAud: 480,
    rationale: 'Home-bench lab eliminates $3,500+/mo retail lease completely',
  },
  {
    item: 'Initial Void-Evident Seal Strips (250×) + A5 Manifests',
    costAud: 210,
    rationale: 'Physical chain-of-custody moat at ~$0.84/order',
  },
  {
    item: 'AusPost Express Unbranded Satchels & Padded Boxes (50×)',
    costAud: 165,
    rationale: 'Covers first 50 dispatches; replenished from order cashflow',
  },
  {
    item: 'ABN Registration, Domain (.com.au) & Seed Test Buffer',
    costAud: 195,
    rationale: 'Zero-stock Model B: buy Pixel/ThinkPad only after PayID clears',
  },
  {
    item: 'Initial Capped Search Ad Test Budget (14-Day Sprint)',
    costAud: 350,
    rationale: '$25/day strict cap with automated 35% CPA stop-loss rule',
  },
] as const;

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function buildSkuEconomics(): readonly SkuEconomics[] {
  const raw = [
    {
      skuCode: 'P9P-A256',
      name: 'Pixel 9 Pro (A-Grade 256GB GrapheneOS)',
      sellPriceIncGstAud: 1219,
      hardwareCogsAud: 745,
      benchPartsAndConsumablesAud: 18,
      ausPostExpressAndKitAud: 24,
      warrantyReserveAud: 45,
    },
    {
      skuCode: 'KIT-01',
      name: 'Sovereign Daily Kit (P9P + YubiKey + Faraday)',
      sellPriceIncGstAud: 1347,
      hardwareCogsAud: 825,
      benchPartsAndConsumablesAud: 22,
      ausPostExpressAndKitAud: 24,
      warrantyReserveAud: 48,
    },
    {
      skuCode: 'KIT-02',
      name: 'Executive Clean Travel Kit (B2B Pixel 8a)',
      sellPriceIncGstAud: 1017,
      hardwareCogsAud: 585,
      benchPartsAndConsumablesAud: 20,
      ausPostExpressAndKitAud: 24,
      warrantyReserveAud: 40,
    },
    {
      skuCode: 'KIT-03',
      name: 'Zero-Trust Desk Bundle (ThinkPad X1 1TB)',
      sellPriceIncGstAud: 2008,
      hardwareCogsAud: 1280,
      benchPartsAndConsumablesAud: 28,
      ausPostExpressAndKitAud: 32,
      warrantyReserveAud: 75,
    },
    {
      skuCode: 'BRY-AX',
      name: 'GL.iNet Beryl AX (OpenWrt WireGuard)',
      sellPriceIncGstAud: 349,
      hardwareCogsAud: 168,
      benchPartsAndConsumablesAud: 12,
      ausPostExpressAndKitAud: 19,
      warrantyReserveAud: 16,
    },
    {
      skuCode: 'REP-01',
      name: 'Zero-Access Pixel 9 Pro OEM OLED Repair',
      sellPriceIncGstAud: 349,
      hardwareCogsAud: 145,
      benchPartsAndConsumablesAud: 16,
      ausPostExpressAndKitAud: 24,
      warrantyReserveAud: 18,
    },
    {
      skuCode: 'REP-04',
      name: 'BYO ThinkPad LUKS2 + TPM Hardening',
      sellPriceIncGstAud: 249,
      hardwareCogsAud: 0,
      benchPartsAndConsumablesAud: 14,
      ausPostExpressAndKitAud: 28,
      warrantyReserveAud: 12,
    },
  ] as const;

  return raw.map((item) => {
    // AU GST is 1/11th of GST-inclusive price; PayID is $0 surcharge
    const sellPriceExGstAud = round2(item.sellPriceIncGstAud / 1.1);
    const totalDirectCost =
      item.hardwareCogsAud +
      item.benchPartsAndConsumablesAud +
      item.ausPostExpressAndKitAud +
      item.warrantyReserveAud;
    const contributionMarginAud = round2(sellPriceExGstAud - totalDirectCost);
    const contributionMarginPct = round2((contributionMarginAud / sellPriceExGstAud) * 100);
    // Strict Margin Protection Rule: Paid acquisition CPA must never exceed 35% of contribution margin
    const maxAllowableCpaAud = Math.max(0, Math.floor(contributionMarginAud * 0.35));

    return {
      ...item,
      sellPriceExGstAud,
      contributionMarginAud,
      contributionMarginPct,
      maxAllowableCpaAud,
    };
  });
}

export function calculateTotalFixedOverheadAud(): number {
  return FIXED_MONTHLY_OVERHEAD.reduce((sum, row) => sum + row.monthlyAud, 0);
}

export function calculateTotalStartupOutlayAud(): number {
  return MINIMAL_STARTUP_OUTLAY.reduce((sum, row) => sum + row.costAud, 0);
}

export function calculateBreakEvenUnits(
  avgContributionPerUnitAud: number,
  fixedOverheadAud = calculateTotalFixedOverheadAud(),
): number {
  if (avgContributionPerUnitAud <= 0) return Number.POSITIVE_INFINITY;
  return Math.ceil(fixedOverheadAud / avgContributionPerUnitAud);
}

export function buildScenarioProjections(): readonly ScenarioProjection[] {
  const fixed = calculateTotalFixedOverheadAud();
  // Blended average ex-GST revenue & contribution across hardware + kits and repairs
  const avgHardwareRevIncGst = 1280;
  const avgHardwareContribution = 305;
  const avgKitMarginBoost = 42;
  const avgRepairRevIncGst = 285;
  const avgRepairContribution = 135;

  const configs: readonly {
    name: ScenarioProjection['name'];
    monthlyHardwareUnits: number;
    monthlyRepairUnits: number;
    monthlyKitAttachRate: number;
    monthlyAdSpendAud: number;
  }[] = [
    {
      name: 'Conservative',
      monthlyHardwareUnits: 8,
      monthlyRepairUnits: 6,
      monthlyKitAttachRate: 0.35,
      monthlyAdSpendAud: 450,
    },
    {
      name: 'Base Target',
      monthlyHardwareUnits: 20,
      monthlyRepairUnits: 14,
      monthlyKitAttachRate: 0.5,
      monthlyAdSpendAud: 1100,
    },
    {
      name: 'Growth',
      monthlyHardwareUnits: 42,
      monthlyRepairUnits: 28,
      monthlyKitAttachRate: 0.6,
      monthlyAdSpendAud: 2400,
    },
  ];

  return configs.map((c) => {
    const monthlyGrossRevenueAud = Math.round(
      c.monthlyHardwareUnits * avgHardwareRevIncGst +
        c.monthlyRepairUnits * avgRepairRevIncGst,
    );
    const monthlyContributionAud = Math.round(
      c.monthlyHardwareUnits *
        (avgHardwareContribution + avgKitMarginBoost * c.monthlyKitAttachRate) +
        c.monthlyRepairUnits * avgRepairContribution,
    );
    const monthlyPreTaxNetAud = monthlyContributionAud - fixed - c.monthlyAdSpendAud;
    const blendedRoas =
      c.monthlyAdSpendAud > 0 ? round2(monthlyGrossRevenueAud / c.monthlyAdSpendAud) : 0;

    return {
      ...c,
      monthlyGrossRevenueAud,
      monthlyContributionAud,
      monthlyFixedOverheadAud: fixed,
      monthlyPreTaxNetAud,
      annualizedPreTaxNetAud: monthlyPreTaxNetAud * 12,
      blendedRoas,
    };
  });
}

export interface AdGuardrailDecision {
  skuCode: string;
  name: string;
  contributionMarginAud: number;
  maxAllowableCpaAud: number;
  recommendedDailyCapAud: number;
  minTargetRoas: number;
  stopLossRule: string;
}

export function buildAdGuardrails(): readonly AdGuardrailDecision[] {
  return buildSkuEconomics().map((sku) => {
    const minTargetRoas =
      sku.maxAllowableCpaAud > 0
        ? round2(sku.sellPriceExGstAud / sku.maxAllowableCpaAud)
        : 0;
    const recommendedDailyCapAud =
      sku.contributionMarginAud >= 300 ? 25 : sku.contributionMarginAud >= 150 ? 15 : 10;

    return {
      skuCode: sku.skuCode,
      name: sku.name,
      contributionMarginAud: sku.contributionMarginAud,
      maxAllowableCpaAud: sku.maxAllowableCpaAud,
      recommendedDailyCapAud,
      minTargetRoas,
      stopLossRule: `Auto-pause ad group if 7-day CPA > $${sku.maxAllowableCpaAud} AUD or ROAS < ${minTargetRoas}x`,
    };
  });
}
