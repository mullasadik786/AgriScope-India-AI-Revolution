import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { EvidenceTag } from '../data/reportData';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  evidenceNote?: string;
  id?: string;
}

export function SectionHeader({ number, title, subtitle, evidenceNote, id }: SectionHeaderProps) {
  return (
    <div id={id} className="scroll-mt-24 border-t border-rule pt-12 pb-6">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-wide text-ink-muted tabular-nums mb-2">
            Section {number}
            {evidenceNote ? (
              <>
                <span className="mx-2 text-rule">/</span>
                <span>{evidenceNote}</span>
              </>
            ) : null}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-tight">
            {title}
          </h2>
        </div>
      </div>
      {subtitle ? (
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Unboxed quiet inline metadata label per anti-pill discipline.
 * Never wraps static metadata in colored capsules; pairs text tone with explicit text label.
 */
export function EvidenceMarker({ type, sourceRef }: { type: EvidenceTag; sourceRef?: string }) {
  const toneClass =
    type === 'Verified'
      ? 'text-forest'
      : type === 'Estimate'
      ? 'text-slate-ink'
      : type === 'Assumption'
      ? 'text-ochre'
      : 'text-clay';

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide whitespace-nowrap">
      <span className={`font-medium ${toneClass}`}>{type}</span>
      {sourceRef ? (
        <>
          <span className="text-rule" aria-hidden="true">·</span>
          <a
            href="#section-17"
            className="text-ink-muted hover:text-ink underline decoration-rule underline-offset-2 transition-colors"
            title={`Jump to ${sourceRef} in References`}
          >
            {sourceRef}
          </a>
        </>
      ) : null}
    </span>
  );
}

interface EditorialFigureProps {
  src: string;
  alt: string;
  caption: string;
  figureNumber: string;
  aspectClass?: string;
  onInspect?: () => void;
  priority?: boolean;
}

export function EditorialFigure({
  src,
  alt,
  caption,
  figureNumber,
  aspectClass = 'aspect-[4/3]',
  onInspect,
  priority = false,
}: EditorialFigureProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full">
      <div className={`group relative w-full ${aspectClass} overflow-hidden rounded-sm bg-paper-muted border border-rule`}>
        {!failed ? (
          <>
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setFailed(true)}
              onClick={onInspect}
              className={`h-full w-full object-cover transition-transform duration-300 ease-out ${
                onInspect ? 'cursor-zoom-in group-hover:scale-[1.02]' : ''
              }`}
            />
            {onInspect ? (
              <button
                type="button"
                onClick={onInspect}
                aria-label={`Inspect ${figureNumber} in full high-definition`}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium bg-ink/80 text-paper rounded-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer no-print"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                View HD
              </button>
            ) : null}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-forest-soft via-paper-muted to-ochre-soft">
            <span className="font-serif text-lg text-ink">{figureNumber}</span>
            <p className="mt-1 max-w-xs text-xs text-ink-muted">{alt}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs font-serif italic text-ink-muted leading-relaxed">
        <span className="not-italic font-mono text-[11px] text-ink mr-1.5">{figureNumber}</span>
        {caption}
      </figcaption>
    </figure>
  );
}
