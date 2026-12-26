import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownToLine, Award, BadgeCheck, Code2, GraduationCap, Trophy } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SKILLS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

type AboutTabId = 'biography' | 'experience' | 'education' | 'skills';

const ABOUT_TABS: { id: AboutTabId; label: string }[] = [
  { id: 'biography', label: 'BIOGRAPHY' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'skills', label: 'SKILLS' },
];

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AboutTabId>('biography');
  const sectionRef = useRef<HTMLElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cube = cubeRef.current;
    const shadow = shadowRef.current;
    const portraitWrap = portraitWrapRef.current;
    const portraitImg = portraitImgRef.current;
    if (!section || !cube || !shadow || !portraitWrap || !portraitImg) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // DESKTOP & TABLET (>= 768px): Synchronized CSS 3D Space Cube Transition
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const headingEls = gsap.utils.toArray<HTMLElement>('.about-heading-3d', section);
        const bodyEls = gsap.utils.toArray<HTMLElement>('.about-body-reveal', section);

        const playCubeTransition = (direction: 'forward' | 'backward') => {
          if (activeTlRef.current) {
            activeTlRef.current.kill();
            activeTlRef.current = null;
          }

          const isForward = direction === 'forward';
          const tl = gsap.timeline({
            onComplete: () => {
              gsap.set(cube, { clearProps: 'transform,transformOrigin,opacity' });
              gsap.set(headingEls, { clearProps: 'transform,filter' });
              gsap.set(portraitWrap, { clearProps: 'transform' });
              activeTlRef.current = null;
            },
          });
          activeTlRef.current = tl;

          gsap.set(cube, {
            transformOrigin: `50% ${isForward ? '0%' : '100%'} -160px`,
            rotateX: isForward ? -54 : 54,
            rotateY: isForward ? 4 : -4,
            z: -220,
            scale: 0.92,
            opacity: 0.25,
          });

          gsap.set(shadow, {
            opacity: 0.7,
            background: isForward
              ? 'linear-gradient(180deg, rgba(2,2,8,0.88) 0%, rgba(20,16,48,0.42) 48%, rgba(2,2,8,0.2) 100%)'
              : 'linear-gradient(0deg, rgba(2,2,8,0.88) 0%, rgba(20,16,48,0.42) 48%, rgba(2,2,8,0.2) 100%)',
          });

          gsap.set(headingEls, {
            opacity: 0,
            y: isForward ? 26 : -26,
            z: -50,
            rotateX: isForward ? 22 : -22,
            filter: 'blur(7px)',
          });

          gsap.set(portraitWrap, {
            clipPath: isForward
              ? 'inset(100% 0% 0% 0% round 32px)'
              : 'inset(0% 0% 100% 0% round 32px)',
            rotateY: isForward ? -8 : 8,
            scale: 0.95,
            opacity: 0.25,
          });

          gsap.set(portraitImg, { scale: 1.08 });
          gsap.set(bodyEls, { opacity: 0, y: isForward ? 18 : -18 });

          // Beat 1: 3D cube rotates smoothly into place
          tl.to(cube, {
            rotateX: 0,
            rotateY: 0,
            z: 0,
            scale: 1,
            opacity: 1,
            duration: 0.92,
            ease: 'power3.out',
          })
            .to(shadow, { opacity: 0, duration: 0.88, ease: 'power2.out' }, 0)
            // Beat 2: Badge, heading & tabs pop into focus
            .to(
              headingEls,
              {
                opacity: 1,
                y: 0,
                z: 0,
                rotateX: 0,
                filter: 'blur(0px)',
                duration: 0.7,
                stagger: 0.08,
                ease: 'power3.out',
              },
              0.2
            )
            // Beat 3: Full-bleed portrait reveals via clipping mask + subtle 3D settle
            .to(
              portraitWrap,
              {
                clipPath: 'inset(0% 0% 0% 0% round 32px)',
                rotateY: 0,
                scale: 1,
                opacity: 1,
                duration: 0.95,
                ease: 'power4.out',
              },
              0.28
            )
            .to(portraitImg, { scale: 1.08, duration: 1.05, ease: 'power3.out' }, 0.3)
            // Beat 4: Tab body & Download My CV button settle into place
            .to(
              bodyEls,
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: 'power2.out',
              },
              0.48
            );
        };

        ScrollTrigger.create({
          trigger: section,
          start: 'top 76%',
          end: 'bottom 24%',
          onEnter: () => playCubeTransition('forward'),
          onEnterBack: () => playCubeTransition('backward'),
        });

        // Subtle vertical depth parallax on right portrait once settled (no top gap)
        gsap.fromTo(
          portraitImg,
          { yPercent: -2.5, scale: 1.08 },
          {
            yPercent: 2.5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      });

      // MOBILE (< 768px): Lightweight 2D slide + portrait clip reveal
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const headingEls = gsap.utils.toArray<HTMLElement>('.about-heading-3d', section);
        const bodyEls = gsap.utils.toArray<HTMLElement>('.about-body-reveal', section);

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          })
          .from(headingEls, {
            opacity: 0,
            y: 20,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
          })
          .from(
            bodyEls,
            {
              opacity: 0,
              y: 16,
              duration: 0.5,
              stagger: 0.06,
              ease: 'power2.out',
            },
            '-=0.3'
          )
          .fromTo(
            portraitWrap,
            { clipPath: 'inset(10% 0% 10% 0% round 32px)', opacity: 0.4, scale: 0.96 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 32px)',
              opacity: 1,
              scale: 1,
              duration: 0.72,
              ease: 'power3.out',
            },
            '-=0.45'
          );
      });

      return () => {
        if (activeTlRef.current) {
          activeTlRef.current.kill();
          activeTlRef.current = null;
        }
        mm.revert();
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative scroll-mt-16 overflow-x-clip border-t border-white/[0.06] bg-[#07070c]"
      style={{ perspective: '1600px' }}
    >
      {/* Transient 3D Cube Plane */}
      <div
        ref={cubeRef}
        className="relative z-10 grid min-h-[680px] w-full grid-cols-1 lg:min-h-[88vh] lg:grid-cols-12"
        style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
      >
        {/* Transient directional shadow overlay during cube rotation */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 opacity-0"
        />

        {/* LEFT COLUMN — Deep Dark Editorial Info Panel + Interactive Tabs */}
        <div className="flex flex-col justify-center bg-[#07070c] px-6 py-20 sm:px-12 lg:col-span-7 lg:px-16 xl:px-24">
          <div className="mx-auto w-full max-w-2xl lg:mx-0">
            {/* Soft Purple Pill Badge */}
            <div className="about-heading-3d mb-5">
              <span className="inline-flex items-center rounded-full border border-violet-500/35 bg-violet-500/15 px-4 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-indigo-300">
                About Me
              </span>
            </div>

            {/* Bold Headline */}
            <h2 className="about-heading-3d font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#f4f4f6] sm:text-5xl xl:text-[3.75rem]">
              Crafting Intelligent{' '}
              <em className="font-serif text-[1.12em] font-normal italic text-indigo-300">
                Experiences
              </em>
            </h2>

            {/* Interactive Tab Bar with sliding purple indicator */}
            <div
              role="tablist"
              aria-label="About Rajapriya Shankar tabs"
              className="about-heading-3d mt-9 flex flex-wrap gap-x-7 gap-y-2 border-b border-white/10 sm:gap-x-10"
            >
              {ABOUT_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`about-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`about-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative pb-3.5 font-mono text-xs font-semibold tracking-[0.16em] transition-colors sm:text-[0.84rem] ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span
                        layoutId="aboutTabUnderline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute bottom-[-1px] left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-indigo-400 via-violet-500 to-purple-400 shadow-[0_0_12px_rgba(139,92,246,0.75)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Animated Tab Content Area */}
            <div className="about-body-reveal mt-8 min-h-[215px]">
              <AnimatePresence mode="wait">
                {activeTab === 'biography' && (
                  <motion.div
                    key="biography"
                    role="tabpanel"
                    id="about-panel-biography"
                    aria-labelledby="about-tab-biography"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-8"
                  >
                    <p className="text-[1.06rem] font-light leading-[1.78] text-zinc-300 sm:text-[1.18rem]">
                      Hello! I&apos;m{' '}
                      <strong className="font-semibold text-white">
                        Rajapriya Shankar
                      </strong>
                      , an undergraduate (UG) Artificial Intelligence and Machine Learning
                      engineering student who loves turning curious ideas into clear,
                      purposeful digital experiences. Winning{' '}
                      <span className="font-medium text-indigo-200">
                        Smart India Hackathon 2025
                      </span>{' '}
                      reinforced my drive to combine thoughtful UI/UX design with
                      practical intelligence.
                    </p>

                    {/* Clean 2x2 Metadata Grid (real info only) */}
                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-zinc-500">
                          Name
                        </p>
                        <p className="mt-1 font-display text-[1.12rem] font-bold text-white">
                          Rajapriya Shankar
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-zinc-500">
                          Specialization
                        </p>
                        <p className="mt-1 font-display text-[1.12rem] font-bold text-white">
                          AI &amp; Machine Learning
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-zinc-500">
                          Email
                        </p>
                        <a
                          href={`mailto:${SITE_CONFIG.contact.email}`}
                          className="mt-1 block truncate font-display text-[1.12rem] font-bold text-white transition-colors hover:text-indigo-300"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                      </div>
                      <div>
                        <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-zinc-500">
                          Collaboration
                        </p>
                        <p className="mt-1 font-display text-[1.12rem] font-bold text-white">
                          Open to Opportunities
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'experience' && (
                  <motion.div
                    key="experience"
                    role="tabpanel"
                    id="about-panel-experience"
                    aria-labelledby="about-tab-experience"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    <div className="flex items-start gap-4 border-b border-white/10 pb-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-indigo-200">
                        <Trophy className="h-4 w-4 text-amber-300" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-sm font-bold text-white">
                            Smart India Hackathon 2025 — Winner
                          </h3>
                          <span className="font-mono text-[0.62rem] text-indigo-300">2025</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          National Level · Hardware Edition Grand Finale (Dec 8–12, 2025).
                          Collaborated across problem framing, prototyping, and pitching.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 border-b border-white/10 pb-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-blue-500/15 text-sky-200">
                        <Award className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-sm font-bold text-white">
                            Smart Horizon 2026 — Grand Finalist
                          </h3>
                          <span className="font-mono text-[0.62rem] text-sky-300">2026</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          48-hour international hackathon at New Horizon College of
                          Engineering, Bengaluru under the Smart City theme.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-indigo-300">
                        <Code2 className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-white">
                          Project Prototypes &amp; Concepts
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          Designed SMARTSERVE (Smart Menu &amp; Ready Alert) and the OCR +
                          TTS Book Reader assistive reading concept.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'education' && (
                  <motion.div
                    key="education"
                    role="tabpanel"
                    id="about-panel-education"
                    aria-labelledby="about-tab-education"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-5"
                  >
                    <div className="flex items-start gap-4 border-b border-white/10 pb-5">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-indigo-200">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-indigo-300">
                          Currently Pursuing · Undergraduate (UG)
                        </p>
                        <h3 className="mt-1 font-display text-base font-bold text-white">
                          Engineering in Artificial Intelligence &amp; Machine Learning
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                          Building strong fundamentals in C, Python, Java, machine learning
                          concepts, assistive AI ideas, and modern frontend development.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/15 text-blue-200">
                        <BadgeCheck className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-white">
                          7 Verified Online Certifications
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          DeepLearning.AI TensorFlow, IBM Data Analyst, Meta HTML &amp; CSS,
                          IIT Bombay Design Thinking, University of Michigan Computational
                          Thinking, Yale Science of Well-Being (Coursera), and LinkedIn
                          Learning PostgreSQL.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'skills' && (
                  <motion.div
                    key="skills"
                    role="tabpanel"
                    id="about-panel-skills"
                    aria-labelledby="about-tab-skills"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    <p className="text-sm leading-relaxed text-zinc-300">
                      Core languages, AI foundations, web craft, and design strengths I
                      apply across projects and hackathons:
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {SKILLS.map((skill) => (
                        <span
                          key={skill.id}
                          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-100 transition-colors hover:border-violet-400/60 hover:bg-violet-500/15"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: skill.accent }}
                          />
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Signature Violet Download My CV Pill Button */}
            <div className="about-body-reveal mt-9 flex flex-wrap items-center gap-5">
              <a
                href={SITE_CONFIG.resume.filePath}
                download={SITE_CONFIG.resume.downloadFilename}
                className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#6d5bff] via-[#7c5cff] to-[#5e72ff] px-8 py-4 text-[0.95rem] font-semibold text-white shadow-[0_10px_34px_rgba(109,91,255,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_42px_rgba(124,92,255,0.62)]"
              >
                <span>Download My CV</span>
                <ArrowDownToLine className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href={SITE_CONFIG.resume.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-indigo-300"
              >
                View PDF →
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — Large Smooth Curved Portrait with Bright Hover Clarity */}
        <div className="relative flex items-center justify-center px-6 pb-16 sm:px-10 lg:col-span-5 lg:py-6 lg:pl-0 lg:pr-6 xl:pr-8">
          <div
            ref={portraitWrapRef}
            className="group relative aspect-[3/4] w-full max-w-[500px] overflow-hidden rounded-[32px] border border-white/12 bg-[#0a0a10] shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition-all duration-500 hover:border-violet-400/55 hover:shadow-[0_24px_80px_rgba(99,102,241,0.28)] lg:h-[min(86vh,760px)] lg:w-full lg:max-w-none lg:aspect-auto"
            style={{ transformStyle: 'preserve-3d', willChange: 'clip-path, transform, opacity' }}
          >
            <img
              ref={portraitImgRef}
              src={SITE_CONFIG.portraits.original}
              alt="Portrait of Rajapriya Shankar"
              className="h-full w-full scale-[1.08] object-cover object-[50%_46%] brightness-[0.88] contrast-[1.02] transition-[filter] duration-500 ease-out group-hover:brightness-[1.12] group-hover:contrast-[1.06] group-hover:saturate-[1.08]"
            />
            {/* Soft dark veil lifts completely on hover so image shines brightly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070c]/50 via-transparent to-[#07070c]/15 transition-opacity duration-500 ease-out group-hover:opacity-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
