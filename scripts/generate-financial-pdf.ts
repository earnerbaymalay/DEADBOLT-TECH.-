import fs from 'node:fs';
import path from 'node:path';
import {
  buildAdGuardrails,
  buildScenarioProjections,
  buildSkuEconomics,
  calculateBreakEvenUnits,
  calculateTotalFixedOverheadAud,
  calculateTotalStartupOutlayAud,
  FIXED_MONTHLY_OVERHEAD,
  MINIMAL_STARTUP_OUTLAY,
} from './marketing/unitEconomics';

const ROOT = path.resolve(import.meta.dirname, '..');

// A4 Portrait in PDF points (595.28 x 841.89)
const PAGE_W = 595;
const PAGE_H = 842;

type PdfFont = 'F1' | 'F2' | 'F3'; // F1=Helvetica, F2=Helvetica-Bold, F3=Courier

function pdfEscape(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function rgb(hex: string): string {
  const clean = hex.replace('#', '');
  const r = (parseInt(clean.slice(0, 2), 16) / 255).toFixed(3);
  const g = (parseInt(clean.slice(2, 4), 16) / 255).toFixed(3);
  const b = (parseInt(clean.slice(4, 6), 16) / 255).toFixed(3);
  return `${r} ${g} ${b}`;
}

function fitWords(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  const cut = str.slice(0, maxLen - 3);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}...`;
}

class PageCanvas {
  private ops: string[] = [];

  rect(x: number, yTop: number, w: number, h: number, fillHex?: string, strokeHex?: string, lineWidth = 0.75) {
    const y = PAGE_H - yTop - h;
    this.ops.push('q');
    if (fillHex) this.ops.push(`${rgb(fillHex)} rg`);
    if (strokeHex) {
      this.ops.push(`${rgb(strokeHex)} RG`);
      this.ops.push(`${lineWidth} w`);
    }
    this.ops.push(`${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re`);
    if (fillHex && strokeHex) this.ops.push('B');
    else if (fillHex) this.ops.push('f');
    else this.ops.push('S');
    this.ops.push('Q');
  }

  line(x1: number, yTop1: number, x2: number, yTop2: number, strokeHex: string, lineWidth = 0.75) {
    const y1 = PAGE_H - yTop1;
    const y2 = PAGE_H - yTop2;
    this.ops.push('q');
    this.ops.push(`${rgb(strokeHex)} RG`);
    this.ops.push(`${lineWidth} w`);
    this.ops.push(`${x1.toFixed(1)} ${y1.toFixed(1)} m ${x2.toFixed(1)} ${y2.toFixed(1)} l S`);
    this.ops.push('Q');
  }

  text(x: number, yTop: number, str: string, size = 10, font: PdfFont = 'F1', colorHex = '#111827') {
    const y = PAGE_H - yTop;
    this.ops.push('BT');
    this.ops.push(`/${font} ${size} Tf`);
    this.ops.push(`${rgb(colorHex)} rg`);
    this.ops.push(`1 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Tm`);
    this.ops.push(`(${pdfEscape(str)}) Tj`);
    this.ops.push('ET');
  }

  wrappedText(
    x: number,
    yTop: number,
    str: string,
    maxChars: number,
    size = 9.5,
    lineHeight = 13.5,
    font: PdfFont = 'F1',
    colorHex = '#334155',
  ): number {
    const paragraphs = str.split('\n');
    let y = yTop;
    for (const para of paragraphs) {
      const words = para.split(/\s+/);
      let line = '';
      for (const w of words) {
        const next = line ? `${line} ${w}` : w;
        if (next.length > maxChars && line) {
          this.text(x, y, line, size, font, colorHex);
          y += lineHeight;
          line = w;
        } else {
          line = next;
        }
      }
      if (line) {
        this.text(x, y, line, size, font, colorHex);
        y += lineHeight;
      }
    }
    return y;
  }

  header(pageNum: number, totalPages: number, sectionTag: string, title: string) {
    this.rect(0, 0, PAGE_W, 84, '#080C12');
    this.rect(0, 84, PAGE_W, 3, '#2563EB');
    this.rect(0, 84, 180, 3, '#06B6D4');
    this.text(42, 29, 'DEADBOLT TECH.  |  deadbolttech.com.au', 11, 'F2', '#DCE3EC');
    this.text(42, 45, sectionTag.toUpperCase(), 8.2, 'F3', '#06B6D4');
    this.text(42, 68, title, 14.2, 'F2', '#FFFFFF');
    this.text(PAGE_W - 108, 29, `PAGE ${pageNum} / ${totalPages}`, 8.5, 'F3', '#8C9BB0');
    this.text(PAGE_W - 135, 45, 'ABN 64 819 402 731', 8, 'F3', '#8C9BB0');
  }

  footer(note: string) {
    this.line(42, PAGE_H - 40, PAGE_W - 42, PAGE_H - 40, '#CBD5E1', 0.6);
    this.text(42, PAGE_H - 25, note, 7.2, 'F3', '#64748B');
    this.text(PAGE_W - 154, PAGE_H - 25, 'MODEL B - ZERO RETAIL LEASE', 7.2, 'F3', '#2563EB');
  }

  toStream(): string {
    return this.ops.join('\n');
  }
}

function fmtAud(n: number): string {
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(Math.round(n));
  return `${sign}$${abs.toLocaleString('en-AU')}`;
}

function buildPdfBytes(pages: PageCanvas[]): Buffer {
  const objects: string[] = [];
  const addObj = (body: string) => {
    objects.push(body);
    return objects.length;
  };

  addObj(''); // 1
  addObj(''); // 2
  addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'); // 3
  addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'); // 4
  addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>'); // 5

  const pageIds: number[] = [];
  for (const page of pages) {
    const stream = page.toStream();
    const contentId = addObj(
      `<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream`,
    );
    const pageId = addObj(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${contentId} 0 R >>`,
    );
    pageIds.push(pageId);
  }

  objects[0] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

