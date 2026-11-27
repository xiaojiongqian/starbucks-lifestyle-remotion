import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { CoffeeCup } from '../components/CoffeeCup';
import { SirenEmblem } from '../components/SirenEmblem';
import { COLORS, FONT_SANS, FONT_SERIF } from '../theme';

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > 63) return null;

  // Background Siren Watermark slow rotation
  const watermarkRot = interpolate(frame, [0, 63], [-4, 6]);
  const watermarkScale = interpolate(frame, [0, 20, 63], [0.95, 1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  // Hero CoffeeCup entrance from bottom
  const cupRiseProgress = interpolate(frame, [2, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const cupY = interpolate(cupRiseProgress, [0, 1], [460, 0]);
  const cupScale = interpolate(cupRiseProgress, [0, 1], [0.74, 1]);
  const cupBaseRot = interpolate(cupRiseProgress, [0, 1], [-10, -3.5]);
  const cupFloatY = Math.sin(frame * 0.08) * 3;
  const cupOpacity = interpolate(frame, [1, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Green S-curve ribbon sweep behind cup (f=24..56)
  const ribbonLength = 1050;
  const ribbonProgress = interpolate(frame, [24, 54], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const ribbonDashOffset = ribbonLength * (1 - ribbonProgress);

  // Word-by-word top-right text: "This is how" / "Starbucks"
  const wordsTop = [
    { text: 'This', start: 4 },
    { text: 'is', start: 7 },
    { text: 'how', start: 10 },
  ];
  const starbucksProgress = interpolate(frame, [9, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Bottom-left text: "built a" / "lifestyle"
  const builtProgress = interpolate(frame, [28, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const lifestyleProgress = interpolate(frame, [34, 43], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Out-of-focus foreground corner cups (f=34..63)
  const trCupProgress = interpolate(frame, [34, 63], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const blCupProgress = interpolate(frame, [40, 63], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Subtle exit fade/motion right before f=64 cut
  const sceneOpacity = interpolate(frame, [61, 63], [1, 0.85], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {/* Large centered rotating watermark */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) scale(${watermarkScale})`,
        }}
      >
        <SirenEmblem size={650} watermark rotationDeg={watermarkRot} />
      </div>

      {/* Sweeping green S-curve ribbon behind cup */}
      <svg
        width={720}
        height={1280}
        viewBox="0 0 720 1280"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <path
          d="M -60 415 C 65 565, 220 620, 385 660 C 545 698, 675 775, 780 905"
          fill="none"
          stroke={COLORS.brandGreen}
          strokeWidth={74}
          strokeLinecap="round"
          strokeDasharray={ribbonLength}
          strokeDashoffset={ribbonDashOffset}
        />
      </svg>

      {/* Top-right text: "This is how / Starbucks" */}
      <div
        style={{
          position: 'absolute',
          left: 235,
          top: 325,
          width: 410,
          transform: 'rotate(3.5deg)',
          transformOrigin: 'center center',
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 34,
            color: COLORS.inkSecondary,
            textAlign: 'right',
            paddingRight: 42,
            letterSpacing: '-0.01em',
          }}
        >
          {wordsTop.map((w, idx) => {
            const p = interpolate(frame, [w.start, w.start + 7], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            return (
              <span
                key={idx}
                style={{
                  display: 'inline-block',
                  marginLeft: idx === 0 ? 0 : 9,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 14}px)`,
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: 72,
            lineHeight: 0.98,
            color: COLORS.inkPrimary,
            textAlign: 'right',
            paddingRight: 30,
            marginTop: 2,
            opacity: starbucksProgress,
            transform: `translateY(${(1 - starbucksProgress) * 18}px)`,
            letterSpacing: '-0.02em',
          }}
        >
          Starbucks
        </div>
      </div>

      {/* Hero centered white Starbucks cup */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          opacity: cupOpacity,
          transform: `translate(-50%, -50%) translateY(${
            cupY + cupFloatY
          }px) scale(${cupScale})`,
        }}
      >
        <CoffeeCup height={408} rotationDeg={cupBaseRot} />
      </div>

      {/* Bottom-left text: "built a / lifestyle" */}
      <div
        style={{
          position: 'absolute',
          left: 165,
          top: 830,
          width: 420,
          transform: 'rotate(1.5deg)',
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 34,
            color: COLORS.inkSecondary,
            paddingLeft: 18,
            opacity: builtProgress,
            transform: `translateY(${(1 - builtProgress) * 14}px)`,
          }}
        >
          built a
        </div>
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: 74,
            lineHeight: 0.96,
            color: COLORS.inkPrimary,
            paddingLeft: 74,
            marginTop: 2,
            opacity: lifestyleProgress,
            transform: `translateY(${(1 - lifestyleProgress) * 18}px)`,
            letterSpacing: '-0.02em',
          }}
        >
          lifestyle
        </div>
      </div>

      {/* Out-of-focus foreground corner cups */}
      <div
        style={{
          position: 'absolute',
          left: interpolate(trCupProgress, [0, 1], [810, 680]),
          top: interpolate(trCupProgress, [0, 1], [-110, 18]),
          transform: 'translate(-50%, -50%)',
          opacity: interpolate(trCupProgress, [0, 0.25], [0, 0.95], {
            extrapolateRight: 'clamp',
          }),
          pointerEvents: 'none',
        }}
      >
        <CoffeeCup height={225} rotationDeg={216} blurPx={4.5} shadowStrength="soft" />
      </div>

      <div
        style={{
          position: 'absolute',
          left: interpolate(blCupProgress, [0, 1], [-110, 48]),
          top: interpolate(blCupProgress, [0, 1], [1390, 1235]),
          transform: 'translate(-50%, -50%)',
          opacity: interpolate(blCupProgress, [0, 0.25], [0, 0.95], {
            extrapolateRight: 'clamp',
          }),
          pointerEvents: 'none',
        }}
      >
        <CoffeeCup height={235} rotationDeg={28} blurPx={4.5} shadowStrength="soft" />
      </div>
    </AbsoluteFill>
  );
};
