import React from 'react';
import { SirenEmblem } from './SirenEmblem';

interface CoffeeCupProps {
  height?: number;
  rotationDeg?: number;
  blurPx?: number;
  opacity?: number;
  showMicroPrint?: boolean;
  shadowStrength?: 'normal' | 'strong' | 'soft';
  style?: React.CSSProperties;
}

/**
 * High-detail vector + cylindrical-gradient Starbucks-style white paper cup with sculpted plastic lid.
 * Remains razor-sharp at up to 250% close-up scale in Scene 6.
 */
export const CoffeeCup: React.FC<CoffeeCupProps> = ({
  height = 420,
  rotationDeg = 0,
  blurPx = 0,
  opacity = 1,
  showMicroPrint = false,
  shadowStrength = 'normal',
  style,
}) => {
  const width = (height * 320) / 480;
  const filterShadow =
    shadowStrength === 'strong'
      ? 'drop-shadow(24px 28px 34px rgba(22, 30, 26, 0.34))'
      : shadowStrength === 'soft'
        ? 'drop-shadow(10px 14px 18px rgba(22, 30, 26, 0.22))'
        : 'drop-shadow(16px 22px 26px rgba(24, 32, 28, 0.28))';

  const combinedFilter = blurPx > 0 ? `${filterShadow} blur(${blurPx}px)` : filterShadow;

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        opacity,
        transform: rotationDeg ? `rotate(${rotationDeg}deg)` : undefined,
        filter: combinedFilter,
        transformOrigin: 'center center',
        ...style,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 320 480"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          {/* Cylindrical paper body gradient */}
          <linearGradient id="cup-body-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E1E6E3" />
            <stop offset="12%" stopColor="#F5F8F6" />
            <stop offset="38%" stopColor="#FFFFFF" />
            <stop offset="72%" stopColor="#EFF3F1" />
            <stop offset="92%" stopColor="#D8DFDC" />
            <stop offset="100%" stopColor="#C9D0CD" />
          </linearGradient>

          {/* Lid plastic gradient */}
          <linearGradient id="cup-lid-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E6EAE8" />
            <stop offset="18%" stopColor="#F8FAF9" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="80%" stopColor="#E6ECE9" />
            <stop offset="100%" stopColor="#D3DAD6" />
          </linearGradient>

          {/* Lid top bevel */}
          <linearGradient id="cup-lid-top" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E7ECE9" />
          </linearGradient>

          {/* Under-lid cast shadow on upper cup */}
          <linearGradient id="under-lid-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(30, 38, 34, 0.24)" />
            <stop offset="55%" stopColor="rgba(30, 38, 34, 0.06)" />
            <stop offset="100%" stopColor="rgba(30, 38, 34, 0)" />
          </linearGradient>

          {/* Subtle bottom curvature shadow */}
          <linearGradient id="cup-bottom-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(25, 32, 28, 0)" />
            <stop offset="100%" stopColor="rgba(25, 32, 28, 0.12)" />
          </linearGradient>
        </defs>

        {/* Main tapered paper cup body */}
        <path
          d="M 52 94 L 268 94 L 234 446 C 233 458, 200 466, 160 466 C 120 466, 87 458, 86 446 Z"
          fill="url(#cup-body-grad)"
        />

        {/* Subtle bottom shading */}
        <path
          d="M 83 418 L 237 418 L 234 446 C 233 458, 200 466, 160 466 C 120 466, 87 458, 86 446 Z"
          fill="url(#cup-bottom-grad)"
        />

        {/* Cast shadow under lid rim */}
        <path d="M 52 94 L 268 94 L 265 122 L 55 122 Z" fill="url(#under-lid-shadow)" />

        {/* Lid lower lip */}
        <path
          d="M 38 78 C 38 72, 282 72, 282 78 L 281 90 C 281 97, 230 101, 160 101 C 90 101, 39 97, 39 90 Z"
          fill="url(#cup-lid-grad)"
          stroke="rgba(160, 170, 165, 0.35)"
          strokeWidth="1"
        />

        {/* Lid middle tiered collar */}
        <path
          d="M 45 64 C 45 58, 275 58, 275 64 L 279 78 C 279 84, 228 88, 160 88 C 92 88, 41 84, 41 78 Z"
          fill="url(#cup-lid-grad)"
        />

        {/* Lid upper crown */}
        <path
          d="M 56 44 C 58 37, 262 37, 264 44 L 273 64 C 273 69, 224 73, 160 73 C 96 73, 47 69, 47 64 Z"
          fill="url(#cup-lid-top)"
        />

        {/* Lid top surface ellipse */}
        <ellipse
          cx="160"
          cy="43"
          rx="103"
          ry="11"
          fill="#F5F8F6"
          stroke="rgba(180, 190, 185, 0.45)"
          strokeWidth="1"
        />
        {/* Inner sip ridge */}
        <ellipse
          cx="160"
          cy="43"
          rx="86"
          ry="7.5"
          fill="none"
          stroke="rgba(170, 180, 175, 0.35)"
          strokeWidth="1.2"
        />

        {/* Tiny TM mark beside emblem */}
        <text
          x="220"
          y="302"
          fontSize="7.5"
          fontFamily="sans-serif"
          fontWeight="600"
          fill="#26322B"
        >
          TM
        </text>

        {/* Subtle bottom micro-print visible in Scene 6 close-up */}
        {showMicroPrint && (
          <g fill="#424C47" fontFamily="sans-serif" textAnchor="middle">
            <text x="160" y="394" fontSize="6.8" letterSpacing="0.3">
              Please Recycle. Recyclable.*
            </text>
            <text x="160" y="405" fontSize="6.2" letterSpacing="0.2">
              Warm. Rich. Enjoyable.
            </text>
          </g>
        )}
      </svg>

      {/* Crisp Siren Emblem centered on cup front */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '48.8%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <SirenEmblem size={width * 0.415} />
      </div>
    </div>
  );
};
