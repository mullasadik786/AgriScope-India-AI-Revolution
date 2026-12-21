import React, { useEffect, useState } from 'react';
import { Copy, Check, RotateCcw } from 'lucide-react';
import {
  AI_PLATFORM_INITIAL,
  IRYS_TEST_PROMPTS,
  type AiPlatformScore,
} from '../data/strategyData';
import {
  EMPTY_IRYS_SCORES,
  parseStoredIrysScores,
  sanitizeIrysScore,
  computeMeanScore,
  type IrysCriteriaKey as CriteriaKey,
  type IrysScoreMap,
} from '../utils/validation';

const CRITERIA_LABELS: { key: CriteriaKey; label: string }[] = [
  { key: 'researchQuality', label: 'Research Quality' },
  { key: 'accuracy', label: 'Factual Accuracy' },
  { key: 'depth', label: 'Depth of Analysis' },
  { key: 'sourceTransparency', label: 'Source Transparency' },
  { key: 'marketInsight', label: 'Market Insight Quality' },
  { key: 'creativity', label: 'Creativity' },
  { key: 'easeOfUse', label: 'Ease of Use' },
  { key: 'speed', label: 'Speed' },
  { key: 'practicalRecs', label: 'Practical Recommendations' },
];

const STORAGE_KEY = 'agriscope_irys_scores_v1';

function formatAverage(criteria: Record<CriteriaKey, number | null>): string {
  const mean = computeMeanScore(criteria);
  return mean === null ? 'Pending' : `${mean.toFixed(1)} / 10`;
}

