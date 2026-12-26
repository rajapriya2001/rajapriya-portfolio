import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Rocket,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { JOURNEY } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Compass,
  Layers,
  Trophy,
  Sparkles,
  Rocket,
};

interface PinTheme {
  primary: string;
  secondary: string;
  glow: string;
  ring: string;
  panelBorder: string;
  badgeBg: string;
}

const PIN_THEMES: Record<string, PinTheme> = {
  foundation: {
    primary: '#38bdf8',
    secondary: '#0ea5e9',
    glow: 'rgba(56, 189, 248, 0.55)',
    ring: 'rgba(56, 189, 248, 0.35)',
    panelBorder: 'rgba(56, 189, 248, 0.4)',
    badgeBg: 'rgba(56, 189, 248, 0.14)',
  },
  creation: {
    primary: '#818cf8',
    secondary: '#6366f1',
    glow: 'rgba(129, 140, 248, 0.55)',
    ring: 'rgba(129, 140, 248, 0.35)',
    panelBorder: 'rgba(129, 140, 248, 0.4)',
    badgeBg: 'rgba(129, 140, 248, 0.14)',
  },
  breakthrough: {
    primary: '#fbbf24',
    secondary: '#f59e0b',
    glow: 'rgba(251, 191, 36, 0.65)',
    ring: 'rgba(251, 191, 36, 0.42)',
    panelBorder: 'rgba(251, 191, 36, 0.52)',
    badgeBg: 'rgba(251, 191, 36, 0.16)',
  },
  present: {
    primary: '#a855f7',
    secondary: '#8b5cf6',
    glow: 'rgba(168, 85, 247, 0.55)',
    ring: 'rgba(168, 85, 247, 0.35)',
    panelBorder: 'rgba(168, 85, 247, 0.42)',
    badgeBg: 'rgba(168, 85, 247, 0.15)',
  },
  future: {
    primary: '#e879f9',
    secondary: '#d946ef',
    glow: 'rgba(232, 121, 249, 0.55)',
    ring: 'rgba(232, 121, 249, 0.35)',
    panelBorder: 'rgba(232, 121, 249, 0.4)',
    badgeBg: 'rgba(232, 121, 249, 0.14)',
  },
};

