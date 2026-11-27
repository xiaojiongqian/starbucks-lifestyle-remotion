import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { BokehSilhouette } from '../components/BokehSilhouette';
import { PhotoCard } from '../components/PhotoCard';
import { COLORS, FONT_SANS } from '../theme';

export const Scene3Experience: React.FC = () => {
  const globalFrame = useCurrentFrame();
  if (globalFrame < 100 || globalFrame > 174) return null;

  // Vertical carousel entry (f=100..107)
  const enterProgress = interpolate(globalFrame, [100, 108], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const enterY = interpolate(enterProgress, [0, 1], [1240, 0]);

  // Vertical carousel exit (f=168..174)
  const exitProgress = interpolate(globalFrame, [168, 174], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const exitY = interpolate(exitProgress, [0, 1], [0, -1340]);

  // Diagonal green stripe sweeping bottom-left to top-right behind card
  const barProgress = interpolate(globalFrame, [110, 148], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const barLen = 1100;
  const barDashOffset = barLen * (1 - barProgress);

  // Title word-by-word reveal: "They focused on experience"
  const titleWords = [
    { text: 'They', start: 105 },
    { text: 'focused', start: 109 },
    { text: 'on', start: 113 },
    { text: 'experience', start: 116 },
  ];

  // Ken Burns slow push-in
  const cardScale = interpolate(globalFrame, [100, 173], [1.0, 1.075], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Gentle bokeh drift
  const bokehRot = interpolate(globalFrame, [100, 173], [0, 18]);

  return (
    <AbsoluteFill style={{ transform: `translateY(${enterY + exitY}px)` }}>
      {/* Diagonal green stripe behind card */}
      <svg
        width={720}
        height={1280}
        viewBox="0 0 720 1280"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <line
          x1="-45"
          y1="1005"
          x2="775"
          y2="375"
          stroke={COLORS.brandGreen}
          strokeWidth={58}
          strokeLinecap="round"
          strokeDasharray={barLen}
          strokeDashoffset={barDashOffset}
        />
      </svg>

      {/* Title above card */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 236,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 38,
          color: COLORS.inkPrimary,
          letterSpacing: '-0.015em',
        }}
      >
        {titleWords.map((w, idx) => {
          const p = interpolate(globalFrame, [w.start, w.start + 7], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          return (
            <span
              key={idx}
              style={{
                display: 'inline-block',
                marginLeft: idx === 0 ? 0 : 10,
                opacity: p,
                transform: `translateY(${(1 - p) * 14}px)`,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>

      {/* Main vertical photo card */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 292,
          transform: 'translateX(-50%)',
        }}
      >
        <PhotoCard
          imagePath="assets/experience-cafe.png"
          width={492}
          height={782}
          borderRadius={32}
          imageScale={cardScale}
        />
      </div>

      {/* Foreground bokeh silhouettes */}
      <BokehSilhouette x={42} y={24} size={460} rotationDeg={15 + bokehRot} blurPx={11} />
      <BokehSilhouette x={688} y={1235} size={460} rotationDeg={-25 - bokehRot} blurPx={11} />
    </AbsoluteFill>
  );
};
