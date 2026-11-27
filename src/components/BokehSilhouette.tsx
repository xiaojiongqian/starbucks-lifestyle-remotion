import React from 'react';
import { COLORS } from '../theme';

interface BokehSilhouetteProps {
  x: number;
  y: number;
  size?: number;
  rotationDeg?: number;
  blurPx?: number;
  opacity?: number;
}

/**
 * Blurred out-of-focus foreground botanical/propeller silhouette creating depth parallax.
 */
export const BokehSilhouette: React.FC<BokehSilhouetteProps> = ({
  x,
  y,
  size = 260,
  rotationDeg = 0,
  blurPx = 12,
  opacity = 0.92,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        transform: `translate(-50%, -50%) rotate(${rotationDeg}deg)`,
        filter: `blur(${blurPx}px)`,
        opacity,
        pointerEvents: 'none',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 200 200">
        <g transform="translate(100, 100)" fill={COLORS.bokehDark}>
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <path
              key={angle}
              d="M 0 0 C -14 -26, -16 -68, -2 -94 C 2 -99, 8 -99, 11 -94 C 20 -68, 16 -26, 0 0 Z"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="14" />
        </g>
      </svg>
    </div>
  );
};
