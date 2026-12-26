import React from 'react';

/**
 * Ultra-subtle cinema film-grain overlay and gentle peripheral vignette.
 * Uses a static inline SVG noise texture (zero JS overhead, GPU-friendly).
 */
export const FilmGrain: React.FC = () => {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[85] opacity-[0.036] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[84]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 58%, rgba(2, 2, 5, 0.52) 100%)',
        }}
      />
    </>
  );
};
