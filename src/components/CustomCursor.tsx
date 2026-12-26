import React, { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

/**
 * Desktop-only blinking star custom cursor:
 * - Zero React re-renders per mouse move (uses Framer Motion MotionValues).
 * - Automatically disabled on touch devices and prefers-reduced-motion.
 * - Never blocks clicking or scrolling (pointer-events-none).
 * - Native cursor stays available as fallback.
 */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<'default' | 'interactive' | 'card'>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(canHover.matches && !reduced.matches);
    };

    evaluate();
    canHover.addEventListener('change', evaluate);
    reduced.addEventListener('change', evaluate);
    return () => {
      canHover.removeEventListener('change', evaluate);
      reduced.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant('default');
        return;
      }

      if (target.closest('[data-cursor="card"]')) {
        setVariant('card');
      } else if (
        target.closest('a, button, [role="button"], input, textarea, select')
      ) {
        setVariant('interactive');
      } else {
        setVariant('default');
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Anchor at exact (clientX, clientY) with zero transform conflict */}
      <motion.div
        className="fixed left-0 top-0 h-0 w-0"
        style={{ x: rawX, y: rawY }}
      >
        {/* Exact half-size negative margin centers the 24x24 star dead-on the cursor tip */}
        <div
          className="relative flex h-6 w-6 items-center justify-center"
          style={{ marginLeft: -12, marginTop: -12 }}
        >
          <motion.div
            animate={{
              scale:
                variant === 'card'
                  ? [1.1, 1.38, 1.1]
                  : variant === 'interactive'
                    ? [0.95, 1.32, 0.95]
                    : [0.82, 1.18, 0.82],
              opacity: [0.5, 1, 0.5],
              rotate: variant === 'interactive' ? [0, 45, 90] : [0, 12, 0],
              filter: [
                'drop-shadow(0 0 5px rgba(196, 181, 253, 0.65))',
                'drop-shadow(0 0 12px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 20px rgba(139, 92, 246, 0.85))',
                'drop-shadow(0 0 5px rgba(196, 181, 253, 0.65))',
              ],
            }}
            transition={{
              duration: variant === 'interactive' ? 1.05 : 1.45,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="flex h-6 w-6 items-center justify-center"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="block"
            >
              <defs>
                <radialGradient id="blinkStarCore" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="55%" stopColor="#ede9fe" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </radialGradient>
              </defs>
              {/* 4-point blinking sparkle star */}
              <path
                d="M12 1.5 C12.7 7.6 16.4 11.3 22.5 12 C16.4 12.7 12.7 16.4 12 22.5 C11.3 16.4 7.6 12.7 1.5 12 C7.6 11.3 11.3 7.6 12 1.5 Z"
                fill="url(#blinkStarCore)"
              />
              {/* Bright crisp center glint */}
              <circle cx="12" cy="12" r="2.2" fill="#ffffff" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
