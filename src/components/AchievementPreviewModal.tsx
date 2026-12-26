import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Info,
  Trophy,
  X,
} from 'lucide-react';
import type { AchievementItem } from '../types/portfolio';

interface AchievementPreviewModalProps {
  achievement: AchievementItem | null;
  initialImageIndex?: number;
  onClose: () => void;
}

export const AchievementPreviewModal: React.FC<AchievementPreviewModalProps> = ({
  achievement,
  initialImageIndex = 0,
  onClose,
}) => {
  const [imageIndex, setImageIndex] = useState(initialImageIndex);

  const gallery =
    achievement?.previewGallery && achievement.previewGallery.length > 0
      ? achievement.previewGallery
      : achievement?.previewImage
        ? [
            {
              src: achievement.previewImage,
              alt: `${achievement.title} preview`,
            },
          ]
        : [];

  useEffect(() => {
    setImageIndex(initialImageIndex);
  }, [achievement, initialImageIndex]);

  const safeIndex = gallery.length > 0 ? imageIndex % gallery.length : 0;
  const currentImage = gallery[safeIndex];

  useEffect(() => {
    if (!achievement) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (gallery.length > 1 && e.key === 'ArrowRight') {
        setImageIndex((prev) => (prev + 1) % gallery.length);
      }
      if (gallery.length > 1 && e.key === 'ArrowLeft') {
        setImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [achievement, gallery.length, onClose]);

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-preview-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-violet-500/40 bg-[#07071a] shadow-[0_0_90px_rgba(139,92,246,0.38)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close achievement preview"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-slate-100 backdrop-blur-md transition-all hover:border-violet-400/80 hover:bg-violet-500/30 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="overflow-y-auto">
              {/* Large Preview Frame */}
              <div
                className={`relative w-full overflow-hidden border-b border-white/10 bg-[#040410] ${
                  currentImage
                    ? 'p-3 sm:p-5'
                    : 'aspect-[16/10] bg-gradient-to-br from-[#0e0e2a] via-[#060616] to-[#0a102b]'
                }`}
              >
                {currentImage ? (
                  <div className="relative">
                    <img
                      key={currentImage.src}
                      src={currentImage.src}
                      alt={currentImage.alt}
                      className="mx-auto max-h-[62vh] w-full rounded-xl object-contain shadow-[0_0_40px_rgba(99,102,241,0.22)]"
                    />

                    {gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setImageIndex(
                              (prev) => (prev - 1 + gallery.length) % gallery.length
                            )
                          }
                          aria-label="Previous image"
                          className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-all hover:border-violet-400 hover:bg-violet-500/35"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setImageIndex((prev) => (prev + 1) % gallery.length)
                          }
                          aria-label="Next image"
                          className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-all hover:border-violet-400 hover:bg-violet-500/35"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                        <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[0.65rem] font-semibold tracking-[0.14em] text-indigo-100 backdrop-blur-md">
                          {safeIndex + 1} / {gallery.length}
                        </span>
                      </>
                    )}

                    {currentImage.caption && (
                      <p className="mt-3 text-center text-xs leading-relaxed text-slate-300">
                        {currentImage.caption}
                      </p>
                    )}

                    {gallery.length > 1 && (
                      <div className="mt-4 flex justify-center gap-2.5">
                        {gallery.map((img, i) => {
                          const selected = i === safeIndex;
                          return (
                            <button
                              key={img.src}
                              type="button"
                              onClick={() => setImageIndex(i)}
                              aria-label={`Show image ${i + 1}`}
                              className={`h-14 w-20 overflow-hidden rounded-xl border bg-[#050516] transition-all ${
                                selected
                                  ? 'border-violet-400 ring-2 ring-violet-400/50 shadow-[0_0_16px_rgba(139,92,246,0.45)]'
                                  : 'border-white/15 opacity-60 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={img.src}
                                alt={img.alt}
                                className="h-full w-full object-cover"
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl border ${
                        achievement.featured
                          ? 'border-violet-300/60 bg-gradient-to-br from-violet-500/35 to-blue-500/30 text-white shadow-[0_0_32px_rgba(139,92,246,0.55)]'
                          : 'border-violet-500/35 bg-violet-500/10 text-indigo-300'
                      }`}
                    >
                      {achievement.featured ? (
                        <Trophy className="h-8 w-8" />
                      ) : (
                        <ImagePlus className="h-7 w-7" />
                      )}
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        {achievement.previewLabel}
                      </p>
                      <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-400">
                        {achievement.previewHint}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Metadata */}
              <div className="space-y-4 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/20 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-indigo-100">
                    <Award className="h-3.5 w-3.5 text-violet-300" />
                    {achievement.badge}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[0.68rem] text-slate-300">
                    {achievement.year}
                  </span>
                </div>

                <div>
                  <h3
                    id="achievement-preview-title"
                    className="font-display text-2xl font-bold text-white"
                  >
                    {achievement.title}
                  </h3>
                  <p className="mt-1 text-sm text-indigo-300">{achievement.organization}</p>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {achievement.description}
                </p>

                {!currentImage && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-blue-500/25 bg-blue-500/10 p-3.5 text-xs leading-relaxed text-blue-100/90">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                    <span>
                      Drop your real certificate scan or event photo inside{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.7rem]">
                        public/assets/
                      </code>{' '}
                      and set <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.7rem]">previewImage</code> in{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.7rem]">
                        src/data/portfolioData.ts
                      </code>.
                    </span>
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-primary-glow rounded-full px-5 py-2 text-xs font-semibold text-white"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
