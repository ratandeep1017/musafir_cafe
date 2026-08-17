import React from 'react';

export default function GrainOverlay() {
  return (
    <>
      {/* SVG Paper Noise Filter */}
      <svg className="sr-only" aria-hidden="true">
        <filter id="paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.3   0 0 0 0 0.2   0 0 0 0 0.1   0 0 0 0.07 0"
          />
        </filter>
      </svg>

      {/* Textured Vignette Layer */}
      <div
        className="paper-grain-overlay"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 998,
          opacity: 0.85,
          background: `
            radial-gradient(ellipse at 50% 30%, transparent 40%, rgba(107, 64, 45, 0.08) 85%, rgba(76, 48, 37, 0.15) 100%),
            linear-gradient(180deg, rgba(243, 230, 196, 0.04) 0%, rgba(215, 189, 131, 0.06) 100%)
          `,
          filter: 'url(#paper-grain)'
        }}
        aria-hidden="true"
      />
    </>
  );
}
