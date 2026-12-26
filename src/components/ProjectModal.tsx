import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Info,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { getConfiguredUrl } from '../config/siteConfig';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setSlideIndex(0);
    setIsPaused(false);
  }, [project]);

  // Auto-advance project gallery images every 3 seconds (pauses on hover)
  useEffect(() => {
    if (!project || project.gallery.length <= 1 || isPaused) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const total = project.gallery.length;
    const timer = window.setTimeout(() => {
      setSlideIndex((prev) => (prev + 1) % total);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [project, slideIndex, isPaused]);

  useEffect(() => {
    if (!project) return;
    const total = project.gallery.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && total > 1) {
        setSlideIndex((prev) => (prev + 1) % total);
      }
      if (e.key === 'ArrowLeft' && total > 1) {
        setSlideIndex((prev) => (prev - 1 + total) % total);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const activeSlide = project ? project.gallery[slideIndex] ?? project.gallery[0] : null;
  const githubHref = project ? getConfiguredUrl(project.githubUrl) : undefined;
  const demoHref = project ? getConfiguredUrl(project.liveDemoUrl) : undefined;

  const goPrev = () => {
    if (!project) return;
    setSlideIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
  };

  const goNext = () => {
    if (!project) return;
    setSlideIndex((prev) => (prev + 1) % project.gallery.length);
  };

  return (
    <AnimatePresence>
      {project && activeSlide && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-violet-500/35 bg-[#07071a] shadow-[0_0_80px_rgba(99,102,241,0.3)]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/65 text-slate-200 backdrop-blur-md transition-all hover:border-violet-400/70 hover:bg-violet-500/20 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Scrollable Body */}
            <div className="overflow-y-auto">
              {/* Interactive Gallery Stage */}
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="relative aspect-[16/9] w-full overflow-hidden bg-[#03030c]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide.src}
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07071a] via-[#07071a]/25 to-transparent"
                />

                {/* Gallery Controls */}
                {project.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous project image"
                      className="absolute left-3 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-all hover:border-violet-400/70 hover:bg-violet-500/25"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next project image"
                      className="absolute right-3 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-all hover:border-violet-400/70 hover:bg-violet-500/25"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                {/* Title & Status Overlay */}
                <div className="absolute bottom-4 left-6 right-16">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/20 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-indigo-200 backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-violet-300" />
                      {project.status}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[0.62rem] text-slate-300 backdrop-blur-md">
                      {slideIndex + 1} / {project.gallery.length} · {activeSlide.tag}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-indigo-200/90">{project.subtitle}</p>
                </div>
              </div>

              {/* Thumbnail Strip & Caption */}
              {project.gallery.length > 1 && (
                <div className="border-b border-white/10 bg-[#050514] px-6 py-3.5 sm:px-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2.5 overflow-x-auto pb-1 sm:pb-0">
                      {project.gallery.map((item, idx) => {
                        const selected = idx === slideIndex;
                        return (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() => setSlideIndex(idx)}
                            aria-label={`View image ${idx + 1}: ${item.tag}`}
                            aria-current={selected ? 'true' : undefined}
                            className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-all ${
                              selected
                                ? 'border-violet-400 shadow-[0_0_16px_rgba(139,92,246,0.5)]'
                                : 'border-white/10 opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={item.src}
                              alt={item.alt}
                              className="h-full w-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[0.72rem] text-slate-400 sm:max-w-xs sm:text-right">
                      {activeSlide.caption}
                    </p>
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="space-y-6 p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.fullDescription}
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <h4 className="mb-2 font-display text-sm font-semibold text-indigo-200">
                      Problem
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-400">
                      {project.problemStatement}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <h4 className="mb-2 font-display text-sm font-semibold text-blue-200">
                      Approach &amp; Concept
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-400">
                      {project.solutionOverview}
                    </p>
                  </div>
                </div>

                {/* Key Highlights */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-semibold text-white">
                    <Layers className="h-4 w-4 text-violet-400" />
                    Key Highlights
                  </h4>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="mb-2.5 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-slate-400">
                    Technologies &amp; Focus Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Honest status note */}
                {project.note && (
                  <div className="flex items-start gap-3 rounded-2xl border border-blue-500/25 bg-blue-500/10 p-4 text-xs leading-relaxed text-blue-100/90">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                    <span>{project.note}</span>
                  </div>
                )}

                {/* Action Footer with editable link config support */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    {githubHref ? (
                      <a
                        href={githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-all hover:border-violet-400/70 hover:bg-violet-500/15"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub Repo
                      </a>
                    ) : (
                      <span
                        title={`Set in src/config/siteConfig.ts: ${project.githubUrl}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium text-slate-400"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub: editable in config
                      </span>
                    )}

                    {demoHref ? (
                      <a
                        href={demoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-blue-400/45 bg-blue-500/15 px-4 py-2 text-xs font-medium text-blue-100 transition-all hover:border-blue-300 hover:bg-blue-500/25"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    ) : (
                      <span
                        title={`Set in src/config/siteConfig.ts: ${project.liveDemoUrl}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium text-slate-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Demo: editable in config
                      </span>
                    )}
                  </div>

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
