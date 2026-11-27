import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { BokehSilhouette } from '../components/BokehSilhouette';
import { CoffeeCup } from '../components/CoffeeCup';
import { SirenEmblem } from '../components/SirenEmblem';
import { COLORS, FONT_SANS, FONT_SERIF } from '../theme';

export const Scene6Feeling: React.FC = () => {
  const globalFrame = useCurrentFrame();
  if (globalFrame < 300) return null;

  const f = globalFrame - 300; // 0..60

  // Subtle hero cup breath/drift
  const cupScale = interpolate(f, [0, 60], [1.0, 1.028], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const cupShiftX = interpolate(f, [0, 60], [-14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Massive watermark rotation
  const watermarkRot = interpolate(f, [0, 60], [-3, 4]);

  // Staggered editorial typography reveals on the right side
  const itP = interpolate(f, [2, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const wasP = interpolate(f, [5, 11], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const aboutP = interpolate(f, [9, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const theP = interpolate(f, [14, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const feelingP = interpolate(f, [18, 27], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      {/* Massive background watermark behind right side */}
      <div
        style={{
          position: 'absolute',
          left: 255,
          top: 660,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <SirenEmblem size={1080} watermark rotationDeg={watermarkRot} />
      </div>

      {/* Hero close-up cup cropped on the left edge */}
      <div
        style={{
          position: 'absolute',
          left: -455 + cupShiftX,
          top: 118,
          transform: `scale(${cupScale}) rotate(-1.2deg)`,
          transformOrigin: 'left center',
        }}
      >
        <CoffeeCup height={1090} showMicroPrint shadowStrength="strong" />
      </div>

      {/* Top-right foreground bokeh */}
      <BokehSilhouette
        x={688}
        y={16}
        size={470}
        rotationDeg={interpolate(f, [0, 60], [22, 32])}
        blurPx={11}
      />

      {/* Right-side editorial typography: "It was / about / the / feeling" */}
      <div
        style={{
          position: 'absolute',
          left: 325,
          top: 400,
          fontFamily: FONT_SANS,
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 66,
          lineHeight: 1.0,
          color: COLORS.inkSecondary,
          letterSpacing: '-0.02em',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            opacity: itP,
            transform: `translateY(${(1 - itP) * 16}px)`,
          }}
        >
          It
        </span>{' '}
        <span
          style={{
            display: 'inline-block',
            marginLeft: 4,
            opacity: wasP,
            transform: `translateY(${(1 - wasP) * 16}px)`,
          }}
        >
          was
        </span>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 382,
          top: 468,
          fontFamily: FONT_SANS,
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: 78,
          lineHeight: 1.0,
          color: COLORS.inkPrimary,
          opacity: aboutP,
          transform: `translateY(${(1 - aboutP) * 18}px)`,
          letterSpacing: '-0.025em',
        }}
      >
        about
      </div>

      <div
        style={{
          position: 'absolute',
          left: 344,
          top: 560,
          fontFamily: FONT_SANS,
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 38,
          lineHeight: 1.0,
          color: COLORS.inkSecondary,
          opacity: theP,
          transform: `translateY(${(1 - theP) * 14}px)`,
        }}
      >
        the
      </div>

      <div
        style={{
          position: 'absolute',
          left: 266,
          top: 576,
          fontFamily: FONT_SERIF,
          fontStyle: 'italic',
          fontWeight: 600,
          fontSize: 116,
          lineHeight: 1.02,
          color: COLORS.inkPrimary,
          opacity: feelingP,
          transform: `translateY(${(1 - feelingP) * 24}px)`,
          letterSpacing: '-0.025em',
        }}
      >
        feeling
      </div>
    </AbsoluteFill>
  );
};