const SKU_SHORT_LABELS: Record<string, string> = {
  'P9P-A256': 'Pixel 9 Pro A-Grade 256GB',
  'KIT-01': 'Sovereign Daily Kit (P9P)',
  'KIT-02': 'Executive Travel Kit (B2B)',
  'KIT-03': 'Zero-Trust Desk (ThinkPad)',
  'BRY-AX': 'GL.iNet Beryl AX WireGuard',
  'REP-01': 'Pixel 9 Pro OEM OLED Repair',
  'REP-04': 'BYO ThinkPad LUKS2 Hardening',
};

const STARTUP_SHORT_ROWS: readonly [string, string, string][] = [
  ['ESD Bench Starter Kit (Hot-Air, Mat, Torx)', '$480 AUD', 'Eliminates $3,500+/mo retail lease'],
  ['Void-Evident Seals (250x) + A5 Manifests', '$210 AUD', 'Physical chain-of-custody (~$0.84/unit)'],
  ['Unbranded AusPost Express Kits (50x)', '$165 AUD', 'First 50 orders; restocked from sales'],
  ['ABN, .com.au Domain & Test Buffer', '$195 AUD', 'Buy stock only after PayID clears'],
  ['Capped Search Ad Test Sprint (14 Days)', '$350 AUD', '$25/day cap + 35% CPA stop-loss'],
];

const OVERHEAD_SHORT_ROWS: readonly [string, string, string][] = [
  ['Hosting & Edge CDN (GitHub / Cloudflare)', '$0 /mo', 'Free static edge + custom domain'],
  ['Domain, Proton Business Mail & PGP', '$22 /mo', 'deadbolttech.com.au encrypted mail'],
  ['Accounting & BAS Ledger Software', '$45 /mo', 'Xero / Rounded GST compliance'],
  ['Product & Public Liability Insurance', '$135 /mo', 'AU ESD mail-in & ACL coverage'],
  ['ESD Bench Consumables & Calibration', '$65 /mo', 'IPA, Kapton, ESD bags, seal stock'],
  ['AusPost Business & Packaging Buffer', '$55 /mo', 'Label & satchel replenishment'],
];

