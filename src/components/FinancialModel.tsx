import React, { useMemo, useState } from 'react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
} from 'recharts';
import {
  SCENARIO_PRESETS,
  calculateFinancialModel,
  type FinancialScenario as Scenario,
} from '../utils/financialCalculations';

export function FinancialModel() {
  const [scenario, setScenario] = useState<Scenario>('base');
  const [arpu, setArpu] = useState<number>(SCENARIO_PRESETS.base.monthlyArpu);
  const [fpoScaleMult, setFpoScaleMult] = useState<number>(1.0);

  const selectScenario = (s: Scenario) => {
    setScenario(s);
    setArpu(SCENARIO_PRESETS[s].monthlyArpu);
    setFpoScaleMult(1.0);
  };

  const model = useMemo(
    () => calculateFinancialModel(scenario, arpu, fpoScaleMult),
    [scenario, arpu, fpoScaleMult]
  );

  return (
    <div className="space-y-8">
      {/* Assumption Warning Strip */}
      <div className="rounded-sm border border-ochre/30 bg-ochre-soft p-5">
        <p className="font-mono text-xs text-ochre font-medium">Disclosure: Hypothetical Financial Model (Not Audited Data)</p>
        <p className="mt-1.5 text-sm text-ink leading-relaxed max-w-4xl">
          All revenue, cost, CAC, and break-even projections below represent <strong>illustrative bottom-up modeling assumptions</strong> for <em>MandiMitra AI</em> across Maharashtra, Madhya Pradesh, and Uttar Pradesh—distinct from the verified national statistics cited elsewhere in this monograph. Adjust scenario presets and pricing sliders to stress-test unit economics.
        </p>
      </div>

      {/* Controls & Key Unit Economics */}
      <div className="rounded-sm border border-rule bg-white p-6 sm:p-8 print-shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-rule">
          <div>
            <p className="font-mono text-xs text-ink-muted">Figure 13.1 · Interactive 3-Year Operating Forecast (₹ Crore)</p>
            <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">
              MandiMitra AI — Financial Projections &amp; Break-Even Explorer
            </h3>
          </div>
          <div className="flex items-center gap-1 p-1 bg-paper-muted rounded-sm border border-rule no-print">
            {(['conservative', 'base', 'upside'] as Scenario[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => selectScenario(s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scenario === s ? 'bg-white text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {SCENARIO_PRESETS[s].label}
              </button>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-rule no-print">
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-ink font-medium">FPO Monthly SaaS ARPU</span>
              <span className="font-mono tabular-nums text-forest font-semibold">₹{arpu.toLocaleString('en-IN')} / month</span>
            </div>
            <input
              type="range"
              min={1500}
              max={4500}
              step={250}
              value={arpu}
              onChange={(e) => setArpu(Number(e.target.value))}
              className="w-full accent-[#1B4332] cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-ink font-medium">FPO Adoption Velocity Multiplier</span>
              <span className="font-mono tabular-nums text-forest font-semibold">{fpoScaleMult.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min={0.6}
              max={1.5}
              step={0.1}
              value={fpoScaleMult}
              onChange={(e) => setFpoScaleMult(Number(e.target.value))}
              className="w-full accent-[#1B4332] cursor-pointer"
            />
          </div>
        </div>

        {/* Derived KPI Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-paper rounded-sm border border-rule">
            <p className="font-mono text-[11px] text-ink-muted">Year 3 Total Revenue</p>
            <p className="font-serif text-2xl sm:text-3xl text-ink mt-1 tabular-nums">₹{model.rows[2].totalRevCr.toFixed(2)} Cr</p>
          </div>
          <div className="p-4 bg-paper rounded-sm border border-rule">
            <p className="font-mono text-[11px] text-ink-muted">Break-Even Active FPOs</p>
            <p className="font-serif text-2xl sm:text-3xl text-forest mt-1 tabular-nums">{model.breakEvenFpos.toLocaleString('en-IN')}</p>
          </div>
          <div className="p-4 bg-paper rounded-sm border border-rule">
            <p className="font-mono text-[11px] text-ink-muted">Est. LTV / CAC Ratio</p>
            <p className="font-serif text-2xl sm:text-3xl text-ink mt-1 tabular-nums">{model.ltvCacRatio.toFixed(1)}×</p>
          </div>
          <div className="p-4 bg-paper rounded-sm border border-rule">
            <p className="font-mono text-[11px] text-ink-muted">Peak Cash Trough</p>
            <p className="font-serif text-2xl sm:text-3xl text-clay mt-1 tabular-nums">₹{model.peakFundingNeedCr.toFixed(2)} Cr</p>
          </div>
        </div>

        {/* Dual Charts */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-ink-muted mb-3">Revenue vs. Total Operating Cost &amp; Net EBITDA (₹ Crore)</p>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={model.rows} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3DFD6" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: '#1A1917', fontSize: 12, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: '#E3DFD6' }} tickLine={false} />
                  <YAxis tick={{ fill: '#5C5850', fontSize: 11, fontFamily: 'IBM Plex Mono' }} tickFormatter={(v) => `₹${v}`} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E3DFD6', borderRadius: '2px', fontSize: '12px' }}
                    formatter={(val: unknown, name: unknown) => [`₹${Number(val).toFixed(2)} Cr`, String(name)]}
                  />
                  <Legend wrapperStyle={{ fontSize: '11.5px', fontFamily: 'Plus Jakarta Sans' }} />
                  <Bar dataKey="totalRevCr" name="Total Revenue (₹ Cr)" fill="#1B4332" radius={[2, 2, 0, 0]} barSize={32} />
                  <Bar dataKey="totalCostCr" name="Total Cost (₹ Cr)" fill="#C6BFB3" radius={[2, 2, 0, 0]} barSize={32} />
                  <Line type="monotone" dataKey="ebitdaCr" name="Annual EBITDA (₹ Cr)" stroke="#8F3424" strokeWidth={2.5} dot={{ r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-ink-muted mb-3">Revenue Stream Mix by Year (₹ Crore)</p>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={model.rows} margin={{ top: 10, right: 12, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3DFD6" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: '#1A1917', fontSize: 12, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: '#E3DFD6' }} tickLine={false} />
                  <YAxis tick={{ fill: '#5C5850', fontSize: 11, fontFamily: 'IBM Plex Mono' }} tickFormatter={(v) => `₹${v}`} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E3DFD6', borderRadius: '2px', fontSize: '12px' }}
                    formatter={(val: unknown, name: unknown) => [`₹${Number(val).toFixed(2)} Cr`, String(name)]}
                  />
                  <Legend wrapperStyle={{ fontSize: '11.5px', fontFamily: 'Plus Jakarta Sans' }} />
                  <Bar dataKey="saasRevCr" stackId="a" name="FPO SaaS" fill="#1B4332" barSize={42} />
                  <Bar dataKey="facilitationRevCr" stackId="a" name="Trade Fee" fill="#8C5A18" barSize={42} />
                  <Bar dataKey="enterpriseApiRevCr" stackId="a" name="Buyer/NBFC API" fill="#274469" radius={[2, 2, 0, 0]} barSize={42} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Summary Table */}
        <div className="mt-8 overflow-x-auto border-t border-rule pt-6">
          <table className="w-full text-left border-collapse min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-rule text-xs text-ink-muted">
                <th className="py-2.5 pr-4 font-medium">Financial Metric (Hypothetical)</th>
                {model.rows.map((r) => (
                  <th key={r.year} className="py-2.5 px-4 font-medium text-right font-mono">{r.year}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-rule font-mono tabular-nums text-xs sm:text-sm">
              <tr>
                <td className="py-2.5 pr-4 font-sans text-ink">Year-End Paying FPOs</td>
                {model.rows.map((r) => <td key={r.year} className="py-2.5 px-4 text-right text-ink">{r.fpos.toLocaleString('en-IN')}</td>)}
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-sans text-ink">FPO SaaS Subscriptions</td>
                {model.rows.map((r) => <td key={r.year} className="py-2.5 px-4 text-right text-ink">₹{r.saasRevCr.toFixed(2)} Cr</td>)}
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-sans text-ink">Buyer-Side Trade Facilitation</td>
                {model.rows.map((r) => <td key={r.year} className="py-2.5 px-4 text-right text-ink">₹{r.facilitationRevCr.toFixed(2)} Cr</td>)}
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-sans text-ink">Enterprise / NBFC Data APIs</td>
                {model.rows.map((r) => <td key={r.year} className="py-2.5 px-4 text-right text-ink">₹{r.enterpriseApiRevCr.toFixed(2)} Cr</td>)}
              </tr>
              <tr className="font-semibold bg-paper-muted/60">
                <td className="py-2.5 pr-4 font-sans text-ink">Total Annual Revenue</td>
                {model.rows.map((r) => <td key={r.year} className="py-2.5 px-4 text-right text-forest">₹{r.totalRevCr.toFixed(2)} Cr</td>)}
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-sans text-ink">Total Cost (Incl. ₹65L Yr-1 Build)</td>
                {model.rows.map((r) => <td key={r.year} className="py-2.5 px-4 text-right text-ink-muted">₹{r.totalCostCr.toFixed(2)} Cr</td>)}
              </tr>
              <tr className="font-semibold">
                <td className="py-2.5 pr-4 font-sans text-ink">Annual EBITDA / Operating Margin</td>
                {model.rows.map((r) => (
                  <td key={r.year} className={`py-2.5 px-4 text-right ${r.ebitdaCr >= 0 ? 'text-forest' : 'text-clay'}`}>
                    {r.ebitdaCr >= 0 ? '+' : ''}₹{r.ebitdaCr.toFixed(2)} Cr
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Baseline Assumptions Box */}
        <div className="mt-6 pt-5 border-t border-rule grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-ink-muted leading-relaxed">
          <div>
            <p className="font-medium text-ink mb-1">Initial Build Cost (₹65 Lakh)</p>
            <p>Voice/WhatsApp gateway, Bhashini integration, ICAR RAG pipeline, DPDP consent vault, and core web cockpit over Months 1–4.</p>
          </div>
          <div>
            <p className="font-medium text-ink mb-1">Blended CAC (₹14,500 / FPO)</p>
            <p>Assumes CBBO partnership onboarding (5–10 FPOs per cluster workshop) + 1–2 demo visits. Direct individual farmer CAC would be ~8× higher.</p>
          </div>
          <div>
            <p className="font-medium text-ink mb-1">Verified Anchor Benchmarks</p>
            <p>Total addressable base grounded in 10,000+ registered FPOs (Central Scheme, ₹6,865 Cr) with up to ₹18L/FPO management grant (REF-08).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
