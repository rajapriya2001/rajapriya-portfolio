import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Eye,
  ImagePlus,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import type { AchievementItem } from '../types/portfolio';
import { AchievementPreviewModal } from './AchievementPreviewModal';
import { CertificatesGallery } from './CertificatesGallery';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '42%' : '-42%',
    z: -160,
    rotateY: direction >= 0 ? -18 : 18,
    scale: 0.9,
    opacity: 0,
  }),
  center: {
    x: '0%',
    z: 0,
    rotateY: 0,
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '-42%' : '42%',
    z: -160,
    rotateY: direction >= 0 ? 18 : -18,
    scale: 0.9,
    opacity: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const AchievementsSection: React.FC = () => {
  const [selectedAchievement, setSelectedAchievement] =
    useState<AchievementItem | null>(null);
  const [modalInitialIndex, setModalInitialIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const wheelLockRef = useRef(false);

  const total = ACHIEVEMENTS.length;
  const activeItem = ACHIEVEMENTS[activeIndex];
  const activeGallery =
    activeItem.previewGallery && activeItem.previewGallery.length > 0
      ? activeItem.previewGallery
      : activeItem.previewImage
        ? [
            {
              src: activeItem.previewImage,
              alt: `${activeItem.title} certificate`,
            },
          ]
        : [];
  const safePhotoIndex =
    activeGallery.length > 0 ? photoIndex % activeGallery.length : 0;
  const currentPhoto = activeGallery[safePhotoIndex];
  const isInternational = activeItem.id === 'smart-horizon-2026';
  const levelLabel = isInternational
    ? `${activeItem.year} · INTERNATIONAL`
    : `${activeItem.year} · NATIONAL LEVEL`;

  const openModal = (item: AchievementItem, imgIdx = 0) => {
    setModalInitialIndex(imgIdx);
    setSelectedAchievement(item);
  };

  const stepPhoto = (dir: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeGallery.length <= 1) return;
    setPhotoIndex((prev) => (prev + dir + activeGallery.length) % activeGallery.length);
  };

  const paginate = useCallback(
    (dir: number) => {
      if (total <= 1) return;
      setPhotoIndex(0);
      setSlide(([prev]) => [(prev + dir + total) % total, dir]);
    },
    [total]
  );

  const goTo = (targetIdx: number) => {
    if (targetIdx === activeIndex || total <= 1) return;
    setPhotoIndex(0);
    const dir = targetIdx > activeIndex ? 1 : -1;
    setSlide([targetIdx, dir]);
  };

  // Gentle auto-scroll when idle (pauses on hover or open modal)
  useEffect(() => {
    if (total <= 1 || isPaused || selectedAchievement) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      paginate(1);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [total, isPaused, selectedAchievement, paginate]);

  // Non-passive horizontal trackpad swipe so BOTH left and right swipes work
  // cleanly without triggering browser Back/Forward navigation
  useEffect(() => {
    const el = stageRef.current;
    if (!el || total <= 1) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12) {
        e.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        // Swipe left (deltaX > 0) -> next (+1); Swipe right (deltaX < 0) -> prev (-1)
        paginate(e.deltaX > 0 ? 1 : -1);
        window.setTimeout(() => {
          wheelLockRef.current = false;
        }, 520);
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [total, paginate]);

  // Simple touch swipe (mobile)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta < -40) paginate(1);
    else if (delta > 40) paginate(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') paginate(1);
    if (e.key === 'ArrowLeft') paginate(-1);
  };

  return (
    <section
      id="achievements"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#07070b] py-28 sm:py-36"
    >
      {/* Subtle atmospheric glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-20 h-[420px] w-[420px] rounded-full bg-violet-600/12 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-6%] top-[40%] h-[360px] w-[360px] rounded-full bg-blue-600/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        {/* Heading + Scalable Carousel Controls */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            chapter="Scene 05"
            eyebrow="Recognition"
            title="Honors & Milestones"
            accentWord="Milestones"
            subtitle="National and international hackathon honors — swipe left or right to browse milestones in 3D."
          />

          {total > 1 && (
            <div className="mb-14 flex items-center gap-3">
              <span className="mr-1 font-mono text-xs tracking-[0.18em] text-zinc-400">
                <span className="text-white">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>{' '}
                / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous honor"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 backdrop-blur-md transition-all hover:border-indigo-400/70 hover:bg-indigo-500/15 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next honor"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 backdrop-blur-md transition-all hover:border-indigo-400/70 hover:bg-indigo-500/15 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Bidirectional 3D Floating Swipe Stage */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Honors and Milestones 3D carousel"
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ perspective: '1600px', touchAction: 'pan-y' }}
          className="relative select-none outline-none"
        >
          {/* Floating gentle vertical motion wrapper */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative mx-auto min-h-[600px] w-full max-w-5xl sm:min-h-[540px] lg:min-h-[430px]"
          >
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={activeItem.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{ transformStyle: 'preserve-3d' }}
                className="w-full"
              >
                <div className="featured-sih-border rounded-[28px] p-[1.5px] shadow-[0_32px_90px_rgba(0,0,0,0.65),0_0_60px_rgba(139,92,246,0.28)]">
                  <TiltCard
                    maxTilt={3.5}
                    glowColor={
                      isInternational
                        ? 'rgba(56, 189, 248, 0.22)'
                        : 'rgba(168, 85, 247, 0.26)'
                    }
                    className={`relative rounded-[26.5px] p-6 sm:p-9 lg:p-10 ${
                      isInternational
                        ? 'bg-gradient-to-br from-[#0c1330] via-[#07071a] to-[#130d2e]'
                        : 'bg-gradient-to-br from-[#120d2e] via-[#07071a] to-[#0a132c]'
                    }`}
                  >
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                      {/* Left Info Column */}
                      <div className="lg:col-span-7">
                        <div className="mb-4 flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/45 bg-gradient-to-r from-violet-500/35 to-blue-500/30 px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]">
                            {isInternational ? (
                              <Award className="h-3.5 w-3.5 text-sky-300" />
                            ) : (
                              <Trophy className="h-3.5 w-3.5 text-amber-300" />
                            )}
                            {activeItem.badge}
                          </span>
                          <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-indigo-200">
                            {levelLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.1rem]">
                          <span className="text-gradient-section">{activeItem.title}</span>
                        </h3>
                        <p className="mt-1.5 text-sm font-medium text-indigo-300">
                          {activeItem.organization}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                          {activeItem.description}
                        </p>

                        {activeItem.highlights && activeItem.highlights.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-2">
                            {activeItem.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-medium text-indigo-100"
                              >
                                <Sparkles className="h-3 w-3 text-violet-300" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => openModal(activeItem, safePhotoIndex)}
                          className="btn-primary-glow mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
                        >
                          <Eye className="h-4 w-4" />
                          {activeGallery.length > 1
                            ? `View Winner Gallery (${activeGallery.length})`
                            : activeGallery.length === 1
                              ? 'View Certificate'
                              : 'Preview Event Slot'}
                        </button>
                      </div>

                      {/* Right Preview Frame Column */}
                      <div className="lg:col-span-5">
                        <div className="flex flex-col gap-3">
                          <div
                            role="button"
                            tabIndex={0}
                            onClick={() => openModal(activeItem, safePhotoIndex)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openModal(activeItem, safePhotoIndex);
                              }
                            }}
                            aria-label={`Open preview for ${activeItem.title}`}
                            className="group relative flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-violet-400/35 bg-[#050516]/90 p-3 text-center transition-all duration-300 hover:border-blue-400/70 hover:shadow-[0_0_32px_rgba(96,165,250,0.28)]"
                          >
                            {currentPhoto ? (
                              <>
                                <img
                                  key={currentPhoto.src}
                                  src={currentPhoto.src}
                                  alt={currentPhoto.alt}
                                  draggable={false}
                                  className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                />

                                {activeGallery.length > 1 && (
                                  <>
                                    <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/20 bg-[#050516]/80 px-2.5 py-0.5 font-mono text-[0.62rem] font-semibold tracking-[0.14em] text-indigo-100 backdrop-blur-md">
                                      {safePhotoIndex + 1} / {activeGallery.length}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={(e) => stepPhoto(-1, e)}
                                      aria-label="Previous SIH photo"
                                      className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050516]/80 text-white backdrop-blur-md transition-all hover:border-violet-400 hover:bg-violet-500/30"
                                    >
                                      <ChevronLeft className="h-4 w-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={(e) => stepPhoto(1, e)}
                                      aria-label="Next SIH photo"
                                      className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050516]/80 text-white backdrop-blur-md transition-all hover:border-violet-400 hover:bg-violet-500/30"
                                    >
                                      <ChevronRight className="h-4 w-4" />
                                    </button>
                                  </>
                                )}

                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-[#050516]/85 via-transparent to-transparent p-3 opacity-90 transition-opacity group-hover:opacity-100"
                                >
                                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/50 bg-[#080820]/90 px-3 py-1 text-[0.68rem] font-semibold text-indigo-100 backdrop-blur-md">
                                    <Eye className="h-3.5 w-3.5 text-violet-300" />
                                    Click to enlarge
                                  </span>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-300/45 bg-gradient-to-br from-blue-500/35 to-violet-500/30 text-white shadow-[0_0_28px_rgba(56,189,248,0.4)] transition-transform duration-300 group-hover:scale-110">
                                  {isInternational ? (
                                    <Award className="h-7 w-7 text-sky-200" />
                                  ) : (
                                    <Trophy className="h-7 w-7 text-amber-200" />
                                  )}
                                </div>
                                <p className="font-display text-sm font-bold text-white">
                                  {activeItem.previewLabel}
                                </p>
                                <p className="mt-1.5 text-[0.7rem] leading-relaxed text-slate-400">
                                  Click to preview &amp; see how to attach your official photo or certificate.
                                </p>
                                <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-[0.65rem] font-medium text-indigo-200">
                                  <ImagePlus className="h-3 w-3" />
                                  Attach Certificate Image
                                </span>
                              </>
                            )}
                          </div>

                          {/* 3-Photo Thumbnail Strip */}
                          {activeGallery.length > 1 && (
                            <div className="grid grid-cols-3 gap-2">
                              {activeGallery.map((img, i) => {
                                const selected = i === safePhotoIndex;
                                return (
                                  <button
                                    key={img.src}
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setPhotoIndex(i);
                                    }}
                                    aria-label={`View photo ${i + 1}`}
                                    aria-current={selected ? 'true' : undefined}
                                    className={`relative aspect-[4/3] overflow-hidden rounded-xl border bg-[#050516] transition-all duration-200 ${
                                      selected
                                        ? 'border-violet-400 ring-2 ring-violet-400/45 shadow-[0_0_16px_rgba(139,92,246,0.45)]'
                                        : 'border-white/10 opacity-65 hover:border-white/30 hover:opacity-100'
                                    }`}
                                  >
                                    <img
                                      src={img.src}
                                      alt={img.alt}
                                      loading="lazy"
                                      draggable={false}
                                      className="h-full w-full object-cover"
                                    />
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Clickable Indicator Dots */}
          {total > 1 && (
            <div className="mt-6 flex flex-col items-center gap-3">
              <div className="flex items-center gap-2.5">
                {ACHIEVEMENTS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`View honor ${idx + 1}: ${item.title}`}
                      aria-current={active ? 'true' : undefined}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active
                          ? 'w-9 bg-gradient-to-r from-indigo-400 to-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.7)]'
                          : 'w-2 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  );
                })}
              </div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-zinc-500">
                Swipe left or right · Hover to pause
              </p>
            </div>
          )}
        </div>

        {/* Responsive Certifications Gallery (Coursera & LinkedIn Learning) */}
        <CertificatesGallery />
      </div>

      <AchievementPreviewModal
        achievement={selectedAchievement}
        initialImageIndex={modalInitialIndex}
        onClose={() => setSelectedAchievement(null)}
      />
    </section>
  );
};