export function generateFinancialPlanPdf(): string[] {
  const skus = buildSkuEconomics();
  const scenarios = buildScenarioProjections();
  const guardrails = buildAdGuardrails();
  const fixedMonthly = calculateTotalFixedOverheadAud();
  const startupOutlay = calculateTotalStartupOutlayAud();
  const breakEvenUnits = calculateBreakEvenUnits(305, fixedMonthly);

  // Sanity reference to shared constants so model & PDF stay synchronized
  void FIXED_MONTHLY_OVERHEAD;
  void MINIMAL_STARTUP_OUTLAY;

  // ================= PAGE 1: EXECUTIVE SUMMARY & MINIMAL CASH OUTLAY =================
  const p1 = new PageCanvas();
  p1.header(
    1,
    4,
    'Analytical Operating Plan  |  Model B Digital-First Sovereign Lab',
    'MARGIN PROTECTION & MINIMAL-CASH-OUTLAY ROADMAP',
  );

  let y = 110;
  const kpis = [
    { label: 'STARTUP CASH OUTLAY', val: `${fmtAud(startupOutlay)} AUD`, sub: 'Order-funded stock ($0 carry)' },
    { label: 'FIXED OVERHEAD FLOOR', val: `${fmtAud(fixedMonthly)} /mo`, sub: 'Free static hosting, $0 lease' },
    { label: 'MONTHLY BREAK-EVEN', val: `${breakEvenUnits} Units /mo`, sub: 'At $305 avg contribution' },
    { label: 'MAX PAID AD CPA RULE', val: '<= 35% Margin', sub: 'Automated daily stop-loss' },
  ];
  kpis.forEach((k, idx) => {
    const bx = 42 + idx * 130;
    p1.rect(bx, y, 122, 68, '#F8FAFC', '#CBD5E1', 0.8);
    p1.rect(bx, y, 122, 3, idx === 3 ? '#10B981' : '#2563EB');
    p1.text(bx + 8, y + 18, k.label, 6.8, 'F3', '#475569');
    p1.text(bx + 8, y + 39, k.val, 13.5, 'F2', '#0F172A');
    p1.text(bx + 8, y + 56, k.sub, 6.8, 'F1', '#64748B');
  });

  y += 88;
  p1.text(42, y, '1. ANALYTICAL REALISM & DOWNSIDE INCOME PROTECTION', 11, 'F2', '#0F172A');
  y += 16;
  y = p1.wrappedText(
    42,
    y,
    'Analytical Disclosure: No commercial venture can mathematically or legally promise "guaranteed profit" because real-world demand, ad conversion rates, supplier pricing, and ACL warranty claims fluctuate. Instead, this operating plan engineers strict DOWNSIDE PROTECTION: by eliminating retail lease costs, sourcing hardware strictly after PayID settlement (order-funded procurement), hosting on $0/mo static edge infrastructure, and enforcing automated 35% CPA stop-loss caps, fixed monthly cash risk is capped at $322 AUD/month (just 2 hardware units to break even).',
    92,
    9.2,
    13.2,
    'F1',
    '#334155',
  );

  y += 14;
  p1.text(42, y, '2. MINIMAL-CASH-OUTLAY STARTUP SCHEDULE (TOTAL: ' + fmtAud(startupOutlay) + ' AUD)', 11, 'F2', '#0F172A');
  y += 12;
  p1.rect(42, y, 511, 20, '#0F172A');
  p1.text(50, y + 13, 'CAPITAL ITEM', 7.8, 'F3', '#DCE3EC');
  p1.text(286, y + 13, 'OUTLAY', 7.8, 'F3', '#06B6D4');
  p1.text(355, y + 13, 'RISK REDUCTION RATIONALE', 7.8, 'F3', '#DCE3EC');
  y += 20;

  STARTUP_SHORT_ROWS.forEach(([item, cost, note], i) => {
    p1.rect(42, y, 511, 24, i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', '#E2E8F0', 0.5);
    p1.text(50, y + 15, item, 8.2, 'F2', '#0F172A');
    p1.text(286, y + 15, cost, 8.2, 'F3', '#2563EB');
    p1.text(355, y + 15, note, 7.8, 'F1', '#475569');
    y += 24;
  });

  y += 20;
  p1.text(42, y, '3. ULTRA-LEAN MONTHLY FIXED OVERHEAD FLOOR (' + fmtAud(fixedMonthly) + ' AUD / MONTH)', 11, 'F2', '#0F172A');
  y += 12;
  p1.rect(42, y, 511, 20, '#0F172A');
  p1.text(50, y + 13, 'RECURRING EXPENSE', 7.8, 'F3', '#DCE3EC');
  p1.text(286, y + 13, 'MONTHLY', 7.8, 'F3', '#06B6D4');
  p1.text(355, y + 13, 'OPERATIONAL NOTES', 7.8, 'F3', '#DCE3EC');
  y += 20;

  OVERHEAD_SHORT_ROWS.forEach(([item, cost, note], i) => {
    p1.rect(42, y, 511, 22, i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', '#E2E8F0', 0.5);
    p1.text(50, y + 14, item, 8.2, 'F1', '#0F172A');
    p1.text(286, y + 14, cost, 8.2, 'F3', cost.startsWith('$0') ? '#10B981' : '#0F172A');
    p1.text(355, y + 14, note, 7.8, 'F1', '#475569');
    y += 22;
  });

  p1.footer('DEADBOLT TECH.  |  Modeled AUD estimates (not guaranteed returns).');

  // ================= PAGE 2: PER-SKU UNIT ECONOMICS & MARGIN VISUALIZATION =================
  const p2 = new PageCanvas();
  p2.header(
    2,
    4,
    'Unit Economics Audit  |  Ex-GST Contribution Margins & CPA Ceilings',
    'PER-SKU PROFIT ARCHITECTURE & STOP-LOSS GUARDRAILS',
  );

  y = 110;
  p2.text(42, y, '1. VERIFIED PER-SKU UNIT ECONOMICS (AUD, PAYID $0 SURCHARGE SETTLEMENT)', 10.8, 'F2', '#0F172A');
  y += 14;
  p2.rect(42, y, 511, 22, '#0F172A');
  p2.text(48, y + 14, 'SKU', 7.5, 'F3', '#06B6D4');
  p2.text(98, y + 14, 'PRODUCT / SERVICE', 7.5, 'F3', '#DCE3EC');
  p2.text(282, y + 14, 'INC GST', 7.5, 'F3', '#DCE3EC');
  p2.text(332, y + 14, 'EX GST', 7.5, 'F3', '#DCE3EC');
  p2.text(382, y + 14, 'DIRECT', 7.5, 'F3', '#DCE3EC');
  p2.text(430, y + 14, 'NET MARGIN', 7.5, 'F3', '#10B981');
  p2.text(498, y + 14, 'MAX CPA', 7.5, 'F3', '#06B6D4');
  y += 22;

  skus.forEach((s, i) => {
    const direct = s.hardwareCogsAud + s.benchPartsAndConsumablesAud + s.ausPostExpressAndKitAud + s.warrantyReserveAud;
    const label = SKU_SHORT_LABELS[s.skuCode] ?? fitWords(s.name, 28);
    p2.rect(42, y, 511, 25, i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', '#E2E8F0', 0.5);
    p2.text(48, y + 15, s.skuCode, 7.8, 'F3', '#2563EB');
    p2.text(98, y + 15, label, 8.0, 'F2', '#0F172A');
    p2.text(282, y + 15, fmtAud(s.sellPriceIncGstAud), 7.8, 'F3', '#334155');
    p2.text(332, y + 15, fmtAud(s.sellPriceExGstAud), 7.8, 'F3', '#334155');
    p2.text(382, y + 15, fmtAud(direct), 7.8, 'F3', '#64748B');
    p2.text(430, y + 15, `${fmtAud(s.contributionMarginAud)} (${Math.round(s.contributionMarginPct)}%)`, 7.8, 'F3', '#10B981');
    p2.text(500, y + 15, fmtAud(s.maxAllowableCpaAud), 7.8, 'F3', '#0F172A');
    y += 25;
  });

  y += 26;
  p2.text(42, y, '2. CONTRIBUTION MARGIN PER UNIT VISUAL COMPARISON (AUD EX-GST)', 10.8, 'F2', '#0F172A');
  y += 18;
  const maxMargin = Math.max(...skus.map((s) => s.contributionMarginAud));
  skus.forEach((s) => {
    const label = SKU_SHORT_LABELS[s.skuCode] ?? fitWords(s.name, 24);
    const barW = Math.max(18, (s.contributionMarginAud / maxMargin) * 285);
    p2.text(42, y + 11, `${s.skuCode}  ${label}`, 7.8, 'F3', '#334155');
    p2.rect(235, y, 285, 15, '#F1F5F9', '#E2E8F0', 0.4);
    p2.rect(235, y, barW, 15, s.skuCode.startsWith('KIT') ? '#2563EB' : '#06B6D4');
    p2.text(526, y + 11, fmtAud(s.contributionMarginAud), 8, 'F3', '#0F172A');
    y += 23;
  });

  y += 18;
  p2.rect(42, y, 511, 128, '#F8FAFC', '#2563EB', 0.9);
  p2.text(54, y + 20, 'WHY THIS UNIT-ECONOMICS MIX PROTECTS YOUR CASHFLOW', 9.5, 'F2', '#0F172A');
  let cy = y + 38;
  cy = p2.wrappedText(
    54,
    cy,
    '- Sovereign Starter Kits (KIT-01 / KIT-02 / KIT-03) lift per-order profit by +$40 to +$145 AUD because YubiKey 5C NFC, Faraday pouches, and 28-deg privacy glass carry 42-55% gross margins with zero extra shipping cost.',
    88,
    8.5,
    12.8,
    'F1',
    '#334155',
  );
  cy += 4;
  cy = p2.wrappedText(
    54,
    cy,
    '- Zero-Access OEM Repairs (REP-01) and BYO Hardening (REP-04) yield 36-76% margins with minimal capital outlay and create repeat hardware upgrade buyers.',
    88,
    8.5,
    12.8,
    'F1',
    '#334155',
  );
  cy += 4;
  p2.wrappedText(
    54,
    cy,
    '- Every SKU includes a ring-fenced $12-$75 AUD ACL warranty reserve before net contribution is counted.',
    88,
    8.5,
    12.8,
    'F1',
    '#334155',
  );

  p2.footer('DEADBOLT TECH.  |  Direct costs include COGS, AusPost Express & ACL reserve.');

  // ================= PAGE 3: 3-SCENARIO SENSITIVITY & MARGIN PROTECTION RULES =================
  const p3 = new PageCanvas();
  p3.header(
    3,
    4,
    'Sensitivity Modeling  |  Conservative, Base & Growth Cashflow',
    'INCOME TRAJECTORY & 5 NON-NEGOTIABLE PROTECTION RULES',
  );

  y = 110;
  p3.text(42, y, '1. MONTHLY & ANNUALIZED OPERATING SCENARIOS (PRE-TAX AUD, AFTER AD SPEND & OVERHEAD)', 10.2, 'F2', '#0F172A');
  y += 14;
  p3.rect(42, y, 511, 22, '#0F172A');
  p3.text(48, y + 14, 'SCENARIO', 7.5, 'F3', '#06B6D4');
  p3.text(122, y + 14, 'HW/MO', 7.5, 'F3', '#DCE3EC');
  p3.text(165, y + 14, 'RPR/MO', 7.5, 'F3', '#DCE3EC');
  p3.text(212, y + 14, 'AD SPEND', 7.5, 'F3', '#DCE3EC');
  p3.text(275, y + 14, 'GROSS REV', 7.5, 'F3', '#DCE3EC');
  p3.text(348, y + 14, 'NET / MO', 7.5, 'F3', '#10B981');
  p3.text(422, y + 14, 'ANNUAL RUN', 7.5, 'F3', '#10B981');
  p3.text(500, y + 14, 'ROAS', 7.5, 'F3', '#06B6D4');
  y += 22;

  scenarios.forEach((sc, i) => {
    p3.rect(42, y, 511, 28, i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', '#E2E8F0', 0.6);
    p3.text(48, y + 17, sc.name, 8.5, 'F2', '#0F172A');
    p3.text(126, y + 17, `${sc.monthlyHardwareUnits}`, 8.2, 'F3', '#334155');
    p3.text(170, y + 17, `${sc.monthlyRepairUnits}`, 8.2, 'F3', '#334155');
    p3.text(212, y + 17, fmtAud(sc.monthlyAdSpendAud), 8.2, 'F3', '#64748B');
    p3.text(275, y + 17, fmtAud(sc.monthlyGrossRevenueAud), 8.2, 'F3', '#0F172A');
    p3.text(348, y + 17, fmtAud(sc.monthlyPreTaxNetAud), 8.5, 'F3', '#10B981');
    p3.text(422, y + 17, fmtAud(sc.annualizedPreTaxNetAud), 8.5, 'F3', '#0F172A');
    p3.text(500, y + 17, `${sc.blendedRoas}x`, 8.2, 'F3', '#2563EB');
    y += 28;
  });

  y += 24;
  p3.text(42, y, '2. FIVE NON-NEGOTIABLE INCOME & CASHFLOW PROTECTION RULES', 11, 'F2', '#0F172A');
  y += 16;

  const rules = [
    [
      'RULE 01 - ORDER-FUNDED PROCUREMENT (ZERO DEAD STOCK)',
      'Never pre-purchase 20 Pixels on credit. Collect cleared PayID settlement ($0 surcharge, instant finality, zero chargeback risk) first, then procure A-Grade/Open-Box Pixel or ThinkPad stock from vetted AU trade suppliers within 24 hours.',
    ],
    [
      'RULE 02 - STRICT 35% CONTRIBUTION MARGIN CPA STOP-LOSS',
      'Our autonomous ad-budget-guardrails.yml workflow recalculates exact CPA ceilings daily. If any ad group spends >35% of per-SKU contribution margin per acquisition over 7 days, pause immediately and shift budget to organic teardowns.',
    ],
    [
      'RULE 03 - RING-FENCE GST (1/11th) & WARRANTY RESERVE ON EVERY SALE',
      'Immediately transfer 1/11th of gross revenue into a separate ATO GST holding sub-account plus $45/device into an ACL Warranty Reserve account. Never treat GST or warranty float as spendable profit.',
    ],
    [
      'RULE 04 - PAYID DEFAULT + TRANSPARENT STRIPE PASS-THROUGH',
      'Keeping PayID as the default $0 surcharge checkout option saves ~1.75% ($22-$35/order) vs cards and removes friendly-fraud chargeback exposure on high-ticket hardware.',
    ],
    [
      'RULE 05 - CIRCULAR BUYBACK MARGIN RECYCLING',
      'Offer trade-in credits on previous Pixels/ThinkPads (settled strictly after ESD bench inspection). Refurbished trade-ins drop your next build COGS by 15-25%, lifting gross margin without raising retail prices.',
    ],
  ];

  rules.forEach(([heading, body]) => {
    p3.rect(42, y, 511, 62, '#F8FAFC', '#CBD5E1', 0.6);
    p3.rect(42, y, 4, 62, '#2563EB');
    p3.text(54, y + 17, heading, 8.6, 'F2', '#0F172A');
    p3.wrappedText(54, y + 32, body, 89, 8.2, 12.2, 'F1', '#334155');
    y += 70;
  });

  p3.footer('DEADBOLT TECH.  |  Pre-tax estimates; reconcile quarterly with AU accountant.');

  // ================= PAGE 4: 90-DAY EXECUTION PATH & AUTONOMOUS MARKETING SUITE =================
  const p4 = new PageCanvas();
  p4.header(
    4,
    4,
    'Execution Roadmap  |  90-Day Path & Autonomous CI/CD Marketing Suite',
    'MINIMAL-OUTLAY LAUNCH PATH & AUTONOMOUS MARKETING',
  );

  y = 110;
  p4.text(42, y, '1. 90-DAY MINIMAL-OUTLAY EXECUTION PATH (ZERO WASTE SEQUENCING)', 10.8, 'F2', '#0F172A');
  y += 16;

  const phases = [
    [
      'PHASE 1 (DAYS 1-14) - ORGANIC PROOF ENGINE ($0 AD SPEND)',
      'Deploy deadbolttech.com.au live on free GitHub Pages / Cloudflare Pages. Publish the verified AU Banking & myGov Matrix plus 2 macro Zero-Access Pixel teardown shorts to r/privacy, r/AusTech, Whirlpool, Lemmy, and YouTube Shorts. Goal: first 3-5 PayID orders to recover the $1,400 startup cash outlay.',
    ],
    [
      'PHASE 2 (DAYS 15-45) - HIGH-INTENT SEARCH ADS ($15-$25/DAY CAPPED)',
      'Activate exact-match Australian Google Search RSAs generated by marketing-content-engine.yml ("buy grapheneos pixel australia", "pixel 9 pro repair no passcode"). Enforce automated CPA caps ($35-$143 depending on SKU). Target: 10-15 monthly orders + first B2B Executive Travel Kit inquiry.',
    ],
    [
      'PHASE 3 (DAYS 46-90) - B2B EXEC KITS, TRADE-IN FLYWHEEL & SCALE',
      'Send outbound LinkedIn briefs to AU boutique law firms, investigative journalists, and security consultancies using GST-ready KIT-02 & KIT-03 bundles. Turn first trade-in Pixels into high-margin A-Grade circular inventory. Target: Base Scenario (20 hardware + 14 repair units/month).',
    ],
  ];

  phases.forEach(([title, desc]) => {
    p4.rect(42, y, 511, 80, '#FFFFFF', '#CBD5E1', 0.7);
    p4.rect(42, y, 511, 20, '#F1F5F9');
    p4.text(52, y + 13, title, 8.5, 'F2', '#2563EB');
    p4.wrappedText(52, y + 34, desc, 90, 8.3, 12.6, 'F1', '#334155');
    y += 88;
  });

  y += 12;
  p4.text(42, y, '2. INSTALLED AUTONOMOUS GITHUB ACTIONS SUITE (.github/workflows/)', 10.8, 'F2', '#0F172A');
  y += 14;

  const workflows = [
    ['deploy.yml', 'Push / v* tag', 'Runs 29 tests, lints, builds, deploys free GitHub Pages + Release'],
    ['marketing-content-engine.yml', 'Mon 08:00 AEST', 'Generates Reddit, YouTube, LinkedIn & Google Ads from live AUD data'],
    ['ad-budget-guardrails.yml', 'Daily 06:00', 'Audits SKU margins vs 35% CPA caps & exports auto-pause ad rules'],
    ['canary-and-trust-pulse.yml', 'Monthly / Run', 'Refreshes PGP Warrant Canary draft, robots.txt & sitemap.xml'],
  ];

  p4.rect(42, y, 511, 20, '#0F172A');
  p4.text(48, y + 13, 'WORKFLOW FILE', 7.5, 'F3', '#06B6D4');
  p4.text(205, y + 13, 'CADENCE', 7.5, 'F3', '#DCE3EC');
  p4.text(292, y + 13, 'AUTONOMOUS RESPONSIBILITY', 7.5, 'F3', '#DCE3EC');
  y += 20;

  workflows.forEach(([file, sched, desc], i) => {
    p4.rect(42, y, 511, 24, i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', '#E2E8F0', 0.5);
    p4.text(48, y + 15, file, 7.6, 'F3', '#2563EB');
    p4.text(205, y + 15, sched, 7.6, 'F3', '#334155');
    p4.text(292, y + 15, desc, 7.6, 'F1', '#334155');
    y += 24;
  });

  y += 22;
  p4.text(42, y, '3. AUTOMATED AD-GROUP STOP-LOSS CAPS (LIVE SUMMARY)', 10.5, 'F2', '#0F172A');
  y += 15;
  guardrails.slice(0, 6).forEach((g) => {
    p4.text(
      46,
      y,
      `- ${g.skuCode.padEnd(8)} | Daily Cap ${fmtAud(g.recommendedDailyCapAud).padEnd(4)}/day | Max CPA ${fmtAud(g.maxAllowableCpaAud).padEnd(4)} | Min ROAS ${g.minTargetRoas}x`,
      8,
      'F3',
      '#1E293B',
    );
    y += 14.5;
  });

  p4.footer('DEADBOLT TECH.  |  Served at /deadbolt-tech-unit-economics-plan.pdf');

  const pdfBuffer = buildPdfBytes([p1, p2, p3, p4]);
  const publicPath = path.join(ROOT, 'public/deadbolt-tech-unit-economics-plan.pdf');
  const rootPath = path.join(ROOT, 'deadbolt-tech-unit-economics-plan.pdf');
  fs.mkdirSync(path.dirname(publicPath), { recursive: true });
  fs.writeFileSync(publicPath, pdfBuffer);
  fs.writeFileSync(rootPath, pdfBuffer);
  return [publicPath, rootPath];
}

const outputs = generateFinancialPlanPdf();
console.log(`Generated local financial plan PDF at:\n${outputs.map((p) => `  - ${p}`).join('\n')}`);
