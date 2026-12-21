import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SYSTEMIC_INEFFICIENCIES, type InefficiencyItem } from '../data/reportData';
import { EvidenceMarker } from './EditorialPrimitives';

const CATEGORIES = [
  'All (10)',
  'Pricing & Markets',
  'Production & Climate',
  'Logistics & Storage',
  'Finance & Adoption',
] as const;

export function InefficienciesSection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All (10)');
  const [openId, setOpenId] = useState<number | null>(1);

  const filtered: InefficiencyItem[] =
    filter === 'All (10)'
      ? SYSTEMIC_INEFFICIENCIES
      : SYSTEMIC_INEFFICIENCIES.filter((i) => i.category === filter);

  return (
    <div className="space-y-6">
      {/* Interactive filter controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-paper-muted rounded-sm border border-rule">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === cat ? 'bg-white text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOpenId(openId === null ? 1 : null)}
          className="text-xs font-medium text-forest hover:underline cursor-pointer whitespace-nowrap"
        >
          {openId === null ? 'Expand First Problem' : 'Collapse Detail View'}
        </button>
      </div>

      {/* Institutional Accordion Ledger */}
      <div className="rounded-sm border border-rule bg-white divide-y divide-rule print-shadow-none">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <article key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 hover:bg-paper/60 transition-colors cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-ink-muted tabular-nums">
                    <span className="text-ink font-semibold">{String(item.id).padStart(2, '0')}.</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className={item.severity === 'Critical' ? 'text-clay font-medium' : 'text-ochre font-medium'}>
                      {item.severity} Severity
                    </span>
                    <span aria-hidden="true">·</span>
                    <EvidenceMarker type={item.evidenceTag} sourceRef={item.sourceRef} />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-forest tabular-nums">{item.headlineMetric}</p>
                </div>
                <span className="mt-2 shrink-0 text-ink-muted">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {isOpen ? (
                <div className="px-6 pb-6 pt-4 border-t border-rule/60 bg-paper/40 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm leading-relaxed">
                  <div>
                    <p className="font-mono text-[11px] text-ink-muted mb-1">Root Cause</p>
                    <p className="text-ink">{item.rootCause}</p>
                    <p className="font-mono text-[11px] text-ink-muted mt-4 mb-1">Who Is Affected</p>
                    <p className="text-ink-muted">{item.affected}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-ink-muted mb-1">Economic Impact</p>
                    <p className="text-ink">{item.economicImpact}</p>
                    <p className="font-mono text-[11px] text-ink-muted mt-4 mb-1">Existing Solutions</p>
                    <p className="text-ink-muted">{item.existingSolutions}</p>
                    <p className="font-mono text-[11px] text-clay mt-4 mb-1">Why Existing Solutions Fall Short</p>
                    <p className="text-ink">{item.whyInsufficient}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-forest font-medium mb-2">Potential AI-Powered Improvements</p>
                    <ul className="space-y-2 text-ink">
                      {item.aiImprovements.map((ai, i) => (
                        <li key={ai} className="flex gap-2">
                          <span className="font-mono text-xs text-forest shrink-0 mt-0.5">{i + 1}.</span>
                          <span>{ai}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
