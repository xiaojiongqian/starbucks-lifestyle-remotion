import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { BokehSilhouette } from '../components/BokehSilhouette';
import { PhotoCard } from '../components/PhotoCard';
import { COLORS, FONT_SANS } from '../theme';

export const Scene4Montage: React.FC = () => {
  const globalFrame = useCurrentFrame();
  if (globalFrame < 170 || globalFrame > 269) return null;

  // Vertical carousel entry (f=170..177)
  const enterProgress = interpolate(globalFrame, [170, 177], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const enterY = interpolate(enterProgress, [0, 1], [1240, 0]);

  // Subtle upward snap at end (f=267..268)
  const exitY = interpolate(globalFrame, [267, 269], [0, -28], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Determine beat: 4a (170..198), 4b (199..236), 4c (237..268)
  const isBeatA = globalFrame <= 198;
  const isBeatB = globalFrame >= 199 && globalFrame <= 236;

  const imagePath = isBeatA
    ? 'assets/morning-routines.png'
    : isBeatB
      ? 'assets/cozy-cafes.png'
      : 'assets/work-sessions.png';

  const title = isBeatA
    ? 'Morning routines'
    : isBeatB
      ? 'cozy cafés'
      : 'work sessions';

  // Light-leak flash peaking at f=200 (f_0201.png) during transition 4a -> 4b
  const flashIntensity = interpolate(
    globalFrame,
    [196, 199, 200, 203, 206],
    [0, 1.05, 1.45, 0.45, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Per-beat subtle Ken Burns motion
  const imageScale = isBeatA
    ? interpolate(globalFrame, [170, 198], [1.0, 1.09], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : isBeatB
      ? interpolate(globalFrame, [199, 236], [1.01, 1.07], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : interpolate(globalFrame, [237, 268], [1.0, 1.07], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  // Title fade/glide per beat
  const titleOpacity = isBeatA
    ? interpolate(globalFrame, [173, 180], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : isBeatB
      ? interpolate(globalFrame, [199, 205], [0.25, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : interpolate(globalFrame, [237, 242], [0.25, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  const bokehRot = interpolate(globalFrame, [170, 268], [-8, 16]);

  return (
    <AbsoluteFill style={{ transform: `translateY(${enterY + exitY}px)` }}>
      {/* Diagonal green stripe top-left to bottom-right behind card */}
      <svg
        width={720}
        height={1280}
        viewBox="0 0 720 1280"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <line
          x1="-35"
          y1="265"
          x2="755"
          y2="1225"
          stroke={COLORS.brandGreen}
          strokeWidth={54}
          strokeLinecap="round"
        />
      </svg>

      {/* Title above card */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 232,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 40,
          color: COLORS.inkPrimary,
          opacity: titleOpacity,
          letterSpacing: '-0.015em',
        }}
      >
        {title}
      </div>

      {/* Editorial photo card */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 288,
          transform: 'translateX(-50%)',
        }}
      >
        <PhotoCard
          imagePath={imagePath}
          width={504}
          height={788}
          borderRadius={32}
          imageScale={imageScale}
          flashIntensity={flashIntensity}
        />
      </div>

      {/* Top-right foreground bokeh */}
      <BokehSilhouette x={685} y={24} size={460} rotationDeg={bokehRot} blurPx={11} />
    </AbsoluteFill>
  );
};
