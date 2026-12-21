export type FinancialScenario = 'conservative' | 'base' | 'upside';

export interface ScenarioPreset {
  label: string;
  y1Fpos: number;
  y2Fpos: number;
  y3Fpos: number;
  monthlyArpu: number;
  buyerTakeRate: number;
  gmvPerFpoLakh: number;
}

export interface FinancialYearRow {
  year: string;
  fpos: number;
  saasRevCr: number;
  facilitationRevCr: number;
  enterpriseApiRevCr: number;
  totalRevCr: number;
  totalCostCr: number;
  ebitdaCr: number;
  cumCashCr: number;
  totalRevLakh: number;
  totalCostLakh: number;
}

export interface FinancialModelResult {
  rows: FinancialYearRow[];
  breakEvenFpos: number;
  cacPerFpo: number;
  ltvCacRatio: number;
  peakFundingNeedCr: number;
}

export const SCENARIO_PRESETS: Record<FinancialScenario, ScenarioPreset> = {
  conservative: {
    label: 'Conservative',
    y1Fpos: 90,
    y2Fpos: 260,
    y3Fpos: 520,
    monthlyArpu: 2000,
    buyerTakeRate: 0.7,
    gmvPerFpoLakh: 22,
  },
  base: {
    label: 'Base Case',
    y1Fpos: 140,
    y2Fpos: 420,
    y3Fpos: 850,
    monthlyArpu: 2500,
    buyerTakeRate: 1.0,
    gmvPerFpoLakh: 28,
  },
  upside: {
    label: 'Upside Case',
    y1Fpos: 200,
    y2Fpos: 600,
    y3Fpos: 1200,
    monthlyArpu: 3000,
    buyerTakeRate: 1.2,
    gmvPerFpoLakh: 35,
  },
};

export const INITIAL_DEV_COST_LAKH = 65;
export const STEADY_MONTHLY_OPEX_INR = 3200000;
export const BLENDED_CAC_PER_FPO_INR = 14500;
export const AVG_FPO_RETENTION_MONTHS = 28;
export const SAAS_GROSS_MARGIN_PCT = 0.72;

/**
 * Pure, deterministic 3-year financial projection calculator for MandiMitra AI.
 * Clamps inputs defensively to safe economic bounds to avoid NaN/Infinity outputs.
 */
export function calculateFinancialModel(
  scenario: FinancialScenario,
  rawArpu: number,
  rawFpoScaleMult: number
): FinancialModelResult {
  const preset = SCENARIO_PRESETS[scenario];
  const arpu = Number.isFinite(rawArpu) ? Math.min(10000, Math.max(500, rawArpu)) : preset.monthlyArpu;
  const fpoScaleMult = Number.isFinite(rawFpoScaleMult)
    ? Math.min(3.0, Math.max(0.1, rawFpoScaleMult))
    : 1.0;

  const buildYear = (
    yr: number,
    fposRaw: number,
    teamCostLakh: number,
    cloudAiCostLakh: number,
    gtmCostLakh: number
  ) => {
    const fpos = Math.max(1, Math.round(fposRaw * fpoScaleMult));
    const avgActiveFpos = Math.round(fpos * (yr === 1 ? 0.55 : 0.76));
    const saasRevLakh = (avgActiveFpos * arpu * 12) / 100000;
    const gmvLakh = avgActiveFpos * preset.gmvPerFpoLakh * (yr === 1 ? 0.6 : 1.0);
    const facilitationRevLakh = gmvLakh * (preset.buyerTakeRate / 100);
    const enterpriseApiRevLakh = yr === 1 ? 12 : yr === 2 ? 48 : 115;

    const saasRevCr = Number((saasRevLakh / 100).toFixed(2));
    const facilitationRevCr = Number((facilitationRevLakh / 100).toFixed(2));
    const enterpriseApiRevCr = Number((enterpriseApiRevLakh / 100).toFixed(2));
    const totalRevCr = Number((saasRevCr + facilitationRevCr + enterpriseApiRevCr).toFixed(2));

    const initialDevLakh = yr === 1 ? INITIAL_DEV_COST_LAKH : 0;
    const totalCostLakh = initialDevLakh + teamCostLakh + cloudAiCostLakh + gtmCostLakh;
    const totalCostCr = Number((totalCostLakh / 100).toFixed(2));
    const ebitdaCr = Number((totalRevCr - totalCostCr).toFixed(2));

    return {
      year: `Year ${yr}`,
      fpos,
      saasRevCr,
      facilitationRevCr,
      enterpriseApiRevCr,
      totalRevCr,
      totalCostCr,
      ebitdaCr,
      totalRevLakh: Number((saasRevLakh + facilitationRevLakh + enterpriseApiRevLakh).toFixed(1)),
      totalCostLakh: Number(totalCostLakh.toFixed(1)),
    };
  };

  const baseYears = [
    buildYear(1, preset.y1Fpos, 115, 28, 42),
    buildYear(2, preset.y2Fpos, 220, 62, 110),
    buildYear(3, preset.y3Fpos, 345, 95, 165),
  ];

  let cumCashCr = 0;
  const rows: FinancialYearRow[] = baseYears.map((row) => {
    cumCashCr = Number((cumCashCr + row.ebitdaCr).toFixed(2));
    return { ...row, cumCashCr };
  });

  const contributionPerFpo =
    arpu * SAAS_GROSS_MARGIN_PCT +
    (preset.gmvPerFpoLakh * 100000 * (preset.buyerTakeRate / 100)) / 12;

  const breakEvenFpos = Math.ceil(STEADY_MONTHLY_OPEX_INR / Math.max(contributionPerFpo, 1));
  const ltvPerFpo = contributionPerFpo * AVG_FPO_RETENTION_MONTHS;
  const ltvCacRatio = Number((ltvPerFpo / BLENDED_CAC_PER_FPO_INR).toFixed(1));
  const peakFundingNeedCr = Number(Math.abs(Math.min(0, ...rows.map((r) => r.cumCashCr))).toFixed(2));

  return {
    rows,
    breakEvenFpos,
    cacPerFpo: BLENDED_CAC_PER_FPO_INR,
    ltvCacRatio,
    peakFundingNeedCr,
  };
}
