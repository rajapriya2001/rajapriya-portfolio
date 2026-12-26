import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Atom,
  BookOpen,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Cpu,
  Globe,
  Lightbulb,
  MessageSquareHeart,
  Palette,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { SKILLS } from '../data/portfolioData';
import type { SkillItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  Terminal,
  Coffee,
  Cpu,
  BrainCircuit,
  Atom,
  Globe,
  Palette,
  Lightbulb,
  MessageSquareHeart,
};

interface BookStyle {
  coverGrad: string;
  spineGrad: string;
  bandColor: string;
  glow: string;
  edition: string;
}

const BOOK_STYLES: Record<string, BookStyle> = {
  python: {
    coverGrad: 'linear-gradient(155deg, #251352 0%, #100826 58%, #070411 100%)',
    spineGrad: 'linear-gradient(90deg, #0b051b 0%, #24124f 50%, #0d061f 100%)',
    bandColor: '#a78bfa',
    glow: 'rgba(139, 92, 246, 0.55)',
    edition: 'Vol. 01',
  },
  java: {
    coverGrad: 'linear-gradient(155deg, #161d4f 0%, #0b0e29 58%, #050612 100%)',
    spineGrad: 'linear-gradient(90deg, #07091b 0%, #1c2463 50%, #090c22 100%)',
    bandColor: '#60a5fa',
    glow: 'rgba(96, 165, 250, 0.5)',
    edition: 'Vol. 02',
  },
  c: {
    coverGrad: 'linear-gradient(155deg, #2a1442 0%, #130921 58%, #07040e 100%)',
    spineGrad: 'linear-gradient(90deg, #0d0617 0%, #2e164a 50%, #0c0516 100%)',
    bandColor: '#c4b5fd',
    glow: 'rgba(167, 139, 250, 0.5)',
    edition: 'Vol. 03',
  },
  'ai-ml': {
    coverGrad: 'linear-gradient(155deg, #3b1368 0%, #180831 58%, #080314 100%)',
    spineGrad: 'linear-gradient(90deg, #120526 0%, #3d156e 50%, #0f0420 100%)',
    bandColor: '#d8b4fe',
    glow: 'rgba(192, 132, 252, 0.62)',
    edition: 'Vol. 04',
  },
  react: {
    coverGrad: 'linear-gradient(155deg, #13254f 0%, #091127 58%, #040712 100%)',
    spineGrad: 'linear-gradient(90deg, #060c1d 0%, #172e63 50%, #070d20 100%)',
    bandColor: '#7dd3fc',
    glow: 'rgba(56, 189, 248, 0.5)',
    edition: 'Vol. 05',
  },
  'web-dev': {
    coverGrad: 'linear-gradient(155deg, #1d1c54 0%, #0d0c29 58%, #050512 100%)',
    spineGrad: 'linear-gradient(90deg, #08071c 0%, #222063 50%, #09081e 100%)',
    bandColor: '#93c5fd',
    glow: 'rgba(99, 102, 241, 0.52)',
    edition: 'Vol. 06',
  },
  'ui-ux': {
    coverGrad: 'linear-gradient(155deg, #38125c 0%, #160729 58%, #070312 100%)',
    spineGrad: 'linear-gradient(90deg, #0e041b 0%, #3f1666 50%, #0c0418 100%)',
    bandColor: '#e879f9',
    glow: 'rgba(168, 85, 247, 0.55)',
    edition: 'Vol. 07',
  },
  'problem-solving': {
    coverGrad: 'linear-gradient(155deg, #211859 0%, #0e0a2b 58%, #050412 100%)',
    spineGrad: 'linear-gradient(90deg, #09061d 0%, #261c69 50%, #08061a 100%)',
    bandColor: '#a5b4fc',
    glow: 'rgba(129, 140, 248, 0.52)',
    edition: 'Vol. 08',
  },
  communication: {
    coverGrad: 'linear-gradient(155deg, #2e154e 0%, #130824 58%, #06030e 100%)',
    spineGrad: 'linear-gradient(90deg, #0c0419 0%, #341957 50%, #0a0415 100%)',
    bandColor: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.5)',
    edition: 'Vol. 09',
  },
};

