import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

export interface GalleryShot {
  src: string;
  label: string;
  alt: string;
  caption: string;
}

export function ScreenshotGallery({
  shots,
  accent = '#6366F1',
  compact = false,
}: {
  shots: GalleryShot[];
  accent?: string;
  compact?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIdx = Math.min(activeIdx, shots.length - 1);
  const current = shots[safeIdx];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % shots.length);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + shots.length) % shots.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, shots.length]);

  if (!current) return null;

  return (
    <>
      <div className="surface-panel overflow-hidden rounded-2xl">
        {/* Top browser-like chrome + selector tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {shots.map((shot, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {shot.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen screenshot preview"
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2 py-1 text-[10.5px] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Maximize2 className="h-3 w-3" /> Expand
          </button>
        </div>

        {/* Main preview image */}
        <div className="group relative bg-[#07090F]">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              initial={{ opacity: 0.25, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.22 }}
              onClick={() => setLightboxOpen(true)}
              className={`w-full cursor-zoom-in object-cover object-top ${
                compact ? 'aspect-[16/9.2]' : 'max-h-[540px] object-contain sm:object-cover'
              }`}
            />
          </AnimatePresence>

          {shots.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={() => setActiveIdx((i) => (i - 1 + shots.length) % shots.length)}
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-black/80"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={() => setActiveIdx((i) => (i + 1) % shots.length)}
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-black/80"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Caption & dots */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-2.5">
          <p className="text-[11px] leading-snug text-[var(--text-secondary)]">{current.caption}</p>
          {shots.length > 1 && (
            <div className="flex items-center gap-1.5">
              {shots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  aria-label={`View ${shot.label}`}
                  onClick={() => setActiveIdx(idx)}
                  className="h-1.5 rounded-full transition-all"
                  style={{
                    width: idx === safeIdx ? 18 : 6,
                    backgroundColor: idx === safeIdx ? accent : 'var(--border-strong)',
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#090B11] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
                <div>
                  <p className="text-sm font-semibold">{current.label}</p>
                  <p className="text-xs text-slate-400">{current.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative bg-black">
                <img
                  src={current.src}
                  alt={current.alt}
                  className="mx-auto max-h-[78vh] w-full object-contain"
                />
                {shots.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous screenshot"
                      onClick={() => setActiveIdx((i) => (i - 1 + shots.length) % shots.length)}
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white hover:bg-black/90"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next screenshot"
                      onClick={() => setActiveIdx((i) => (i + 1) % shots.length)}
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white hover:bg-black/90"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
