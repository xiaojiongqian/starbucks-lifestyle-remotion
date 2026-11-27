import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS } from '../theme';

export const StudioBackground: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 76% 60% at 50% 49%, ${COLORS.bgCenter} 0%, ${COLORS.bgMid} 52%, #AEB4B1 82%, ${COLORS.bgEdge} 100%)`,
      }}
    >
      {/* Subtle film grain overlay to prevent radial gradient banding */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.032,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
        }}
      >
        <filter id="studio-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={3}
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#studio-noise)" />
      </svg>
    </AbsoluteFill>
  );
};
