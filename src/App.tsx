import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { BackToTop } from './components/BackToTop';
import { BookIntro, type BookIntroMode } from './components/BookIntro';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FilmGrain } from './components/FilmGrain';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { MouseSpotlight } from './components/MouseSpotlight';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgress } from './components/ScrollProgress';
import { SkillsSection } from './components/SkillsSection';
import type { NavSectionId } from './types/portfolio';

const SECTION_IDS: NavSectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'achievements',
  'journey',
  'contact',
];

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  // 'closed' | 'opening' | 'closing' | null (null = inside portfolio website)
  const [bookMode, setBookMode] = useState<BookIntroMode | null>('closed');

  const handleRequestOpen = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setBookMode('opening');
  }, []);

  const handleOpenComplete = useCallback(() => {
    setBookMode(null);
  }, []);

  const handleCloseBook = useCallback(() => {
    setBookMode('closing');
  }, []);

  const handleCloseComplete = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setBookMode('closed');
  }, []);

  const handleSkip = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setBookMode(null);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-32% 0px -52% 0px',
          threshold: 0.05,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const insidePortfolio = bookMode === null;

  const worldStyle: React.CSSProperties =
    bookMode === null
      ? {}
      : bookMode === 'opening'
        ? {
            transform: 'perspective(1600px) scale(1) rotateY(0deg) rotateX(0deg)',
            opacity: 1,
            borderRadius: '0px',
            transition:
              'transform 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.9s, opacity 0.85s ease-out 0.9s, border-radius 0.9s ease 1s',
            transformOrigin: '50% 48%',
          }
        : bookMode === 'closing'
          ? {
              transform: 'perspective(1600px) scale(0.24) rotateY(-10deg) rotateX(5deg)',
              opacity: 0,
              borderRadius: '28px',
              transition:
                'transform 0.85s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.65s ease-in',
              transformOrigin: '50% 48%',
            }
          : {
              transform: 'perspective(1600px) scale(0.24) rotateY(-10deg) rotateX(5deg)',
              opacity: 0,
              borderRadius: '28px',
              transformOrigin: '50% 48%',
            };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050508] text-[#f4f4f6]">
        {/* Interactive 360° Realistic 3D Book (Open & Close Anytime!) */}
        {bookMode !== null && (
          <BookIntro
            mode={bookMode}
            onRequestOpen={handleRequestOpen}
            onOpenComplete={handleOpenComplete}
            onCloseComplete={handleCloseComplete}
            onSkip={handleSkip}
          />
        )}

        {/* Accessible Skip-to-Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Global chrome & fixed navigation stay outside transformed wrapper */}
        {insidePortfolio && (
          <>
            <FilmGrain />
            <ScrollProgress />
            <CustomCursor />
            <MouseSpotlight />
            <Navbar activeSection={activeSection} />
            <BackToTop />
          </>
        )}

        {/* Real portfolio emerges from & folds back into the 3D book */}
        <div
          style={worldStyle}
          className={!insidePortfolio ? 'pointer-events-none overflow-hidden' : undefined}
        >
          <main id="main-content">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <AchievementsSection />
            <JourneySection />
            <ContactSection onCloseBook={handleCloseBook} />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
};

export default App;