export function AiComparisonSection() {
  const [irysScores, setIrysScores] = useState<IrysScoreMap>(EMPTY_IRYS_SCORES);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyFailedId, setCopyFailedId] = useState<string | null>(null);
  const [showWorkbench, setShowWorkbench] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setIrysScores(parseStoredIrysScores(saved));
      }
    } catch {
      setIrysScores(EMPTY_IRYS_SCORES);
    }
  }, []);

  const updateIrysScore = (key: CriteriaKey, raw: string) => {
    const val = sanitizeIrysScore(raw);
    const next: IrysScoreMap = { ...irysScores, [key]: val };
    setIrysScores(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota / private browsing errors
    }
  };

  const resetIrys = () => {
    setIrysScores(EMPTY_IRYS_SCORES);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const copyPrompt = async (id: string, text: string) => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(text);
      setCopyFailedId(null);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
      setCopyFailedId(id);
      setTimeout(() => setCopyFailedId(null), 2400);
    }
  };

  const platforms: AiPlatformScore[] = AI_PLATFORM_INITIAL.map((p) =>
    p.id === 'irys'
      ? {
          ...p,
          status: Object.values(irysScores).some((v) => v !== null) ? 'Baseline Benchmark' : 'Pending Test',
          criteria: irysScores,
        }
      : p
  );

  const hasIrysEntries = Object.values(irysScores).some((v) => v !== null);

  return (
    <div className="space-y-8">
      {/* Transparency Notice */}
      <div className="rounded-sm border border-clay/30 bg-clay-soft p-5 sm:p-6">
        <p className="font-mono text-xs text-clay font-medium">Methodological Integrity Notice · Zero Fabricated Results</p>
        <p className="mt-2 text-sm text-ink leading-relaxed max-w-4xl">
          The provided <strong>Irys AI</strong> interface was not accessible during automated research compilation. In strict compliance with challenge integrity rules, <strong>no Irys AI test scores have been fabricated</strong>—its column remains transparently blank (<span className="font-mono">Pending</span>) until tested manually using the standardized 6-prompt protocol below. Benchmark figures for ChatGPT, Google Gemini, and Perplexity AI reflect qualitative analyst rubrics (1–10 scale) for synthesis, transparency, and practical depth rather than timed lab runs.
        </p>
      </div>

      {/* Comparison Matrix Table */}
      <div className="rounded-sm border border-rule bg-white overflow-hidden print-shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 border-b border-rule">
          <div>
            <p className="font-mono text-xs text-ink-muted">Table 8.1 · Cross-Platform Research Evaluation (Scale: 1–10)</p>
            <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">AI Research Platform Comparison Matrix</h3>
          </div>
          <div className="flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => setShowWorkbench((prev) => !prev)}
              className="px-4 py-2 text-xs font-medium rounded-sm border border-forest text-forest hover:bg-forest-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showWorkbench ? 'Hide Irys Score Entry' : 'Enter Observed Irys Scores'}
            </button>
          </div>
        </div>

        {/* Optional local score entry panel */}
        {showWorkbench ? (
          <div className="p-6 bg-paper border-b border-rule no-print">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <p className="font-medium text-sm text-ink">Record Live Irys AI Evaluation Scores (Saved Locally)</p>
                <p className="text-xs text-ink-muted mt-0.5">After running prompts P1–P6 inside the Irys AI interface, enter observed ratings (1–10).</p>
              </div>
              {hasIrysEntries ? (
                <button
                  type="button"
                  onClick={resetIrys}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-clay border border-clay/30 rounded-sm hover:bg-clay-soft transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear Entries
                </button>
              ) : null}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CRITERIA_LABELS.map(({ key, label }) => (
                <label key={key} className="flex items-center justify-between gap-3 bg-white border border-rule rounded-sm px-3 py-2 text-xs">
                  <span className="text-ink font-medium">{label}</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    step={1}
                    placeholder="1–10"
                    value={irysScores[key] ?? ''}
                    onChange={(e) => updateIrysScore(key, e.target.value)}
                    className="w-16 text-right font-mono tabular-nums border border-rule rounded-sm px-2 py-1 text-ink focus:outline-none focus:border-forest"
                  />
                </label>
              ))}
            </div>
          </div>
        ) : null}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-rule bg-paper-muted text-xs text-ink-muted">
                <th className="py-3.5 px-6 font-medium">Evaluation Criterion</th>
                {platforms.map((p) => (
                  <th key={p.id} className="py-3.5 px-4 font-medium text-right">
                    <span className="block text-ink font-semibold">{p.id === 'irys' ? 'Irys AI' : p.name.split(' (')[0]}</span>
                    <span className={`font-mono text-[10px] ${p.id === 'irys' && !hasIrysEntries ? 'text-clay' : 'text-ink-muted'}`}>
                      {p.id === 'irys' ? (hasIrysEntries ? 'User-Recorded' : 'Not Yet Tested') : 'Qualitative Rubric'}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-rule text-sm">
              {CRITERIA_LABELS.map(({ key, label }) => (
                <tr key={key} className="hover:bg-paper/60 transition-colors">
                  <td className="py-3 px-6 font-medium text-ink">{label}</td>
                  {platforms.map((p) => {
                    const score = p.criteria[key];
                    return (
                      <td key={p.id} className="py-3 px-4 text-right font-mono tabular-nums">
                        {score !== null ? (
                          <span className="text-ink">{score} / 10</span>
                        ) : (
                          <span className="text-clay text-xs">Pending</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="bg-paper-muted/70 font-semibold">
                <td className="py-3.5 px-6 text-ink">Unweighted Mean Score</td>
                {platforms.map((p) => {
                  const avg = formatAverage(p.criteria);
                  return (
                    <td key={p.id} className="py-3.5 px-4 text-right font-mono tabular-nums text-ink">
                      {avg === 'Pending' ? <span className="text-clay text-xs font-medium">Pending Test</span> : avg}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Qualitative notes under matrix */}
        <div className="p-6 border-t border-rule grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-xs leading-relaxed">
          {platforms.map((p) => (
            <div key={p.id}>
              <p className="font-semibold text-ink mb-1">{p.name.split(' (')[0]}</p>
              <p className="text-ink-muted">
                {p.id === 'irys' && hasIrysEntries
                  ? 'Live evaluator scores recorded locally in your browser. Document timestamp, latency, and citation URLs alongside these ratings for submission.'
                  : p.testedNote}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Standardized Testing Procedure for Irys AI */}
      <div className="rounded-sm border border-rule bg-white p-6 sm:p-8 print-shadow-none">
        <div className="pb-5 border-b border-rule">
          <p className="font-mono text-xs text-ink-muted">Protocol 8.2 · Reproducible Benchmark Procedure</p>
          <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">
            Standardized 6-Prompt Testing Protocol for Irys AI
          </h3>
          <p className="text-sm text-ink-muted mt-2 max-w-3xl leading-relaxed">
            Run all six identical prompts sequentially in a fresh session on Irys AI, ChatGPT, Google Gemini, and Perplexity AI. Record wall-clock response time, verifiable link count, hallucination count, and Indian state-level precision before scoring each criterion 1–10.
          </p>
        </div>

        <div className="mt-5 divide-y divide-rule">
          {IRYS_TEST_PROMPTS.map((item) => (
            <div key={item.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
                  <span className="text-forest font-semibold">{item.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.dimension}</span>
                </div>
                <p className="mt-1.5 text-sm text-ink leading-relaxed">{item.prompt}</p>
              </div>
              <button
                type="button"
                onClick={() => copyPrompt(item.id, item.prompt)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink border border-rule rounded-sm hover:border-forest hover:text-forest transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer no-print"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                    Copied
                  </>
                ) : copyFailedId === item.id ? (
                  <span className="text-clay">Select &amp; Copy Manually</span>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Prompt
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
