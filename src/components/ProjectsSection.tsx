import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ExternalLink, Github, Images, Sparkles } from 'lucide-react';
import { SITE_CONFIG, getConfiguredUrl } from '../config/siteConfig';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './SectionHeading';
import { SplitCubeImage } from './SplitCubeImage';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [showMore, setShowMore] = useState(false);
  const [cardSlideTick, setCardSlideTick] = useState(0);
  const [isCardHovered, setIsCardHovered] = useState(false);

  // Auto-cycle both projects' showcase images every 3 seconds (pauses on hover or open modal)
  useEffect(() => {
    if (isCardHovered || activeProject) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setCardSlideTick((prev) => prev + 1);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isCardHovered, activeProject]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const activeTls = new Map<HTMLElement, gsap.core.Timeline>();

      // Desktop & Tablet: synchronized 3D cube-depth flip/pop transition for project text content
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.project-detail-3d').forEach((panel) => {
          const isReverse = panel.dataset.reverse === 'true';
          const items = gsap.utils.toArray<HTMLElement>('.project-detail-item', panel);

          const playContent3D = (direction: 'forward' | 'backward') => {
            const prev = activeTls.get(panel);
            if (prev) prev.kill();

            const isForward = direction === 'forward';
            // Swing inward from opposite 3D side toward the assembling cube image
            const startRotateY = isReverse ? -28 : 28;
            const startRotateX = isForward ? 20 : -20;

            const tl = gsap.timeline({
              onComplete: () => {
                gsap.set(panel, { clearProps: 'transform,transformOrigin,opacity' });
                gsap.set(items, { clearProps: 'transform,filter' });
                activeTls.delete(panel);
              },
            });
            activeTls.set(panel, tl);

            gsap.set(panel, {
              transformOrigin: isReverse ? 'right center -120px' : 'left center -120px',
              rotateY: startRotateY,
              rotateX: startRotateX,
              z: -160,
              x: isReverse ? -32 : 32,
              opacity: 0.15,
            });

            gsap.set(items, {
              opacity: 0,
              y: isForward ? 20 : -20,
              z: -48,
              rotateX: isForward ? 18 : -18,
              filter: 'blur(6px)',
            });

            tl.to(panel, {
              rotateY: 0,
              rotateX: 0,
              z: 0,
              x: 0,
              opacity: 1,
              duration: 0.92,
              ease: 'power3.out',
            }).to(
              items,
              {
                opacity: 1,
                y: 0,
                z: 0,
                rotateX: 0,
                filter: 'blur(0px)',
                duration: 0.68,
                stagger: 0.07,
                ease: 'power3.out',
              },
              0.16
            );
          };

          ScrollTrigger.create({
            trigger: panel,
            start: 'top 82%',
            end: 'bottom 18%',
            onEnter: () => playContent3D('forward'),
            onEnterBack: () => playContent3D('backward'),
          });
        });
      });

      // Mobile (< 768px): silky lightweight 2D reveal
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.project-detail-3d').forEach((panel) => {
          const items = gsap.utils.toArray<HTMLElement>('.project-detail-item', panel);
          gsap.from(items, {
            opacity: 0,
            y: 18,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          });
        });
      });

      return () => {
        activeTls.forEach((tl) => tl.kill());
        activeTls.clear();
        mm.revert();
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#050508] py-28 sm:py-36"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <SectionHeading
          chapter="Scene 04"
          eyebrow="Selected Works"
          title="Projects Showcase"
          accentWord="Showcase"
          subtitle="Each project presented as its own chapter — open any showcase to browse the full gallery and concept details."
        />

        <div className="space-y-24 sm:space-y-32">
          {PROJECTS.map((project, index) => {
            const githubHref = getConfiguredUrl(project.githubUrl);
            const demoHref = getConfiguredUrl(project.liveDemoUrl);
            const reverse = index % 2 === 1;
            const num = String(index + 1).padStart(2, '0');
            const frameIndex =
              project.gallery.length > 0 ? cardSlideTick % project.gallery.length : 0;
            const currentFrame = project.gallery[frameIndex];
            const displaySrc = currentFrame ? currentFrame.src : project.image;
            const displayAlt = currentFrame
              ? currentFrame.alt
              : `${project.title} — ${project.subtitle}`;

            return (
              <article
                key={project.id}
                style={{ perspective: '1400px' }}
                className="grid grid-cols-1 items-center gap-10 border-t border-white/10 pt-12 lg:grid-cols-12 lg:gap-12"
              >
                {/* Split-Cube Assembling Widescreen Visual */}
                <div
                  data-cursor="card"
                  onMouseEnter={() => setIsCardHovered(true)}
                  onMouseLeave={() => setIsCardHovered(false)}
                  className={`lg:col-span-7 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <SplitCubeImage
                    src={displaySrc}
                    alt={displayAlt}
                    ariaLabel={`Open gallery for ${project.title}`}
                    onClick={() => setActiveProject(project)}
                    reverse={reverse}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508]/65 via-transparent to-black/15 opacity-80 transition-opacity duration-500 group-hover:opacity-45"
                    />
                    <span className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#050508]/80 px-3 py-1 font-mono text-[0.65rem] text-zinc-200 backdrop-blur-md">
                      <Images className="h-3 w-3 text-indigo-300" />
                      {frameIndex + 1} / {project.gallery.length}
                    </span>
                  </SplitCubeImage>
                </div>

                {/* Synchronized 3D Depth Editorial Details Column */}
                <div
                  data-reverse={reverse ? 'true' : 'false'}
                  style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
                  className={`project-detail-3d flex flex-col gap-5 lg:col-span-5 ${
                    reverse ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="project-detail-item flex items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.22em] text-zinc-500">
                    <span className="text-indigo-300">Feature {num}</span>
                    <span>{project.status}</span>
                  </div>

                  <div className="project-detail-item">
                    <h3 className="font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-[#f4f4f6] sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-serif text-xl italic text-indigo-200/90">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="project-detail-item text-sm font-light leading-relaxed text-zinc-300 sm:text-[0.96rem]">
                    {project.shortDescription}
                  </p>

                  <div className="project-detail-item flex flex-wrap gap-2 pt-1">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 px-3 py-1 font-mono text-[0.65rem] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-detail-item mt-3 flex flex-wrap items-center gap-3 pt-2">
                    <MagneticButton>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f6] px-6 py-2.5 text-xs font-semibold text-[#050508] transition-colors hover:bg-indigo-200"
                      >
                        View Case &amp; Gallery
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </MagneticButton>

                    {githubHref ? (
                      <a
                        href={githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-indigo-400/60 hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        title="Add GitHub URL in src/config/siteConfig.ts"
                        aria-label={`${project.title} GitHub link (editable in config)`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-zinc-500 transition-colors hover:border-white/30 hover:text-zinc-200"
                      >
                        <Github className="h-4 w-4" />
                      </button>
                    )}

                    {demoHref ? (
                      <a
                        href={demoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-blue-400/60 hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        title="Add Live Demo URL in src/config/siteConfig.ts"
                        aria-label={`${project.title} live demo link (editable in config)`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-zinc-500 transition-colors hover:border-white/30 hover:text-zinc-200"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Show More Projects Button & Expandable Honest Coming-Soon Panel */}
        <div className="mt-20 flex flex-col items-center border-t border-white/10 pt-12">
          <MagneticButton>
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              aria-expanded={showMore}
              aria-controls="more-projects-panel"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3 text-sm font-medium text-[#f4f4f6] backdrop-blur-md transition-all duration-300 hover:border-indigo-400/70 hover:bg-indigo-500/15 hover:shadow-[0_0_28px_rgba(99,102,241,0.28)]"
            >
              <span>{showMore ? 'Show Less' : 'Show More Projects'}</span>
              <ChevronDown
                className={`h-4 w-4 text-indigo-300 transition-transform duration-300 ${
                  showMore ? 'rotate-180' : ''
                }`}
              />
            </button>
          </MagneticButton>

          <AnimatePresence initial={false}>
            {showMore && (
              <motion.div
                id="more-projects-panel"
                initial={{ opacity: 0, height: 0, y: 12 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: 8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-2xl overflow-hidden"
              >
                <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-indigo-400/35 bg-[#0a0a14]/80 px-6 py-10 text-center backdrop-blur-md sm:px-10">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-300 shadow-[0_0_24px_rgba(99,102,241,0.25)]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#f4f4f6]">
                    More Projects{' '}
                    <em className="font-serif text-[1.15em] font-normal italic text-indigo-300">
                      Coming Soon
                    </em>
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm font-light leading-relaxed text-zinc-400">
                    I&apos;m currently building new AI, Machine Learning, and creative
                    web projects. As soon as each build is ready to showcase, it will
                    appear right here.
                  </p>
                  <a
                    href={SITE_CONFIG.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-medium text-zinc-200 transition-all hover:border-indigo-400/60 hover:bg-indigo-500/15 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Follow Updates on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
