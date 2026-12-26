import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CERTIFICATES } from '../data/certificatesData';
import type { CertificateItem } from '../types/portfolio';

type FilterKey = 'all' | 'coursera' | 'linkedin' | 'professional';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: `All (${CERTIFICATES.length})` },
  {
    key: 'coursera',
    label: `Coursera (${CERTIFICATES.filter((c) => c.platform === 'Coursera').length})`,
  },
  {
    key: 'professional',
    label: `Professional (${CERTIFICATES.filter((c) => c.kind === 'Professional Certificate').length})`,
  },
  {
    key: 'linkedin',
    label: `LinkedIn Learning (${CERTIFICATES.filter((c) => c.platform === 'LinkedIn Learning').length})`,
  },
];

export const CertificatesGallery: React.FC = () => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const wheelLockRef = useRef<boolean>(false);

  const visibleCertificates = CERTIFICATES.filter((cert) => {
    if (filter === 'coursera') return cert.platform === 'Coursera';
    if (filter === 'linkedin') return cert.platform === 'LinkedIn Learning';
    if (filter === 'professional') return cert.kind === 'Professional Certificate';
    return true;
  });

  const total = visibleCertificates.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeCert: CertificateItem | null =
    total > 0 ? visibleCertificates[safeIndex] ?? null : null;

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [filter]);

  const paginate = useCallback(
    (dir: number) => {
      if (total <= 1) return;
      setActiveIndex((prev) => (prev + dir + total) % total);
    },
    [total]
  );

  // Lightbox keyboard navigation & scroll lock
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight' && total > 1) paginate(1);
      if (e.key === 'ArrowLeft' && total > 1) paginate(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, total, paginate]);

  // Non-passive horizontal trackpad swipe for smooth left & right browsing
  useEffect(() => {
    const el = stageRef.current;
    if (!el || total <= 1 || lightboxOpen) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12) {
        e.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        paginate(e.deltaX > 0 ? 1 : -1);
        window.setTimeout(() => {
          wheelLockRef.current = false;
        }, 480);
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [total, lightboxOpen, paginate]);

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

  // Signed circular offset so left & right neighbors wrap seamlessly
  const getOffset = (idx: number) => {
    if (total <= 1) return 0;
    let diff = idx - safeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      id="certifications"
      className="relative left-1/2 mt-24 w-screen -translate-x-1/2 scroll-mt-16 overflow-x-clip border-y border-violet-500/20 py-20 sm:py-28"
      style={{
        background:
          'radial-gradient(ellipse 72% 62% at 50% 44%, rgba(88, 28, 135, 0.42) 0%, rgba(46, 16, 101, 0.28) 38%, rgba(12, 6, 26, 0.96) 76%, #050508 100%)',
      }}
    >
      {/* Ambient top & side lighting beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[340px] w-[780px] -translate-x-1/2 rounded-full bg-violet-500/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-1/2 h-[140px] w-[620px] -translate-x-1/2 rounded-full bg-purple-600/25 blur-[90px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-zinc-300">
            <span className="text-violet-300">Scene 06</span>
            <span className="h-px w-8 bg-violet-400/35" />
            <BadgeCheck className="h-3.5 w-3.5 text-violet-300" />
            <span>Verified Credentials</span>
          </div>

          <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#f4f4f6] sm:text-5xl">
            Certifications &amp;{' '}
            <em className="font-serif text-[1.14em] font-normal italic text-violet-300">
              Courses
            </em>
          </h3>

          <p className="mt-3 max-w-xl text-sm text-zinc-300/85 sm:text-base">
            Actual verified certificates across Coursera and LinkedIn Learning — click side
            cards to focus, or click the center certificate to view full size and download.
          </p>

          {/* Category Filter Chips */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    active ? 'text-white' : 'text-zinc-300/75 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeCertFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-violet-300/65 bg-violet-500/30 shadow-[0_0_24px_rgba(139,92,246,0.45)]"
                    />
                  )}
                  {!active && (
                    <span className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.04]" />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* CINEMATIC 3D COVERFLOW STAGE */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Certifications 3D showcase"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') paginate(1);
            if (e.key === 'ArrowLeft') paginate(-1);
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ perspective: '1600px', touchAction: 'pan-y' }}
          className="relative mx-auto flex flex-col items-center outline-none select-none"
        >
          {/* Floating Left/Right Arrows */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous certificate"
                className="absolute left-0 top-[42%] z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-violet-300/35 bg-[#120926]/80 text-white shadow-[0_0_24px_rgba(139,92,246,0.3)] backdrop-blur-md transition-all hover:scale-105 hover:border-violet-300/80 hover:bg-violet-500/30 sm:left-2 lg:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next certificate"
                className="absolute right-0 top-[42%] z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-violet-300/35 bg-[#120926]/80 text-white shadow-[0_0_24px_rgba(139,92,246,0.3)] backdrop-blur-md transition-all hover:scale-105 hover:border-violet-300/80 hover:bg-violet-500/30 sm:right-2 lg:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* 3D Layered Certificate Deck */}
          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="relative flex h-[270px] w-full max-w-5xl items-center justify-center sm:h-[380px] lg:h-[450px]"
          >
            {visibleCertificates.map((cert, idx) => {
              const offset = getOffset(idx);
              const abs = Math.abs(offset);
              const isCenter = offset === 0;
              const isNeighbor = abs === 1;

              // Position center sharp front-and-center; neighbors angled, smaller & blurred behind
              const xStr =
                offset === 0
                  ? '0%'
                  : offset === -1
                    ? '-58%'
                    : offset === 1
                      ? '58%'
                      : offset < -1
                        ? '-88%'
                        : '88%';
              const zVal = isCenter ? 60 : isNeighbor ? -170 : -320;
              const rotateY = isCenter ? 0 : offset < 0 ? 24 : -24;
              const scaleVal = isCenter ? 1 : isNeighbor ? 0.72 : 0.56;
              const opacityVal = isCenter ? 1 : isNeighbor ? 0.56 : 0;
              const blurPx = isCenter ? 0 : isNeighbor ? 2.5 : 5;

              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  initial={false}
                  animate={{
                    x: xStr,
                    z: zVal,
                    rotateY,
                    scale: scaleVal,
                    opacity: opacityVal,
                    filter: `blur(${blurPx}px)`,
                  }}
                  whileHover={
                    isCenter
                      ? { scale: 1.025, y: -6 }
                      : isNeighbor
                        ? { opacity: 0.78, scale: 0.75 }
                        : undefined
                  }
                  transition={{
                    duration: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => {
                    if (isCenter) setLightboxOpen(true);
                    else setActiveIndex(idx);
                  }}
                  aria-label={
                    isCenter
                      ? `Open full preview of ${cert.title}`
                      : `Bring ${cert.title} to center`
                  }
                  style={{
                    transformStyle: 'preserve-3d',
                    zIndex: isCenter ? 30 : isNeighbor ? 15 : 1,
                    pointerEvents: abs <= 1 ? 'auto' : 'none',
                  }}
                  className={`group absolute w-[78%] max-w-[600px] overflow-hidden rounded-2xl p-[1.5px] text-left sm:w-[68%] lg:w-[62%] ${
                    isCenter
                      ? 'bg-gradient-to-br from-violet-300/85 via-purple-500/45 to-indigo-400/85 shadow-[0_32px_90px_rgba(0,0,0,0.82),0_0_65px_rgba(139,92,246,0.48)]'
                      : 'bg-gradient-to-br from-violet-400/35 via-white/10 to-purple-500/25 shadow-[0_20px_50px_rgba(0,0,0,0.7)]'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14.5px] bg-[#0a0516] p-2 sm:p-3">
                    <img
                      src={cert.previewUrl}
                      alt={`${cert.title} certificate by ${cert.issuer}`}
                      loading="lazy"
                      draggable={false}
                      className={`h-full w-full rounded-lg object-contain transition-all duration-500 ${
                        isCenter ? 'brightness-105 contrast-[1.03]' : 'brightness-75'
                      }`}
                    />

                    {/* Subtle platform & file-type badges on center card */}
                    {isCenter && (
                      <>
                        <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-blue-400/45 bg-[#08132d]/85 px-2.5 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-blue-200 backdrop-blur-md">
                          {cert.platform}
                        </span>
                        <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#080514]/85 px-2.5 py-0.5 font-mono text-[0.58rem] uppercase text-zinc-200 backdrop-blur-md">
                          {cert.fileType === 'pdf' ? (
                            <FileText className="h-2.5 w-2.5 text-violet-300" />
                          ) : (
                            <ImageIcon className="h-2.5 w-2.5 text-indigo-300" />
                          )}
                          {cert.fileType}
                        </span>

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-[#080412]/80 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        >
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/60 bg-[#120829]/90 px-3.5 py-1 text-[0.68rem] font-semibold text-white backdrop-blur-md">
                            <Eye className="h-3.5 w-3.5 text-violet-300" />
                            Click to view full certificate
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Subtle Purple Reflective Surface Floor */}
          <div
            aria-hidden="true"
            className="pointer-events-none -mt-3 h-7 w-[68%] max-w-2xl rounded-full bg-gradient-to-r from-transparent via-violet-500/35 to-transparent blur-2xl"
          />

          {/* Active Certificate Metadata Panel */}
          <AnimatePresence mode="wait">
            {activeCert && (
              <motion.div
                key={activeCert.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 flex w-full max-w-2xl flex-col items-center text-center"
              >
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                  <span className="font-semibold text-violet-200">{activeCert.issuer}</span>
                  <span className="text-zinc-600">•</span>
                  <span className="inline-flex items-center gap-1 text-zinc-300">
                    <Award className="h-3.5 w-3.5 text-violet-300" />
                    {activeCert.kind}
                    {activeCert.courseCount ? ` (${activeCert.courseCount})` : ''}
                  </span>
                  <span className="text-zinc-600">•</span>
                  <span className="font-mono text-[0.72rem] text-zinc-400">
                    {activeCert.issuedDate}
                  </span>
                </div>

                <h4 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                  {activeCert.title}
                </h4>

                {/* Actions Row */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Certificate
                  </button>

                  <a
                    href={activeCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/40 bg-blue-500/15 px-4 py-2 text-xs font-medium text-blue-100 transition-colors hover:border-blue-300 hover:bg-blue-500/25"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open {activeCert.fileType === 'pdf' ? 'PDF' : 'Image'}
                  </a>

                  <a
                    href={activeCert.fileUrl}
                    download={activeCert.downloadName}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-violet-400/60 hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>

                  {activeCert.verifyUrl && (
                    <a
                      href={activeCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/20"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Verify
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Indicator Dots + Counter */}
          {total > 1 && (
            <div className="mt-7 flex items-center gap-2.5">
              {visibleCertificates.map((cert, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select certificate ${idx + 1}: ${cert.title}`}
                    aria-current={active ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active
                        ? 'w-9 bg-gradient-to-r from-violet-400 to-indigo-400 shadow-[0_0_12px_rgba(139,92,246,0.75)]'
                        : 'w-2 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* FULL-SIZE CERTIFICATE LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxOpen && activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-violet-500/40 bg-[#07071a] shadow-[0_0_90px_rgba(139,92,246,0.42)]"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-slate-100 backdrop-blur-md transition-all hover:border-violet-400/80 hover:bg-violet-500/30 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="overflow-y-auto">
                <div className="relative border-b border-white/10 bg-[#040410] p-3 sm:p-5">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeCert.id}
                      src={activeCert.previewUrl}
                      alt={`${activeCert.title} full certificate preview`}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      className="mx-auto max-h-[66vh] w-full rounded-xl object-contain shadow-[0_0_40px_rgba(99,102,241,0.2)]"
                    />
                  </AnimatePresence>

                  {total > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => paginate(-1)}
                        aria-label="Previous certificate"
                        className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-all hover:border-violet-400/70 hover:bg-violet-500/25"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => paginate(1)}
                        aria-label="Next certificate"
                        className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-all hover:border-violet-400/70 hover:bg-violet-500/25"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                <div className="space-y-4 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/40 bg-blue-500/15 px-3 py-0.5 text-[0.68rem] font-semibold text-blue-200">
                      {activeCert.platform}
                    </span>
                    <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-0.5 text-[0.68rem] font-medium text-indigo-200">
                      {activeCert.kind}
                      {activeCert.courseCount ? ` · ${activeCert.courseCount}` : ''}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-0.5 font-mono text-[0.68rem] text-slate-300">
                      {activeCert.issuedDate}
                    </span>
                    <span className="ml-auto font-mono text-[0.68rem] text-slate-500">
                      {safeIndex + 1} / {total}
                    </span>
                  </div>

                  <div>
                    <h4
                      id="cert-lightbox-title"
                      className="font-display text-xl font-bold text-white sm:text-2xl"
                    >
                      {activeCert.title}
                    </h4>
                    <p className="mt-1 text-sm text-indigo-300">
                      Issued by {activeCert.issuer}
                    </p>
                  </div>

                  {activeCert.certificateId && (
                    <p className="break-all font-mono text-[0.68rem] text-slate-400">
                      Certificate ID: {activeCert.certificateId}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={activeCert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-100 transition-all hover:border-blue-300 hover:bg-blue-500/25"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open Original {activeCert.fileType === 'pdf' ? 'PDF' : 'Image'}
                      </a>

                      <a
                        href={activeCert.fileUrl}
                        download={activeCert.downloadName}
                        className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </a>

                      {activeCert.verifyUrl && (
                        <a
                          href={activeCert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-200 transition-all hover:border-emerald-300 hover:bg-emerald-500/20"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Verify on Coursera
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(false)}
                      className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 hover:border-violet-400/50 hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
