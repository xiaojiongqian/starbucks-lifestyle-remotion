import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { BokehSilhouette } from '../components/BokehSilhouette';
import { CoffeeCup } from '../components/CoffeeCup';
import { SirenEmblem } from '../components/SirenEmblem';
import { COLORS, FONT_SANS, FONT_SERIF } from '../theme';

export const Scene5NotCoffee: React.FC = () => {
  const globalFrame = useCurrentFrame();
  if (globalFrame < 269 || globalFrame > 299) return null;

  // Cup gently scales up over the 1-second beat
  const cupScale = interpolate(globalFrame, [269, 299], [0.89, 0.97], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // Staggered text beats matching audio cadence
  const itProgress = interpolate(globalFrame, [270, 275], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const wasntProgress = interpolate(globalFrame, [273, 278], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const aboutProgress = interpolate(globalFrame, [283, 288], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const coffeeProgress = interpolate(globalFrame, [288, 294], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      {/* Centered watermark */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <SirenEmblem
          size={425}
          watermark
          rotationDeg={interpolate(globalFrame, [269, 299], [0, 4])}
        />
      </div>

      {/* Top-right foreground bokeh */}
      <BokehSilhouette
        x={685}
        y={24}
        size={460}
        rotationDeg={interpolate(globalFrame, [269, 299], [10, 18])}
        blurPx={11}
      />

      {/* Top line: "It wasn't" */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 422,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 34,
          color: COLORS.inkSecondary,
        }}
      >
        <span
          style={{
            display: 'inline-block',
            opacity: itProgress,
            transform: `translateY(${(1 - itProgress) * 10}px)`,
          }}
        >
          It
        </span>{' '}
        <span
          style={{
            display: 'inline-block',
            opacity: wasntProgress,
            transform: `translateY(${(1 - wasntProgress) * 10}px)`,
          }}
        >
          wasn&apos;t
        </span>
      </div>

      {/* Centered vertical white cup */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) scale(${cupScale})`,
        }}
      >
        <CoffeeCup height={372} shadowStrength="normal" />
      </div>

      {/* Bottom text: "about" / "coffee" */}
      <div
        style={{
          position: 'absolute',
          left: 256,
          top: 830,
          fontFamily: FONT_SANS,
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 31,
          color: COLORS.inkSecondary,
          opacity: aboutProgress,
          transform: `translateY(${(1 - aboutProgress) * 12}px)`,
        }}
      >
        about
      </div>

      <div
        style={{
          position: 'absolute',
          left: 310,
          top: 856,
          fontFamily: FONT_SERIF,
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: 56,
          color: COLORS.inkPrimary,
          opacity: coffeeProgress,
          transform: `translateY(${(1 - coffeeProgress) * 16}px)`,
          letterSpacing: '-0.015em',
        }}
      >
        coffee
      </div>
    </AbsoluteFill>
  );
};
