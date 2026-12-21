import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ECOSYSTEM_NODES } from '../data/reportData';

export function EcosystemMap() {
  const [selectedId, setSelectedId] = useState<string>(ECOSYSTEM_NODES[1].id);
  const selected = ECOSYSTEM_NODES.find((n) => n.id === selectedId) ?? ECOSYSTEM_NODES[0];

  return (
    <div className="rounded-sm border border-rule bg-white p-6 sm:p-8 print-shadow-none">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-rule">
        <div>
          <p className="font-mono text-xs text-ink-muted">Figure 2.1 · Interactive Value-Chain Architecture</p>
          <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">
            Indian Agriculture Ecosystem &amp; AI Intervention Points
          </h3>
        </div>
        <p className="text-xs text-ink-muted">Select any stage to inspect data, friction, and AI leverage</p>
      </div>

      {/* Interactive 6-node horizontal flow */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ECOSYSTEM_NODES.map((node, idx) => {
          const isActive = node.id === selected.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`group text-left p-4 rounded-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                isActive
                  ? 'border-forest bg-forest-soft'
                  : 'border-rule bg-paper hover:border-ink/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                  {node.stage}
                </span>
                {idx < ECOSYSTEM_NODES.length - 1 ? (
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 ${isActive ? 'text-forest' : 'text-ink-muted/60'}`} aria-hidden="true" />
                ) : null}
              </div>
              <p className={`mt-2 font-serif text-lg leading-snug ${isActive ? 'text-forest font-medium' : 'text-ink'}`}>
                {node.title}
              </p>
              <p className="mt-1.5 text-xs text-ink-muted line-clamp-2 leading-relaxed">
                {node.actors}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected stage detail sheet */}
      <div className="mt-6 pt-6 border-t border-rule grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <p className="font-mono text-[11px] text-ink-muted">Key Actors &amp; Baseline Scale</p>
          <p className="mt-2 text-sm text-ink leading-relaxed font-medium">{selected.actors}</p>
          <p className="mt-2 text-sm text-ink-muted leading-relaxed">{selected.keyData}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] text-clay">Core Structural Friction</p>
          <p className="mt-2 text-sm text-ink leading-relaxed">{selected.friction}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] text-forest">High-ROI AI Intervention</p>
          <p className="mt-2 text-sm text-ink leading-relaxed">{selected.aiLever}</p>
        </div>
      </div>

      {/* Simple conceptual SVG flow connector legend */}
      <div className="mt-6 pt-4 border-t border-rule overflow-x-auto">
        <svg viewBox="0 0 960 64" className="w-full min-w-[680px] h-16" role="img" aria-label="Flow diagram connecting six stages of Indian agriculture">
          <defs>
            <marker id="arrow-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#5C5850" />
            </marker>
          </defs>
          <rect x="8" y="14" width="136" height="36" rx="2" fill={selectedId === 'inputs' ? '#1B4332' : '#EFECE5'} stroke="#E3DFD6" />
          <text x="76" y="36" textAnchor="middle" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill={selectedId === 'inputs' ? '#F7F5F0' : '#1A1917'}>01 Inputs</text>

          <line x1="144" y1="32" x2="168" y2="32" stroke="#5C5850" strokeWidth="1.2" markerEnd="url(#arrow-head)" />

          <rect x="172" y="14" width="136" height="36" rx="2" fill={selectedId === 'farmers' ? '#1B4332' : '#EFECE5'} stroke="#E3DFD6" />
          <text x="240" y="36" textAnchor="middle" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill={selectedId === 'farmers' ? '#F7F5F0' : '#1A1917'}>02 Smallholders</text>

          <line x1="308" y1="32" x2="332" y2="32" stroke="#5C5850" strokeWidth="1.2" markerEnd="url(#arrow-head)" />

          <rect x="336" y="14" width="136" height="36" rx="2" fill={selectedId === 'collectives' ? '#1B4332' : '#EFECE5'} stroke="#E3DFD6" />
          <text x="404" y="36" textAnchor="middle" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill={selectedId === 'collectives' ? '#F7F5F0' : '#1A1917'}>03 FPOs &amp; Hubs</text>

          <line x1="472" y1="32" x2="496" y2="32" stroke="#5C5850" strokeWidth="1.2" markerEnd="url(#arrow-head)" />

          <rect x="500" y="14" width="136" height="36" rx="2" fill={selectedId === 'markets' ? '#1B4332' : '#EFECE5'} stroke="#E3DFD6" />
          <text x="568" y="36" textAnchor="middle" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill={selectedId === 'markets' ? '#F7F5F0' : '#1A1917'}>04 APMC / e-NAM</text>

          <line x1="636" y1="32" x2="660" y2="32" stroke="#5C5850" strokeWidth="1.2" markerEnd="url(#arrow-head)" />

          <rect x="664" y="14" width="136" height="36" rx="2" fill={selectedId === 'storage' ? '#1B4332' : '#EFECE5'} stroke="#E3DFD6" />
          <text x="732" y="36" textAnchor="middle" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill={selectedId === 'storage' ? '#F7F5F0' : '#1A1917'}>05 Cold Chain</text>

          <line x1="800" y1="32" x2="824" y2="32" stroke="#5C5850" strokeWidth="1.2" markerEnd="url(#arrow-head)" />

          <rect x="828" y="14" width="124" height="36" rx="2" fill={selectedId === 'dpi' ? '#1B4332' : '#EBF0F5'} stroke="#C9D5E3" />
          <text x="890" y="36" textAnchor="middle" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill={selectedId === 'dpi' ? '#F7F5F0' : '#274469'}>06 DPI &amp; Policy</text>
        </svg>
      </div>
    </div>
  );
}
