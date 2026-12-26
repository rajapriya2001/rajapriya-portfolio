import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { NavSectionId } from '../types/portfolio';

interface NavbarProps {
  activeSection: NavSectionId;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Accessible Escape key dismissal for mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: NavSectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-violet-500/15 bg-[#03030d]/82 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_#a78bfa] transition-transform duration-300 group-hover:scale-125" />
          <span>{SITE_CONFIG.identity.brandLabel}</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'achievements' && activeSection === 'journey');

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-slate-300/80 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-violet-500/35 bg-violet-500/15 shadow-[0_0_18px_rgba(139,92,246,0.22)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}

          <a
            href={SITE_CONFIG.resume.filePath}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open and download Rajapriya Shankar resume PDF"
            className="ml-3 inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-200 transition-all duration-300 hover:border-violet-400/80 hover:bg-violet-500/20 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.35)]"
          >
            <Download className="h-3.5 w-3.5" />
            {SITE_CONFIG.resume.label}
          </a>
        </nav>

        {/* Mobile / Tablet menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-obsidian-850/70 text-slate-200 backdrop-blur-md transition-colors hover:border-violet-400/60 hover:text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-b border-violet-500/20 bg-[#040412]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5 sm:px-10">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activeSection === item.id ||
                  (item.id === 'achievements' && activeSection === 'journey');
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                      isActive
                        ? 'border border-violet-500/35 bg-violet-500/15 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
                    )}
                  </a>
                );
              })}

              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={SITE_CONFIG.resume.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-3 py-3 text-sm font-semibold text-indigo-100"
                >
                  View Resume
                </a>
                <a
                  href={SITE_CONFIG.resume.filePath}
                  download={SITE_CONFIG.resume.downloadFilename}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl btn-primary-glow px-3 py-3 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
