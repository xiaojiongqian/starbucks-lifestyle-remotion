import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { BokehSilhouette } from '../components/BokehSilhouette';
import { SirenEmblem } from '../components/SirenEmblem';
import { COLORS, FONT_SANS, FONT_SERIF } from '../theme';

const FRAPP_CARAMEL = 'assets/frapp-caramel.png';
const FRAPP_MOCHA = 'assets/frapp-mocha.png';
const FRAPP_MATCHA = 'assets/frapp-matcha.png';

export const Scene2Frappuccinos: React.FC = () => {
  const globalFrame = useCurrentFrame();
  if (globalFrame < 64 || globalFrame > 103) return null;

  const f = globalFrame - 64; // local frame 0..39

  // Vertical scroll-up exit (f=33..38 -> global 97..102)
  const exitProgress = interpolate(globalFrame, [97, 103], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -1320]);

  // Center Mocha entrance
  const mochaPop = interpolate(f, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.25)),
  });

  // Side Caramel & Matcha fan-out from behind center cup
  const fanProgress = interpolate(f, [2, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const sideOffset = interpolate(fanProgress, [0, 1], [0, 96]);
  const sideScale = interpolate(fanProgress, [0, 1], [0.76, 0.88]);
  const sideOpacity = interpolate(f, [1, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Clockwise dashed orbit reveal (f=4..18)
  const orbitR = 180;
  const orbitCirc = 2 * Math.PI * orbitR;
  const orbitProgress = interpolate(f, [4, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const orbitMaskOffset = orbitCirc * (1 - orbitProgress);
  const orbitSlowSpin = interpolate(f, [0, 38], [0, 14]);

  // Typography reveals
  const moreThanProgress = interpolate(f, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const justCoffeeProgress = interpolate(f, [9, 17], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const bokehRot = interpolate(f, [0, 38], [0, 12]);

  return (
    <AbsoluteFill style={{ transform: `translateY(${exitTranslateY}px)` }}>
      {/* Centered watermark */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <SirenEmblem size={510} watermark rotationDeg={interpolate(f, [0, 38], [0, 6])} />
      </div>

      {/* Dashed circular orbit revealed clockwise from 12 o'clock */}
      <svg
        width={720}
        height={1280}
        viewBox="0 0 720 1280"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <mask id="orbit-reveal-mask">
            <circle
              cx="360"
              cy="632"
              r={orbitR}
              fill="none"
              stroke="white"
              strokeWidth="12"
              strokeDasharray={orbitCirc}
              strokeDashoffset={orbitMaskOffset}
              transform="rotate(-90 360 632)"
            />
          </mask>
        </defs>
        <circle
          cx="360"
          cy="632"
          r={orbitR}
          fill="none"
          stroke={COLORS.inkPrimary}
          strokeWidth={3.0}
          strokeDasharray="7 10"
          strokeLinecap="round"
          mask="url(#orbit-reveal-mask)"
          transform={`rotate(${orbitSlowSpin} 360 632)`}
        />
      </svg>

      {/* Top label: "More than" */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 392,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 38,
          color: COLORS.inkPrimary,
          opacity: moreThanProgress,
          transform: `translateY(${(1 - moreThanProgress) * 14}px)`,
        }}
      >
        More than
      </div>

      {/* Three Frappuccinos fan-out */}
      {/* Left: Caramel */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 632,
          width: 220,
          height: 310,
          opacity: sideOpacity,
          transform: `translate(-50%, -50%) translateX(${-sideOffset}px) translateY(8px) scale(${sideScale}) rotate(-3deg)`,
          filter: 'drop-shadow(0 16px 24px rgba(20, 28, 24, 0.25))',
        }}
      >
        <Img
          src={staticFile(FRAPP_CARAMEL)}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '68.9%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <SirenEmblem size={72} />
        </div>
      </div>

      {/* Right: Matcha */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 632,
          width: 220,
          height: 310,
          opacity: sideOpacity,
          transform: `translate(-50%, -50%) translateX(${sideOffset}px) translateY(8px) scale(${sideScale}) rotate(3deg)`,
          filter: 'drop-shadow(0 16px 24px rgba(20, 28, 24, 0.25))',
        }}
      >
        <Img
          src={staticFile(FRAPP_MATCHA)}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '68.9%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <SirenEmblem size={72} />
        </div>
      </div>

      {/* Center: Mocha */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 625,
          width: 252,
          height: 356,
          transform: `translate(-50%, -50%) scale(${interpolate(
            mochaPop,
            [0, 1],
            [0.78, 1]
          )})`,
          filter: 'drop-shadow(0 20px 28px rgba(18, 24, 21, 0.3))',
        }}
      >
        <Img
          src={staticFile(FRAPP_MOCHA)}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '68.9%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <SirenEmblem size={83} />
        </div>
      </div>

      {/* Bottom label: "just coffee" */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 832,
          textAlign: 'center',
          fontFamily: FONT_SERIF,
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: 58,
          color: COLORS.inkPrimary,
          opacity: justCoffeeProgress,
          transform: `translateY(${(1 - justCoffeeProgress) * 18}px)`,
          letterSpacing: '-0.015em',
        }}
      >
        just coffee
      </div>

      {/* Foreground dark blurred bokeh silhouettes */}
      <BokehSilhouette x={685} y={18} size={460} rotationDeg={-18 + bokehRot} blurPx={11} />
      <BokehSilhouette x={35} y={1255} size={470} rotationDeg={34 - bokehRot} blurPx={11} />
    </AbsoluteFill>
  );
};