const SHELVES: {
  id: string;
  label: string;
  subtitle: string;
  skillIds: string[];
}[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    subtitle: 'Shelf I · Foundations of Logic & Structure',
    skillIds: ['python', 'java', 'c'],
  },
  {
    id: 'ai-web',
    label: 'AI & Web',
    subtitle: 'Shelf II · Intelligence & Modern Interfaces',
    skillIds: ['ai-ml', 'react', 'web-dev'],
  },
  {
    id: 'creative',
    label: 'Creative & Personal',
    subtitle: 'Shelf III · Design Thinking & Collaboration',
    skillIds: ['ui-ux', 'problem-solving', 'communication'],
  },
];

const bookPageVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    rotateY: dir >= 0 ? 18 : -18,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir: number) => ({
    opacity: 0,
    rotateY: dir >= 0 ? -18 : 18,
    scale: 0.96,
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
  }),
};

export const SkillsSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [touchPreviewId, setTouchPreviewId] = useState<string | null>(null);
  const [[openIndex, pageDir], setOpenState] = useState<[number | null, number]>([
    null,
    1,
  ]);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    setIsTouchDevice(mq.matches);
    const listener = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const openSkill: SkillItem | null =
    openIndex !== null ? SKILLS[openIndex] ?? null : null;

  const openBookById = (id: string) => {
    const idx = SKILLS.findIndex((s) => s.id === id);
    if (idx !== -1) setOpenState([idx, 1]);
  };

  const closeBook = () => {
    setOpenState([null, 1]);
  };

  const stepBook = (dir: number) => {
    setOpenState(([prev]) => {
      if (prev === null) return [null, dir];
      const next = (prev + dir + SKILLS.length) % SKILLS.length;
      return [next, dir];
    });
  };

  // Keyboard navigation when book is open
  useEffect(() => {
    if (openIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBook();
      if (e.key === 'ArrowRight') stepBook(1);
      if (e.key === 'ArrowLeft') stepBook(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openIndex]);

  const handleBookClick = (skillId: string) => {
    if (isTouchDevice) {
      // First tap pulls book forward revealing cover; second tap opens it
      if (touchPreviewId !== skillId) {
        setTouchPreviewId(skillId);
        return;
      }
    }
    openBookById(skillId);
  };

  const activeStyle = openSkill ? BOOK_STYLES[openSkill.id] : null;
  const OpenIcon = openSkill ? ICON_MAP[openSkill.iconKey] || BookOpen : BookOpen;

  return (
    <section
      id="skills"
      className="relative scroll-mt-16 overflow-x-clip border-t border-white/[0.06] py-28 sm:py-36"
      style={{
        background:
          'radial-gradient(ellipse 75% 58% at 50% 42%, rgba(49, 20, 92, 0.28) 0%, rgba(12, 8, 22, 0.96) 62%, #050508 100%)',
      }}
    >
      {/* Ambient library overhead violet lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-[320px] w-[760px] -translate-x-1/2 rounded-full bg-violet-600/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <SectionHeading
          chapter="Scene 03"
          eyebrow="The Skills Library"
          title="Volumes of Craft"
          accentWord="Craft"
          subtitle={
            isTouchDevice
              ? 'Tap any book to reveal its cover, then tap again to open the knowledge inside.'
              : 'Hover any volume to draw it forward from the shelf — click to open the book and read inside.'
          }
        />

        {/* Three Atmospheric Bookshelves */}
        <div className="space-y-16 sm:space-y-20">
          {SHELVES.map((shelf) => {
            const shelfSkills = shelf.skillIds
              .map((id) => SKILLS.find((s) => s.id === id))
              .filter(Boolean) as SkillItem[];

            return (
              <motion.div
                key={shelf.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Shelf Collection Label */}
                <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#f4f4f6] sm:text-2xl">
                      {shelf.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-zinc-400">
                    {shelf.subtitle}
                  </span>
                </div>

                {/* Books Standing on 3D Shelf */}
                <div
                  style={{ perspective: '1300px' }}
                  className="relative px-2 pb-1 pt-2 sm:px-6"
                >
                  <div className="relative z-10 grid grid-cols-1 justify-items-center gap-9 sm:grid-cols-3 sm:gap-8 lg:gap-12">
                    {shelfSkills.map((skill) => {
                      const style = BOOK_STYLES[skill.id];
                      const Icon = ICON_MAP[skill.iconKey] || Terminal;
                      const isActive = isTouchDevice
                        ? touchPreviewId === skill.id
                        : hoveredId === skill.id;
                      const isOpen = openSkill?.id === skill.id;

                      return (
                        <button
                          key={skill.id}
                          type="button"
                          data-cursor="card"
                          aria-label={`${skill.name} — ${
                            isActive ? 'click to open book' : 'hover or tap to preview'
                          }`}
                          onMouseEnter={() => !isTouchDevice && setHoveredId(skill.id)}
                          onMouseLeave={() => !isTouchDevice && setHoveredId(null)}
                          onFocus={() => setHoveredId(skill.id)}
                          onBlur={() => setHoveredId(null)}
                          onClick={() => handleBookClick(skill.id)}
                          style={{
                            transformStyle: 'preserve-3d',
                            transform: isActive
                              ? 'translate3d(0, -14px, 44px) rotateY(0deg) scale(1.06)'
                              : 'translate3d(0, 0, 0) rotateY(-18deg) scale(1)',
                            opacity: isOpen ? 0.35 : 1,
                            transition:
                              'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease',
                          }}
                          className="group relative h-[290px] w-[198px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                          {/* Floor shadow cast onto shelf */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-3 left-2 right-2 h-5 rounded-full bg-black/80 blur-md transition-all duration-500"
                            style={{
                              transform: isActive ? 'scale(0.88) translateY(8px)' : 'scale(1)',
                              opacity: isActive ? 0.55 : 0.88,
                            }}
                          />

                          {/* Left 3D Spine */}
                          <div
                            aria-hidden="true"
                            style={{
                              width: '38px',
                              background: style.spineGrad,
                              transform: 'rotateY(-90deg) translateZ(19px)',
                              transformOrigin: 'center center',
                            }}
                            className="absolute bottom-0 left-[-19px] top-0 flex flex-col items-center justify-between rounded-l-sm border-y border-l border-white/10 py-4"
                          >
                            <span
                              className="h-[2px] w-5 opacity-75"
                              style={{ backgroundColor: style.bandColor }}
                            />
                            <span
                              style={{ writingMode: 'vertical-rl' }}
                              className="rotate-180 font-mono text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-zinc-200"
                            >
                              {skill.name}
                            </span>
                            <span
                              className="h-[2px] w-5 opacity-75"
                              style={{ backgroundColor: style.bandColor }}
                            />
                          </div>

                          {/* Right Stacked Ivory Page Block Edge */}
                          <div
                            aria-hidden="true"
                            style={{
                              width: '34px',
                              transform: 'rotateY(90deg) translateZ(181px)',
                              background:
                                'repeating-linear-gradient(180deg, #ece6fa 0px, #ece6fa 2px, #cbbde8 3px)',
                            }}
                            className="absolute bottom-[5px] left-0 top-[5px] rounded-r-[2px] opacity-90 shadow-inner"
                          />

                          {/* Top Page Edge */}
                          <div
                            aria-hidden="true"
                            style={{
                              height: '34px',
                              transform: 'rotateX(90deg) translateZ(17px)',
                              background:
                                'linear-gradient(90deg, #cabae8 0%, #f1ecff 50%, #bfb0de 100%)',
                            }}
                            className="absolute left-[4px] right-[4px] top-[-17px] opacity-80"
                          />

                          {/* Hardcover Front Face */}
                          <div
                            style={{
                              background: style.coverGrad,
                              transform: 'translateZ(19px)',
                              boxShadow: isActive
                                ? `0 22px 54px rgba(0,0,0,0.75), 0 0 38px ${style.glow}, inset 0 0 0 1px ${style.bandColor}88`
                                : '0 14px 36px rgba(0,0,0,0.68), inset 0 0 0 1px rgba(255,255,255,0.12)',
                            }}
                            className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[4px] p-5 text-left transition-shadow duration-500"
                          >
                            {/* Subtle hardcover inner hairline border */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-[10px] rounded-[2px] border"
                              style={{ borderColor: `${style.bandColor}38` }}
                            />
                            {/* Spine hinge crease line */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute bottom-0 left-[12px] top-0 w-px bg-black/50 shadow-[1px_0_0_rgba(255,255,255,0.08)]"
                            />

                            {/* Top Edition & Emblem */}
                            <div className="relative z-10 flex items-center justify-between pl-2">
                              <span
                                className="font-mono text-[0.58rem] uppercase tracking-[0.2em]"
                                style={{ color: style.bandColor }}
                              >
                                {style.edition}
                              </span>
                              <span
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]"
                                style={{
                                  boxShadow: isActive
                                    ? `0 0 16px ${style.glow}`
                                    : undefined,
                                }}
                              >
                                <Icon
                                  className="h-4 w-4"
                                  style={{ color: style.bandColor }}
                                />
                              </span>
                            </div>

                            {/* Crisp Readable Skill Title on Cover */}
                            <div className="relative z-10 my-auto pl-2 pr-1">
                              <div
                                className="mb-3 h-px w-8 opacity-75"
                                style={{ backgroundColor: style.bandColor }}
                              />
                              <h4 className="font-display text-lg font-extrabold uppercase leading-[1.15] tracking-[0.04em] text-[#f7f4ff]">
                                {skill.name}
                              </h4>
                              <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-zinc-400">
                                {skill.category}
                              </p>
                            </div>

                            {/* Bottom Open Prompt */}
                            <div className="relative z-10 flex items-center justify-between pl-2 text-[0.62rem]">
                              <span
                                className="font-mono uppercase tracking-[0.14em] transition-opacity duration-300"
                                style={{
                                  color: style.bandColor,
                                  opacity: isActive ? 1 : 0.65,
                                }}
                              >
                                {isActive ? 'Open Volume →' : 'Inspect'}
                              </span>
                              <BookOpen
                                className="h-3.5 w-3.5 transition-opacity duration-300"
                                style={{
                                  color: style.bandColor,
                                  opacity: isActive ? 1 : 0.4,
                                }}
                              />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dark Metallic / Walnut Bookshelf Ledge with Subtle Purple Edge Light */}
                  <div aria-hidden="true" className="relative mt-1">
                    <div
                      className="h-4 w-full rounded-[3px] border-t border-violet-300/25"
                      style={{
                        background:
                          'linear-gradient(180deg, #271a38 0%, #150e20 55%, #09060e 100%)',
                        boxShadow:
                          '0 -4px 20px rgba(139, 92, 246, 0.2), 0 18px 42px rgba(0, 0, 0, 0.85)',
                      }}
                    />
                    <div className="mx-auto h-1.5 w-[94%] rounded-b-lg bg-black/70 blur-sm" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* FULL OPEN 3D HARDCOVER BOOK MODAL */}
      <AnimatePresence>
        {openSkill && openIndex !== null && activeStyle && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="open-skill-book-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeBook}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/82 px-4 pb-6 pt-16 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.82, rotateX: 16, y: 24 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.86, rotateX: -10, y: 18 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ perspective: '1600px' }}
              className="relative w-full max-w-4xl"
            >
              {/* Return to Shelf / Close Button */}
              <button
                type="button"
                onClick={closeBook}
                aria-label="Close book and return to shelf"
                className="absolute -top-12 right-0 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-zinc-200 backdrop-blur-md transition-all hover:border-violet-400/70 hover:bg-violet-500/20 hover:text-white sm:-top-11"
              >
                <span>Return to Shelf</span>
                <X className="h-3.5 w-3.5" />
              </button>

              {/* Outer Hardcover Binding Frame */}
              <div
                className="relative max-h-[82vh] overflow-y-auto rounded-2xl border border-violet-400/35 p-2.5 sm:p-3.5"
                style={{
                  background: activeStyle.coverGrad,
                  boxShadow: `0 40px 100px rgba(0,0,0,0.88), 0 0 65px ${activeStyle.glow}`,
                }}
              >
                {/* Animated Two-Page Spread */}
                <AnimatePresence mode="wait" custom={pageDir}>
                  <motion.div
                    key={openSkill.id}
                    custom={pageDir}
                    variants={bookPageVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    style={{ transformStyle: 'preserve-3d' }}
                    className="relative grid min-h-[380px] grid-cols-1 overflow-hidden rounded-xl border border-white/10 bg-[#100a24] md:grid-cols-2"
                  >
                    {/* Center Book Spine Gutter Shadow (desktop) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-20 hidden w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/70 to-transparent md:block"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-20 hidden w-px -translate-x-1/2 bg-violet-300/20 md:block"
                    />

                    {/* LEFT PAGE — Title, Edition & Emblem */}
                    <div className="relative flex flex-col justify-between border-b border-white/10 bg-gradient-to-br from-[#160e30] to-[#0e081f] p-7 sm:p-9 md:border-b-0 md:border-r md:border-white/5">
                      <div className="flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.22em]">
                        <span style={{ color: activeStyle.bandColor }}>
                          {activeStyle.edition}
                        </span>
                        <span className="text-zinc-400">{openSkill.category}</span>
                      </div>

                      <div className="my-8 flex flex-col items-start gap-4">
                        <span
                          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04]"
                          style={{
                            boxShadow: `0 0 28px ${activeStyle.glow}`,
                          }}
                        >
                          <OpenIcon
                            className="h-7 w-7"
                            style={{ color: activeStyle.bandColor }}
                          />
                        </span>
                        <h3
                          id="open-skill-book-title"
                          className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
                        >
                          {openSkill.name}
                        </h3>
                        <p className="font-serif text-lg italic leading-snug text-indigo-200/90">
                          {openSkill.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-zinc-500">
                        <span>Page {openIndex * 2 + 1}</span>
                        <span>Skills Library</span>
                      </div>
                    </div>

                    {/* RIGHT PAGE — Description, Focus Areas & Learning Details */}
                    <div className="relative flex flex-col justify-between bg-gradient-to-bl from-[#130c2b] to-[#0b061a] p-7 sm:p-9">
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-indigo-300">
                          <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                          <span>Inside This Volume</span>
                        </div>

                        <p className="text-sm leading-[1.82] text-zinc-200 sm:text-[0.98rem]">
                          {openSkill.details}
                        </p>

                        <div>
                          <p className="mb-3 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-zinc-400">
                            Related Areas &amp; Focus
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {openSkill.highlights.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border px-3 py-1 text-xs font-medium text-indigo-100"
                                style={{
                                  borderColor: `${activeStyle.bandColor}50`,
                                  backgroundColor: `${activeStyle.bandColor}18`,
                                }}
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-zinc-500">
                        <span>
                          {String(openIndex + 1).padStart(2, '0')} /{' '}
                          {String(SKILLS.length).padStart(2, '0')}
                        </span>
                        <span>Page {openIndex * 2 + 2}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Previous / Next Volume Navigation */}
              <div className="mt-5 flex items-center justify-between gap-3 px-1">
                <button
                  type="button"
                  onClick={() => stepBook(-1)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-5 py-2 text-xs font-medium text-zinc-200 backdrop-blur-md transition-all hover:border-violet-400/65 hover:bg-violet-500/20 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous Volume
                </button>

                <button
                  type="button"
                  onClick={closeBook}
                  className="hidden rounded-full border border-white/10 px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white sm:inline-flex"
                >
                  Close Book
                </button>

                <button
                  type="button"
                  onClick={() => stepBook(1)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-5 py-2 text-xs font-medium text-zinc-200 backdrop-blur-md transition-all hover:border-violet-400/65 hover:bg-violet-500/20 hover:text-white"
                >
                  Next Volume
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
