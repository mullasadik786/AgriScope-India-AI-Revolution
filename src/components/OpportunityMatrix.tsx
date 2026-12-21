import React, { useMemo, useState } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from 'recharts';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PRODUCT_OPPORTUNITIES } from '../data/strategyData';
import { rankOpportunities } from '../utils/scoring';

export function OpportunityMatrix() {
  const [weights, setWeights] = useState({
    feasibility: 25,
    marketPotential: 30,
    affordability: 25,
    socialImpact: 20,
  });
  const [expandedId, setExpandedId] = useState<string>('mandimitra');

  const ranked = useMemo(
    () => rankOpportunities(PRODUCT_OPPORTUNITIES, weights),
    [weights]
  );

  return (
    <div className="space-y-8">
      {/* Interactive Matrix + Sliders */}
      <div className="rounded-sm border border-rule bg-white p-6 sm:p-8 print-shadow-none">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-rule">
          <div>
            <p className="font-mono text-xs text-ink-muted">Figure 10.1 · Analyst Scoring Matrix (Assumed 1–10 Ratings)</p>
            <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">
              Opportunity Prioritization Matrix
            </h3>
          </div>
          <span className="font-mono text-[11px] text-ochre">Adjust weights to test ranking sensitivity</span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Scatter Plot */}
          <div className="lg:col-span-7">
            <div className="h-[310px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 32, bottom: 20, left: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3DFD6" />
                  <XAxis
                    type="number"
                    dataKey="execAvg"
                    domain={[5.5, 9.5]}
                    name="Feasibility & Affordability"
                    tick={{ fill: '#5C5850', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                    label={{ value: 'Feasibility + Affordability →', position: 'insideBottom', offset: -10, fontSize: 11, fill: '#5C5850' }}
                  />
                  <YAxis
                    type="number"
                    dataKey="impactAvg"
                    domain={[6.5, 9.5]}
                    name="Market & Social Impact"
                    tick={{ fill: '#5C5850', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                    label={{ value: 'Market + Social Impact →', angle: -90, position: 'insideLeft', offset: 10, fontSize: 11, fill: '#5C5850' }}
                  />
                  <ZAxis type="number" dataKey="weightedScore" range={[180, 420]} />
                  <Tooltip
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E3DFD6',
                      borderRadius: '2px',
                      fontSize: '12px',
                    }}
                    formatter={(_v: unknown, _n: unknown, item: { payload?: { name?: string; weightedScore?: number; execAvg?: number; impactAvg?: number } }) => [
                      `Score ${item?.payload?.weightedScore?.toFixed(2)}/10`,
                      item?.payload?.name ?? '',
                    ]}
                  />
                  <Scatter data={ranked}>
                    {ranked.map((entry, idx) => (
                      <Cell key={entry.id} fill={idx === 0 ? '#1B4332' : entry.id === 'sheetgrid' ? '#8C5A18' : '#274469'} />
                    ))}
                    <LabelList dataKey="name" position="top" offset={10} style={{ fontSize: 11, fill: '#1A1917', fontFamily: 'Plus Jakarta Sans', fontWeight: 500 }} />
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-ink-muted mt-1">
              Note: Top-right quadrant maximizes both immediate smallholder deployability and addressable value. Bubble size reflects weighted composite rank.
            </p>
          </div>

          {/* Weight Sliders */}
          <div className="lg:col-span-5 space-y-5 bg-paper p-5 rounded-sm border border-rule">
            <p className="font-mono text-xs text-ink font-medium">Custom Evaluation Weights</p>
            {(
              [
                ['feasibility', 'Technical & GTM Feasibility'],
                ['marketPotential', 'Commercial Market Potential'],
                ['affordability', 'Smallholder Affordability'],
                ['socialImpact', 'Income & Climate Social Impact'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-ink">{label}</span>
                  <span className="font-mono tabular-nums text-forest font-medium">{weights[key]}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={50}
                  step={5}
                  value={weights[key]}
                  onChange={(e) => setWeights((prev) => ({ ...prev, [key]: Number(e.target.value) }))}
                  className="w-full accent-[#1B4332] cursor-pointer"
                />
              </div>
            ))}

            <div className="pt-3 border-t border-rule">
              <p className="font-mono text-[11px] text-ink-muted mb-2">Live Weighted Ranking</p>
              <ol className="space-y-1.5">
                {ranked.map((op, i) => (
                  <li key={op.id} className="flex items-center justify-between text-xs">
                    <span className={`${i === 0 ? 'font-semibold text-forest' : 'text-ink'}`}>
                      {i + 1}. {op.name}
                    </span>
                    <span className="font-mono tabular-nums text-ink-muted">
                      {op.weightedScore.toFixed(2)} / 10
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable 5 Product Dossiers */}
      <div className="rounded-sm border border-rule bg-white divide-y divide-rule print-shadow-none">
        {ranked.map((op, idx) => {
          const isOpen = expandedId === op.id;
          return (
            <div key={op.id} className={idx === 0 ? 'bg-forest-soft/35' : ''}>
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? '' : op.id)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-paper/60 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <span className={idx === 0 ? 'text-forest font-semibold' : ''}>Rank #{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Composite {op.weightedScore.toFixed(2)} / 10</span>
                    {op.isRecommended ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-forest font-medium">Recommended Flagship Concept</span>
                      </>
                    ) : null}
                  </div>
                  <h4 className="font-serif text-xl text-ink mt-1">{op.name}</h4>
                  <p className="text-sm text-ink-muted mt-0.5">{op.tagline}</p>
                </div>
                <span className="shrink-0 text-ink-muted">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {isOpen ? (
                <div className="px-6 pb-6 pt-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm border-t border-rule/60">
                  <div>
                    <p className="font-mono text-[11px] text-ink-muted">Problem Solved</p>
                    <p className="mt-1 text-ink leading-relaxed">{op.problemSolved}</p>
                    <p className="font-mono text-[11px] text-ink-muted mt-4">Target Customers</p>
                    <p className="mt-1 text-ink leading-relaxed">{op.targetCustomers}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-ink-muted">Core Features</p>
                    <ul className="mt-1 space-y-1.5 text-ink leading-relaxed list-disc list-inside">
                      {op.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="font-mono text-[11px] text-ink-muted">AI Stack Required</p>
                      <p className="mt-1 text-ink leading-relaxed">{op.aiTech}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-ink-muted">Revenue Model</p>
                      <p className="mt-1 text-ink leading-relaxed">{op.revenueModel}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-ink-muted">Moat &amp; Key Challenge</p>
                      <p className="mt-1 text-ink leading-relaxed">
                        <strong className="font-medium">Edge:</strong> {op.competitiveAdvantage}
                      </p>
                      <p className="mt-1 text-ink-muted leading-relaxed">
                        <strong className="font-medium text-clay">Risk:</strong> {op.challenges}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-rule flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-ink-muted tabular-nums">
                      <span>Feas {op.scores.feasibility}</span>
                      <span>Mkt {op.scores.marketPotential}</span>
                      <span>Afford {op.scores.affordability}</span>
                      <span>Impact {op.scores.socialImpact}</span>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
