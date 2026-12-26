import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  SITE_CONFIG,
  getConfiguredUrl,
  isConfiguredEmail,
} from '../config/siteConfig';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const copyGroupRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Restrained desktop mouse spotlight drift
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!canHover.matches) return;

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x, y });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Carefully timed GSAP opening curtain choreography + scroll-out depth
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.from('.hero-meta', {
          opacity: 0,
          y: 12,
          duration: 0.7,
          stagger: 0.08,
        })
          .from(
            '.hero-line-inner',
            {
              yPercent: 112,
              opacity: 0,
              duration: 1.05,
              stagger: 0.1,
            },
            '-=0.45'
          )
          .from(
            '.hero-portrait-frame',
            {
              opacity: 0,
              y: 34,
              scale: 0.96,
              duration: 1.15,
              ease: 'power3.out',
            },
            '-=0.95'
          )
          .from(
            '.hero-cta-reveal',
            {
              opacity: 0,
              y: 16,
              duration: 0.7,
              stagger: 0.08,
            },
            '-=0.65'
          );

        // Controlled scroll-out parallax for film-like transition to Scene 02
        if (portraitWrapRef.current && copyGroupRef.current) {
          gsap.to(portraitWrapRef.current, {
            yPercent: -10,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          });

          gsap.to(copyGroupRef.current, {
            yPercent: 12,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom 25%',
              scrub: 0.8,
            },
          });
        }
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const linkedinHref = getConfiguredUrl(SITE_CONFIG.contact.linkedinUrl);
  const githubHref = getConfiguredUrl(SITE_CONFIG.contact.githubUrl);
  const instagramHref = getConfiguredUrl(SITE_CONFIG.contact.instagramUrl);
  const emailHref = isConfiguredEmail(SITE_CONFIG.contact.email)
    ? `mailto:${SITE_CONFIG.contact.email}`
    : undefined;

  const socialItems = [
    { label: 'LinkedIn', href: linkedinHref, icon: Linkedin },
    { label: 'GitHub', href: githubHref, icon: Github },
    { label: 'Email', href: emailHref, icon: Mail },
    { label: 'Instagram', href: instagramHref, icon: Instagram },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050508] pt-20"
    >
      {/* Dramatic restrained studio rim light behind portrait (no noisy particles) */}
      <div
        aria-hidden="true"
        className="hero-aura-drift pointer-events-none absolute -inset-12"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 50% 48%, rgba(99, 102, 241, 0.24) 0%, rgba(139, 92, 246, 0.1) 34%, rgba(5, 5, 8, 1) 74%)',
        }}
      />

      {/* Top architectural editorial hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 right-6 top-24 z-20 hidden items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.26em] text-zinc-500 sm:left-10 sm:right-10 md:flex lg:left-14 lg:right-14"
      >
        <span className="hero-meta">Scene 01 / 08 — Opening</span>
        <span className="hero-meta h-px flex-1 mx-6 bg-white/10" />
        <span className="hero-meta text-zinc-400">AI &amp; ML Engineering · Portfolio</span>
      </div>

      {/* Center Stage: Editorial Typography + Real Portrait Cutout */}
      <div
        ref={copyGroupRef}
        className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-6 sm:px-10 lg:px-16"
      >
        <div className="relative grid w-full grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-4 lg:gap-0">
          {/* LEFT EDITORIAL — Oversized Name Reveal */}
          <div className="order-2 flex flex-col items-center text-center md:order-1 md:col-span-4 md:items-start md:text-left lg:pl-10 xl:pl-12">
            <span className="hero-meta mb-3 font-serif text-xl italic tracking-wide text-indigo-300/90 sm:text-2xl lg:text-[1.7rem]">
              {SITE_CONFIG.identity.greeting}
            </span>

            <h1 className="font-display text-[2.85rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-[#f4f4f6] sm:text-6xl md:text-[2.65rem] lg:text-[3.7rem] xl:text-[4.3rem]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">
                  {SITE_CONFIG.identity.firstName}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block text-zinc-200/95">
                  {SITE_CONFIG.identity.lastName}
                </span>
              </span>
            </h1>

            <p className="hero-cta-reveal mt-5 max-w-xs font-mono text-[0.65rem] uppercase tracking-[0.2em] text-zinc-400">
              AI &amp; ML Student · Aspiring AI Engineer
            </p>
          </div>

          {/* CENTER — Real Portrait Cutout with Dramatic Studio Backlight */}
          <div
            ref={portraitWrapRef}
            className="relative order-1 flex items-end justify-center md:order-2 md:col-span-4"
          >
            {/* Focused studio key backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[14%] h-[290px] w-[290px] rounded-full blur-[90px] sm:h-[370px] sm:w-[370px] lg:h-[410px] lg:w-[410px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(99, 102, 241, 0.56) 0%, rgba(139, 92, 246, 0.28) 44%, transparent 74%)',
                transform: `translate3d(${parallax.x * -10}px, ${parallax.y * -6}px, 0)`,
                transition: 'transform 0.4s ease-out',
              }}
            />

            {/* Single refined architectural halo ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[18%] h-[260px] w-[260px] rounded-full border border-white/[0.08] sm:h-[320px] sm:w-[320px] lg:h-[355px] lg:w-[355px]"
              style={{
                transform: `translate3d(${parallax.x * -5}px, ${parallax.y * -4}px, 0)`,
                transition: 'transform 0.45s ease-out',
              }}
            />

            <div
              style={{
                transform: `translate3d(${parallax.x * 8}px, ${parallax.y * 5}px, 0)`,
                transition: 'transform 0.3s ease-out',
              }}
              className="hero-portrait-frame relative z-10 flex w-full max-w-[320px] justify-center sm:max-w-[380px] md:max-w-[330px] lg:max-w-[430px] xl:max-w-[465px]"
            >
              <img
                src={SITE_CONFIG.portraits.cutout}
                alt="Portrait of Rajapriya Shankar"
                className="portrait-fade-mask h-[360px] w-auto select-none object-contain object-bottom sm:h-[440px] md:h-[430px] lg:h-[min(64vh,555px)] xl:h-[min(66vh,600px)]"
                style={{
                  filter: 'contrast(1.06) brightness(0.95) saturate(0.96)',
                }}
              />
            </div>
          </div>

          {/* RIGHT EDITORIAL — Title & Distinction */}
          <div className="order-3 flex flex-col items-center text-center md:col-span-4 md:items-start md:text-left lg:pl-10 xl:pl-14">
            <span className="hero-meta mb-3 font-serif text-xl italic tracking-wide text-indigo-300/90 sm:text-2xl lg:text-[1.7rem]">
              {SITE_CONFIG.identity.roleTop}
            </span>

            <h2 className="font-display text-[2.45rem] font-extrabold leading-[0.98] tracking-[-0.025em] sm:text-5xl md:text-[2.3rem] lg:text-[3.3rem] xl:text-[3.7rem]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block bg-gradient-to-b from-indigo-200 via-indigo-400 to-violet-700 bg-clip-text text-transparent">
                  {SITE_CONFIG.identity.roleMain}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block text-[#f4f4f6]">
                  {SITE_CONFIG.identity.roleAccent}
                </span>
              </span>
            </h2>

            <button
              type="button"
              onClick={() => scrollToSection('achievements')}
              className="hero-cta-reveal mt-5 inline-flex items-center gap-2 border-b border-indigo-400/40 pb-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-zinc-300 transition-colors hover:border-indigo-300 hover:text-white"
            >
              SIH 2025 Winner · Smart Horizon &apos;26 Finalist
            </button>
          </div>
        </div>

        {/* Lower Editorial Tagline + Magnetic CTAs */}
        <div className="relative z-30 -mt-2 flex flex-col items-center gap-5 pb-16 pt-3 text-center lg:-mt-8 lg:pb-12">
          <p className="hero-cta-reveal max-w-2xl text-sm font-light tracking-wide text-zinc-300 sm:text-[0.95rem]">
            Engineering <em className="font-serif text-lg italic text-indigo-200">Intelligence.</em>{' '}
            Designing <em className="font-serif text-lg italic text-indigo-200">Experiences.</em>{' '}
            Building the Future.
          </p>

          <div className="hero-cta-reveal flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f6] px-7 py-3 text-sm font-semibold text-[#050508] transition-all duration-300 hover:bg-indigo-200 hover:shadow-[0_0_28px_rgba(165,180,252,0.35)]"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-7 py-3 text-sm font-medium text-[#f4f4f6] backdrop-blur-md transition-all duration-300 hover:border-indigo-400/60 hover:bg-white/[0.07]"
              >
                Let&apos;s Connect
              </button>
            </MagneticButton>
          </div>

          {/* Mobile social icons row */}
          <div className="hero-cta-reveal mt-1 flex items-center justify-center gap-3 md:hidden">
            {socialItems.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href ?? '#contact'}
                target={href && href.startsWith('http') ? '_blank' : undefined}
                rel={href && href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-zinc-300 transition-colors hover:border-indigo-400/60 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Left Vertical Social Rail (desktop & tablet) */}
      <div className="hero-cta-reveal absolute bottom-8 left-6 z-30 hidden flex-col items-center gap-3.5 md:flex lg:left-14">
        {socialItems.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href ?? '#contact'}
            target={href && href.startsWith('http') ? '_blank' : undefined}
            rel={href && href.startsWith('http') ? 'noopener noreferrer' : undefined}
            aria-label={label}
            title={label}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-all duration-200 hover:border-indigo-400/60 hover:text-white"
          >
            <Icon className="h-3.5 w-3.5" />
          </a>
        ))}
        <span className="mt-1 h-12 w-px bg-gradient-to-b from-white/25 to-transparent" />
      </div>

      {/* Center Scroll Cue */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        className="hero-cta-reveal absolute bottom-7 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.26em] text-zinc-500 transition-colors hover:text-indigo-300 md:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </button>

      {/* Seamless film fade into Scene 02 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-32 bg-gradient-to-t from-[#050508] via-[#050508]/75 to-transparent"
      />
    </section>
  );
};
