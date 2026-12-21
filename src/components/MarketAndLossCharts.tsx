import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from 'recharts';
import {
  EY_VALUE_POOL_SEGMENTS,
  POST_HARVEST_LOSSES,
  INTERNET_GROWTH_DATA,
} from '../data/reportData';

export function MarketSizingCharts() {
  return (
    <div className="space-y-8">
      {/* TAM / SAM / SOM Structural Breakdown */}
      <div className="rounded-sm border border-rule bg-white p-6 sm:p-8 print-shadow-none">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-rule">
          <div>
            <p className="font-mono text-xs text-ink-muted">Figure 5.1 · TAM / SAM / SOM Framework</p>
            <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">
              Addressable Opportunity vs. Active Commercialized Baseline
            </h3>
          </div>
          <span className="font-mono text-[11px] text-ochre">Mixed: Cited Benchmarks + Bottom-Up Assumptions</span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="p-5 bg-paper rounded-sm border border-rule">
            <p className="font-mono text-xs text-ink-muted">TAM · Total Addressable Market</p>
            <p className="font-serif text-3xl text-ink mt-2 tabular-nums">$24B – $35B</p>
            <p className="text-xs font-mono text-slate-ink mt-1">EY ($24B) / Bain ($30–35B) · REF-07</p>
            <p className="text-sm text-ink-muted mt-3 leading-relaxed">
              Multi-year digital value pools across supply chain, inputs, precision farming, agri-fintech, and traceability across 146.5M holdings.
            </p>
          </div>
          <div className="p-5 bg-forest-soft rounded-sm border border-forest/25">
            <p className="font-mono text-xs text-forest">SAM · Serviceable Available Market</p>
            <p className="font-serif text-3xl text-ink mt-2 tabular-nums">$3.4B – $4.8B</p>
            <p className="text-xs font-mono text-ochre mt-1">Illustrative Estimate (Bottom-Up)</p>
            <p className="text-sm text-ink-muted mt-3 leading-relaxed">
              Precision intelligence, market-linkage SaaS, &amp; embedded fintech slice accessible to software-first voice/FPO platforms (excluding physical grain/fertilizer COGS).
            </p>
          </div>
          <div className="p-5 bg-ochre-soft rounded-sm border border-ochre/25">
            <p className="font-mono text-xs text-ochre">SOM · 3-Year Obtainable Market</p>
            <p className="font-serif text-3xl text-ink mt-2 tabular-nums">₹25 Cr – ₹60 Cr</p>
            <p className="text-xs font-mono text-ochre mt-1">Assumption (~$3M–$7M ARR by Yr 3)</p>
            <p className="text-sm text-ink-muted mt-3 leading-relaxed">
              Capturable via 6%–10% penetration of the 10,000+ registered FPOs (~600–1,000 FPOs) plus buyer/NBFC API contracts across MH, MP, and UP.
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs text-ink-muted leading-relaxed">
          <strong className="font-medium text-ink">Reality Check:</strong> Industry trackers (Ken Research / trade benchmarks) estimate the active monetized commercial agritech revenue pool nearing <span className="font-mono tabular-nums text-ink">~$1B</span> currently—less than 4% of the EY/Bain structural ceiling. That gap reflects distribution friction and smallholder affordability, not lack of need.
        </p>
      </div>

      {/* Two side-by-side analytical charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* EY Segment Breakdown */}
        <div className="lg:col-span-7 rounded-sm border border-rule bg-white p-6 print-shadow-none">
          <p className="font-mono text-xs text-ink-muted">Figure 5.2 · EY Agritech Segment Value Pools ($B)</p>
          <h3 className="font-serif text-xl text-ink mt-1 mb-4">
            Long-Term Potential Breakdown ($24.2B Sum)
          </h3>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={EY_VALUE_POOL_SEGMENTS}
                layout="vertical"
                margin={{ top: 4, right: 28, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E3DFD6" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fill: '#5C5850', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  tickFormatter={(v) => `$${v}B`}
                  axisLine={{ stroke: '#E3DFD6' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="segment"
                  width={158}
                  tick={{ fill: '#1A1917', fontSize: 11.5, fontFamily: 'Plus Jakarta Sans' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#EFECE5' }}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E3DFD6',
                    borderRadius: '2px',
                    fontSize: '12px',
                    fontFamily: 'Plus Jakarta Sans',
                  }}
                  formatter={(value: unknown, _name: unknown, item: { payload?: { sharePct?: number } }) => [
                    `$${Number(value).toFixed(1)}B (${item?.payload?.sharePct ?? 0}% share)`,
                    'Value Pool',
                  ]}
                />
                <Bar dataKey="valueUsdBillion" radius={[0, 2, 2, 0]} barSize={22}>
                  {EY_VALUE_POOL_SEGMENTS.map((entry, idx) => (
                    <Cell
                      key={entry.segment}
                      fill={idx === 0 ? '#1B4332' : idx === 1 ? '#274469' : idx === 2 ? '#8C5A18' : '#7C7870'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-[11px] font-mono text-ink-muted">Source: Ernst &amp; Young (EY) agritech potential estimates · REF-07</p>
        </div>

        {/* Rural vs Urban Internet Users */}
        <div className="lg:col-span-5 rounded-sm border border-rule bg-white p-6 print-shadow-none">
          <p className="font-mono text-xs text-ink-muted">Figure 5.3 · IAMAI–Kantar Digital Readiness</p>
          <h3 className="font-serif text-xl text-ink mt-1 mb-4">
            Active Internet Users (Millions)
          </h3>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INTERNET_GROWTH_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3DFD6" vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#1A1917', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                  axisLine={{ stroke: '#E3DFD6' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#5C5850', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  tickFormatter={(v) => `${v}M`}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#EFECE5' }}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E3DFD6',
                    borderRadius: '2px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="ruralM" name="Rural Users (M)" fill="#1B4332" radius={[2, 2, 0, 0]} barSize={36} />
                <Bar dataKey="urbanM" name="Urban Users (M)" fill="#9E9A91" radius={[2, 2, 0, 0]} barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-[11px] font-mono text-ink-muted">
            Rural share rose from 55% (488M) to 57% (548M) · ~80% of shared-device users are rural · REF-11
          </p>
        </div>
      </div>
    </div>
  );
}

export function PostHarvestLossChart() {
  const [mode, setMode] = useState<'value' | 'pct'>('value');

  return (
    <div className="rounded-sm border border-rule bg-white p-6 sm:p-8 print-shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-rule">
        <div>
          <p className="font-mono text-xs text-ink-muted">Figure 6.1 · NABCONS / MoFPI Study (2020–2022 Baseline)</p>
          <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">
            Annual Post-Harvest Losses Across Commodity Groups
          </h3>
        </div>
        <div className="flex items-center gap-1 p-1 bg-paper-muted rounded-sm border border-rule no-print">
          <button
            type="button"
            onClick={() => setMode('value')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'value' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            ₹ Crore Value
          </button>
          <button
            type="button"
            onClick={() => setMode('pct')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'pct' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Loss % Upper Bound
          </button>
        </div>
      </div>

      <div className="mt-6 h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={POST_HARVEST_LOSSES} margin={{ top: 8, right: 16, left: 6, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E3DFD6" vertical={false} />
            <XAxis
              dataKey="category"
              tick={{ fill: '#1A1917', fontSize: 11.5, fontFamily: 'Plus Jakarta Sans' }}
              axisLine={{ stroke: '#E3DFD6' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#5C5850', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
              tickFormatter={(v) => (mode === 'value' ? `₹${Math.round(v / 1000)}k` : `${v}%`)}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: '#EFECE5' }}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E3DFD6',
                borderRadius: '2px',
                fontSize: '12px',
              }}
              formatter={(value: unknown, _name: unknown, item: { payload?: { lowPct?: number; highPct?: number; exampleCrop?: string } }) =>
                mode === 'value'
                  ? [`₹${Number(value).toLocaleString('en-IN')} Cr`, item?.payload?.exampleCrop ?? 'Annual Loss']
                  : [`${item?.payload?.lowPct}% – ${item?.payload?.highPct}%`, item?.payload?.exampleCrop ?? 'Loss Range']
              }
            />
            <Bar
              dataKey={mode === 'value' ? 'valueCrore' : 'highPct'}
              radius={[2, 2, 0, 0]}
              barSize={38}
            >
              {POST_HARVEST_LOSSES.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={entry.category === 'Fruits' || entry.category === 'Vegetables' ? '#8F3424' : '#1B4332'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <span>
          Highlighted in clay red: Perishable Fruits &amp; Vegetables exceed <span className="font-mono text-ink tabular-nums">₹57,004 Cr</span> combined loss.
        </span>
        <span className="font-mono">Total Study Estimate: ₹1,52,790 Cr · REF-03</span>
      </div>
    </div>
  );
}