export const JourneySection: React.FC = () => {
  // Start with the golden SIH 2025 Winner milestone highlighted at center
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const activeStep = JOURNEY[activeIndex];
  const activeTheme = PIN_THEMES[activeStep.id] ?? PIN_THEMES.foundation;
  const ActiveIcon = ICON_MAP[activeStep.iconKey] || Sparkles;

  // Lightweight deterministic distant stars (zero JS loop)
  const stars = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        id: i,
        left: `${(i * 37.3 + 7) % 100}%`,
        top: `${(i * 23.7 + 5) % 68}%`,
        size: i % 5 === 0 ? 2.5 : i % 3 === 0 ? 2 : 1.2,
        delay: `${(i * 0.37) % 4}s`,
        duration: `${3 + (i % 4)}s`,
        opacity: 0.25 + (i % 5) * 0.12,
      })),
    []
  );

  const stepBy = (dir: number) => {
    setActiveIndex((prev) => (prev + dir + JOURNEY.length) % JOURNEY.length);
  };

  return (
    <section
      id="journey"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] py-28 sm:py-36"
      style={{
        background:
          'radial-gradient(ellipse 80% 58% at 50% 42%, #131138 0%, #07081d 48%, #020208 100%)',
      }}
    >
      {/* Subtle Animated Starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {stars.map((s) => (
          <motion.span
            key={s.id}
            animate={{ opacity: [s.opacity * 0.35, s.opacity, s.opacity * 0.35] }}
            transition={{
              duration: parseFloat(s.duration),
              delay: parseFloat(s.delay),
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-indigo-100"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
            }}
          />
        ))}
      </div>

      {/* Perspective Grid Floor Receding into Horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[48%] overflow-hidden"
      >
        <div
          className="absolute -inset-x-[25%] bottom-[-40%] h-[155%]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(99, 102, 241, 0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.16) 1px, transparent 1px)',
            backgroundSize: '58px 46px',
            transform: 'perspective(560px) rotateX(68deg)',
            transformOrigin: '50% 100%',
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0) 95%)',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0) 95%)',
          }}
        />
      </div>

      {/* Soft ambient horizon glow behind active milestone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] h-[280px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[130px] transition-colors duration-700"
        style={{ background: activeTheme.glow }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <SectionHeading
          chapter="Scene 07"
          eyebrow="My Journey"
          title="Chapters of Growth"
          accentWord="Growth"
        />

        {/* ============================================================
            DESKTOP HORIZONTAL FUTURISTIC TIMELINE (>= lg)
            Clean 3-row flow: Pins -> Glowing Line -> Titles (ZERO overlap!)
            ============================================================ */}
        <div
          role="tablist"
          aria-label="My Journey milestones"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') stepBy(1);
            if (e.key === 'ArrowLeft') stepBy(-1);
          }}
          className="relative hidden pb-12 pt-4 lg:block"
        >
          {/* ROW 1: Floating neon location-pin markers */}
          <div className="grid grid-cols-5 gap-4">
            {JOURNEY.map((step, idx) => {
              const Icon = ICON_MAP[step.iconKey] || Sparkles;
              const theme = PIN_THEMES[step.id] ?? PIN_THEMES.foundation;
              const isActive = idx === activeIndex;
              const isGold = step.id === 'breakthrough';

              return (
                <motion.button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="journey-detail-panel"
                  onClick={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, y: 20, scale: 0.85 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.18 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col items-center pb-5 pt-2 outline-none"
                >
                  <motion.div
                    animate={isActive ? { y: [0, -7, 0] } : { y: [0, -3, 0] }}
                    transition={{
                      duration: isGold ? 3.2 : 4.2 + idx * 0.25,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  >
                    {isActive && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.55], opacity: [0.7, 0] }}
                        transition={{
                          duration: 2.1,
                          repeat: Infinity,
                          ease: 'easeOut',
                        }}
                        className="pointer-events-none absolute -bottom-1 h-10 w-10 rounded-full border-2"
                        style={{ borderColor: theme.primary }}
                      />
                    )}

                    <div
                      className="relative flex h-14 w-14 -rotate-45 items-center justify-center rounded-bl-md rounded-br-full rounded-tl-full rounded-tr-full border-2 transition-all duration-300"
                      style={{
                        borderColor: isActive || isGold ? theme.primary : `${theme.primary}80`,
                        background: isActive
                          ? `linear-gradient(135deg, ${theme.primary}38, #080920 75%)`
                          : '#080920',
                        boxShadow: isActive
                          ? `0 0 32px ${theme.glow}, inset 0 0 14px ${theme.ring}`
                          : isGold
                            ? `0 0 22px ${theme.glow}`
                            : `0 0 14px ${theme.ring}`,
                      }}
                    >
                      <Icon
                        className="h-5 w-5 rotate-45 transition-transform duration-300 group-hover:scale-110"
                        style={{ color: theme.primary }}
                      />
                    </div>
                  </motion.div>
                </motion.button>
              );
            })}
          </div>

          {/* ROW 2: Glowing horizontal line + traveling light pulse + exact centered dots */}
          <div className="relative flex h-6 items-center">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 origin-left rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, #38bdf8 0%, #818cf8 25%, #fbbf24 50%, #a855f7 75%, #e879f9 100%)',
                boxShadow: '0 0 18px rgba(139, 92, 246, 0.55)',
              }}
            />

            <motion.div
              aria-hidden="true"
              animate={{ left: ['0%', '92%'], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute top-1/2 h-[4px] w-20 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-white to-transparent blur-[1px]"
            />

            <div className="relative z-10 grid w-full grid-cols-5 gap-4">
              {JOURNEY.map((step, idx) => {
                const theme = PIN_THEMES[step.id] ?? PIN_THEMES.foundation;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    aria-label={`Select milestone: ${step.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className="flex justify-center outline-none"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border-2 transition-all duration-300"
                      style={{
                        borderColor: theme.primary,
                        backgroundColor: isActive ? theme.primary : '#050618',
                        boxShadow: isActive ? `0 0 16px ${theme.glow}` : undefined,
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* ROW 3: Crisp non-overlapping milestone titles cleanly below the glowing line */}
          <div className="mt-4 grid grid-cols-5 gap-4">
            {JOURNEY.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="flex justify-center px-1 outline-none"
                >
                  <span
                    className={`max-w-[165px] text-center font-display text-xs font-semibold leading-snug transition-colors ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            MOBILE / TABLET VERTICAL TIMELINE (< lg)
            ============================================================ */}
        <div className="relative mb-10 flex flex-col gap-3 lg:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-[23px] top-5 w-[2px] rounded-full"
            style={{
              background:
                'linear-gradient(180deg, #38bdf8 0%, #818cf8 25%, #fbbf24 50%, #a855f7 75%, #e879f9 100%)',
              opacity: 0.65,
            }}
          />

          {JOURNEY.map((step, idx) => {
            const Icon = ICON_MAP[step.iconKey] || Sparkles;
            const theme = PIN_THEMES[step.id] ?? PIN_THEMES.foundation;
            const isActive = idx === activeIndex;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative flex items-center gap-4 rounded-2xl border px-3 py-3 text-left transition-all ${
                  isActive
                    ? 'bg-[#0c0e28]/90'
                    : 'border-transparent bg-white/[0.02] hover:bg-white/[0.04]'
                }`}
                style={{
                  borderColor: isActive ? theme.panelBorder : undefined,
                  boxShadow: isActive ? `0 0 24px ${theme.ring}` : undefined,
                }}
              >
                <div
                  className="relative z-10 flex h-11 w-11 shrink-0 -rotate-45 items-center justify-center rounded-bl-sm rounded-br-full rounded-tl-full rounded-tr-full border-2"
                  style={{
                    borderColor: theme.primary,
                    background: isActive ? `${theme.primary}28` : '#07081c',
                    boxShadow: isActive ? `0 0 18px ${theme.glow}` : undefined,
                  }}
                >
                  <Icon className="h-4 w-4 rotate-45" style={{ color: theme.primary }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em]">
                    <span style={{ color: theme.primary }}>{step.phase}</span>
                    <span className="text-zinc-500">· {step.period}</span>
                  </div>
                  <p className="truncate font-display text-sm font-bold text-white">
                    {step.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* ============================================================
            FLOATING HOLOGRAPHIC MILESTONE DETAIL PANEL
            ============================================================ */}
        <div
          id="journey-detail-panel"
          role="tabpanel"
          aria-live="polite"
          className="relative mx-auto mt-2 max-w-3xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl border bg-[#080a20]/82 p-7 backdrop-blur-xl sm:p-9"
              style={{
                borderColor: activeTheme.panelBorder,
                boxShadow: `0 28px 75px rgba(0,0,0,0.68), 0 0 42px ${activeTheme.ring}`,
              }}
            >
              {/* Crisp top accent hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, transparent 0%, ${activeTheme.primary} 50%, transparent 100%)`,
                }}
              />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                    style={{
                      borderColor: activeTheme.panelBorder,
                      backgroundColor: activeTheme.badgeBg,
                      boxShadow: `0 0 22px ${activeTheme.ring}`,
                    }}
                  >
                    <ActiveIcon className="h-5 w-5" style={{ color: activeTheme.primary }} />
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.2em]">
                      <span style={{ color: activeTheme.primary }}>{activeStep.phase}</span>
                      <span className="text-zinc-600">·</span>
                      <span className="text-zinc-400">{activeStep.period}</span>
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-white sm:text-[1.75rem]">
                      {activeStep.title}
                    </h3>
                    <p
                      className="mt-0.5 font-serif text-lg italic"
                      style={{ color: activeTheme.primary }}
                    >
                      {activeStep.subtitle}
                    </p>
                  </div>
                </div>

                {/* Quick Step Arrows */}
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepBy(-1)}
                    aria-label="Previous milestone"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepBy(1)}
                    aria-label="Next milestone"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-5 text-sm font-light leading-[1.8] text-zinc-300 sm:text-base">
                {activeStep.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {activeStep.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-3 py-1 font-mono text-[0.68rem] font-medium"
                    style={{
                      borderColor: `${activeTheme.primary}45`,
                      backgroundColor: activeTheme.badgeBg,
                      color: activeTheme.primary,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
