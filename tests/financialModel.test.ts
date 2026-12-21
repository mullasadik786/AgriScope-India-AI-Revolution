import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateFinancialModel, SCENARIO_PRESETS } from '../src/utils/financialCalculations.ts';

describe('Financial Model Pure Calculations', () => {
  it('computes consistent revenue sums and cumulative cash across all 3 scenarios', () => {
    for (const scenario of ['conservative', 'base', 'upside'] as const) {
      const result = calculateFinancialModel(scenario, SCENARIO_PRESETS[scenario].monthlyArpu, 1.0);
      assert.equal(result.rows.length, 3);

      let runningCash = 0;
      for (const row of result.rows) {
        const summedRev = Number((row.saasRevCr + row.facilitationRevCr + row.enterpriseApiRevCr).toFixed(2));
        assert.equal(row.totalRevCr, summedRev, `${scenario} ${row.year} revenue sum mismatch`);
        const expectedEbitda = Number((row.totalRevCr - row.totalCostCr).toFixed(2));
        assert.equal(row.ebitdaCr, expectedEbitda, `${scenario} ${row.year} EBITDA mismatch`);
        runningCash = Number((runningCash + row.ebitdaCr).toFixed(2));
        assert.equal(row.cumCashCr, runningCash, `${scenario} ${row.year} cumulative cash mismatch`);
      }

      assert.ok(result.breakEvenFpos > 0, 'break-even FPO count must be positive');
      assert.ok(result.ltvCacRatio > 0, 'LTV/CAC must be positive');
      assert.ok(result.peakFundingNeedCr >= 0, 'peak funding need cannot be negative');
    }
  });

  it('scales monotonically across scenarios and ARPU increases', () => {
    const low = calculateFinancialModel('conservative', SCENARIO_PRESETS.conservative.monthlyArpu, 1.0);
    const base = calculateFinancialModel('base', SCENARIO_PRESETS.base.monthlyArpu, 1.0);
    const high = calculateFinancialModel('upside', SCENARIO_PRESETS.upside.monthlyArpu, 1.0);

    assert.ok(base.rows[2].totalRevCr > low.rows[2].totalRevCr);
    assert.ok(high.rows[2].totalRevCr > base.rows[2].totalRevCr);

    const lowArpu = calculateFinancialModel('base', 1500, 1.0);
    const highArpu = calculateFinancialModel('base', 4500, 1.0);
    assert.ok(highArpu.rows[2].saasRevCr > lowArpu.rows[2].saasRevCr);
    assert.ok(highArpu.breakEvenFpos < lowArpu.breakEvenFpos);
  });

  it('clamps extreme or invalid inputs safely without NaN or Infinity', () => {
    const weird = calculateFinancialModel('base', NaN, -99);
    assert.ok(Number.isFinite(weird.rows[2].totalRevCr));
    assert.ok(Number.isFinite(weird.breakEvenFpos));
    assert.ok(Number.isFinite(weird.ltvCacRatio));
    assert.ok(weird.rows[0].fpos >= 1);
  });
});
