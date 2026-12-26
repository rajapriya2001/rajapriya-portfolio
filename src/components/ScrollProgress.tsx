import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin neon violet-to-blue reading progress hairline anchored at the top edge.
 */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-violet-400 to-sky-400 shadow-[0_0_12px_rgba(139,92,246,0.75)]"
    />
  );
};
