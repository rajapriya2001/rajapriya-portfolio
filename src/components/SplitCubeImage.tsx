import React, { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitCubeImageProps {
  src: string;
  alt: string;
  badgeText?: string;
  onClick?: () => void;
  ariaLabel?: string;
  reverse?: boolean;
  children?: React.ReactNode;
}

const COLS = 4;
const ROWS = 3;

/**
 * Renders a project showcase visual that assembles from 12 scattered 3D split
 * cube tiles on scroll (both forward & reverse), then seamlessly reveals the
 * native crisp <img> once arranged so there are zero tile seams at rest.
 */
export const SplitCubeImage: React.FC<SplitCubeImageProps> = ({
  src,
  alt,
  onClick,
  ariaLabel,
  reverse = false,
  children,
}) => {
  const containerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const realImgRef = useRef<HTMLDivElement>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);

  // Precompute deterministic 3D scatter offsets for each tile
  const tiles = useMemo(() => {
    const list: {
      id: number;
      row: number;
      col: number;
      bgPosX: string;
      bgPosY: string;
      scatterX: number;
      scatterY: number;
      scatterZ: number;
      rotX: number;
      rotY: number;
      dist: number;
    }[] = [];

    const centerX = (COLS - 1) / 2;
    const centerY = (ROWS - 1) / 2;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const dx = c - centerX;
        const dy = r - centerY;
        const dist = Math.hypot(dx, dy);
        const sign = (r + c) % 2 === 0 ? 1 : -1;

        list.push({
          id: r * COLS + c,
          row: r,
          col: c,
          bgPosX: `${(c / (COLS - 1)) * 100}%`,
          bgPosY: `${(r / (ROWS - 1)) * 100}%`,
          scatterX: dx * 72 + sign * 18,
          scatterY: dy * 64 - sign * 14,
          scatterZ: 120 + (r * 35 + c * 28) * 0.6,
          rotX: dy * 28 * sign,
          rotY: (reverse ? -1 : 1) * (dx * 32 + sign * 24),
          dist,
        });
      }
    }
    return list;
  }, [reverse]);

  useEffect(() => {
    const container = containerRef.current;
    const grid = gridRef.current;
    const realImg = realImgRef.current;
    if (!container || !grid || !realImg) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop & Tablet: full 3D split-cube assembling transition
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const tileEls = gsap.utils.toArray<HTMLElement>('.split-cube-tile', grid);

        const playAssemble = (direction: 'forward' | 'backward') => {
          if (activeTlRef.current) {
            activeTlRef.current.kill();
            activeTlRef.current = null;
          }

          const dirMul = direction === 'forward' ? 1 : -1;

          // Show tile grid & hide crisp resting img while assembling
          gsap.set(grid, { opacity: 1, visibility: 'visible' });
          gsap.set(realImg, { opacity: 0, scale: 1.03 });

          tileEls.forEach((el, i) => {
            const t = tiles[i];
            gsap.set(el, {
              x: t.scatterX * (reverse ? -1 : 1),
              y: t.scatterY * dirMul,
              z: t.scatterZ,
              rotateX: t.rotX * dirMul,
              rotateY: t.rotY,
              scale: 0.76,
              opacity: 0,
            });
          });

          const tl = gsap.timeline({
            onComplete: () => {
              activeTlRef.current = null;
            },
          });
          activeTlRef.current = tl;

          // Arrange all 12 cube tiles smoothly into a locked seamless image
          tl.to(tileEls, {
            x: 0,
            y: 0,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            opacity: 1,
            duration: 0.88,
            ease: 'power3.out',
            stagger: {
              amount: 0.36,
              from: reverse ? 'end' : 'center',
              grid: [ROWS, COLS],
            },
          })
            // Seamlessly hand off to the crisp native <img> (zero seams!)
            .to(
              realImg,
              {
                opacity: 1,
                scale: 1,
                duration: 0.32,
                ease: 'power2.out',
              },
              '-=0.14'
            )
            .to(
              grid,
              {
                opacity: 0,
                duration: 0.25,
                ease: 'power1.out',
                onComplete: () => {
                  gsap.set(grid, { visibility: 'hidden' });
                },
              },
              '<'
            );
        };

        ScrollTrigger.create({
          trigger: container,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => playAssemble('forward'),
          onEnterBack: () => playAssemble('backward'),
        });
      });

      // Mobile (< 768px): silky lightweight 2D reveal
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set(grid, { visibility: 'hidden', opacity: 0 });
        gsap.fromTo(
          realImg,
          { opacity: 0.2, scale: 1.06 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      return () => {
        if (activeTlRef.current) {
          activeTlRef.current.kill();
          activeTlRef.current = null;
        }
        mm.revert();
      };
    }, container);

    return () => ctx.revert();
  }, [tiles, reverse]);

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      style={{ perspective: '1200px' }}
      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/12 bg-[#07070e] text-left shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition-all duration-500 hover:border-violet-400/50 hover:shadow-[0_24px_80px_rgba(99,102,241,0.22)]"
    >
      {/* Crisp resting native image (smooth crossfade when cycling slides) */}
      <div
        ref={realImgRef}
        className="relative h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={src}
            src={src}
            alt={alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* Transient 4x3 = 12-tile 3D Split Cube Grid */}
      <div
        ref={gridRef}
        aria-hidden="true"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          transformStyle: 'preserve-3d',
          visibility: 'hidden',
          opacity: 0,
        }}
        className="pointer-events-none absolute inset-0 grid"
      >
        {tiles.map((tile) => (
          <div
            key={tile.id}
            className="split-cube-tile relative h-full w-full border border-indigo-400/15 bg-no-repeat shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
            style={{
              backgroundImage: `url("${src}")`,
              backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
              backgroundPosition: `${tile.bgPosX} ${tile.bgPosY}`,
              willChange: 'transform, opacity',
              backfaceVisibility: 'hidden',
            }}
          />
        ))}
      </div>

      {children}
    </button>
  );
};
