import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxPlate {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
  resolution?: string;
}

interface ImageLightboxProps {
  plates: LightboxPlate[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ImageLightbox({
  plates,
  activeIndex,
  onClose,
  onSelectIndex,
}: ImageLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % plates.length);
      if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + plates.length) % plates.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, plates.length, onClose, onSelectIndex]);

  if (activeIndex === null || !plates[activeIndex]) return null;
  const plate = plates[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${plate.figureNumber} high-definition image viewer`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-ink/95 p-4 sm:p-8 backdrop-blur-xs no-print"
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 text-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="font-mono text-xs text-paper/80 flex flex-wrap items-center gap-2">
          <span className="font-semibold text-paper">{plate.figureNumber}</span>
          <span aria-hidden="true">·</span>
          <span>
            Plate {activeIndex + 1} of {plates.length}
          </span>
          {plate.resolution ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{plate.resolution}</span>
            </>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-paper border border-paper/25 rounded-sm hover:bg-paper/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
          Close
        </button>
      </div>

      {/* Main HD Image Canvas */}
      <div
        className="relative my-4 flex-1 min-h-0 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {plates.length > 1 ? (
          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex - 1 + plates.length) % plates.length)}
            aria-label="Previous plate"
            className="hidden sm:flex items-center justify-center h-11 w-11 rounded-sm border border-paper/20 text-paper hover:bg-paper/10 transition-colors mr-4 shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        ) : null}

        <img
          src={plate.src}
          alt={plate.alt}
          referrerPolicy="no-referrer"
          className="max-h-[75vh] max-w-full w-auto object-contain rounded-sm border border-paper/15 shadow-2xl"
        />

        {plates.length > 1 ? (
          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex + 1) % plates.length)}
            aria-label="Next plate"
            className="hidden sm:flex items-center justify-center h-11 w-11 rounded-sm border border-paper/20 text-paper hover:bg-paper/10 transition-colors ml-4 shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Caption & Mobile Nav */}
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-paper/15 pt-4 text-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-serif italic text-sm text-paper/85 max-w-3xl leading-relaxed">
          {plate.caption}
        </p>
        {plates.length > 1 ? (
          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + plates.length) % plates.length)}
              className="px-3 py-2 text-xs border border-paper/25 rounded-sm text-paper"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % plates.length)}
              className="px-3 py-2 text-xs border border-paper/25 rounded-sm text-paper"
            >
              Next
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
