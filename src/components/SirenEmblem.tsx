import React from 'react';
import { COLORS } from '../theme';

interface SirenEmblemProps {
  size: number;
  watermark?: boolean;
  opacity?: number;
  rotationDeg?: number;
  style?: React.CSSProperties;
}

/**
 * Pure-vector Starbucks-inspired twin-tailed crowned siren emblem.
 * Supports full-color brand badge mode and soft monochrome watermark mode.
 */
export const SirenEmblem: React.FC<SirenEmblemProps> = ({
  size,
  watermark = false,
  opacity = 1,
  rotationDeg = 0,
  style,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const fillCircle = watermark ? 'rgba(105, 122, 113, 0.13)' : COLORS.sirenGreen;
  const cutColor = watermark ? '#000000' : '#FFFFFF';
  const strokeColor = watermark ? '#FFFFFF' : COLORS.sirenGreen;

  const artwork = (
    <>
      {/* Outer solid green/sage medallion */}
      <circle cx="100" cy="100" r="97" fill={watermark ? '#FFFFFF' : fillCircle} />

      {/* Outer crisp ring highlight */}
      {!watermark && (
        <circle
          cx="100"
          cy="100"
          r="95.5"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.2"
        />
      )}

      {/* Crown top rays + central star */}
      <g fill={cutColor}>
        <polygon points="100,14 104.2,26.2 117,26.2 106.8,33.6 110.6,45.8 100,38.4 89.4,45.8 93.2,33.6 83,26.2 95.8,26.2" />
        <polygon points="62,36 74,47 64,53" />
        <polygon points="138,36 126,47 136,53" />
        <polygon points="44,54 58,60 51,68" />
        <polygon points="156,54 142,60 149,68" />
      </g>

      {/* Crown base band */}
      <path
        d="M54 69 C74 58, 126 58, 146 69 L141 77 C124 68, 76 68, 59 77 Z"
        fill={cutColor}
      />

      {/* Flowing outer hair waves (left) */}
      <path
        d="M54 78 C36 96, 36 122, 48 148 C54 161, 61 171, 67 177 L75 171 C69 162, 63 149, 60 136 C56 116, 58 96, 67 82 Z"
        fill={cutColor}
      />
      <path
        d="M65 86 C54 102, 53 125, 62 149 C66 159, 71 168, 77 174"
        fill="none"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M52 94 C44 110, 44 130, 53 151 C57 160, 62 168, 66 173"
        fill="none"
        stroke={strokeColor}
        strokeWidth="3.8"
        strokeLinecap="round"
      />

      {/* Flowing outer hair waves (right) */}
      <path
        d="M146 78 C164 96, 164 122, 152 148 C146 161, 139 171, 133 177 L125 171 C131 162, 137 149, 140 136 C144 116, 142 96, 133 82 Z"
        fill={cutColor}
      />
      <path
        d="M135 86 C146 102, 147 125, 138 149 C134 159, 129 168, 123 174"
        fill="none"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M148 94 C156 110, 156 130, 147 151 C143 160, 138 168, 134 173"
        fill="none"
        stroke={strokeColor}
        strokeWidth="3.8"
        strokeLinecap="round"
      />

      {/* Siren head & torso */}
      <path
        d="M100 72 C84 72, 75 84, 75 99 C75 113, 84 126, 100 126 C116 126, 125 113, 125 99 C125 84, 116 72, 100 72 Z"
        fill={cutColor}
      />
      <path
        d="M89 121 L86 136 C80 144, 76 158, 79 176 L121 176 C124 158, 120 144, 114 136 L111 121 Z"
        fill={cutColor}
      />
      <path
        d="M78 88 C70 104, 71 126, 78 146 M122 88 C130 104, 129 126, 122 146"
        fill="none"
        stroke={strokeColor}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Facial details */}
      <g
        fill="none"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M86 92 Q91 88 96 92" />
        <path d="M104 92 Q109 88 114 92" />
        <circle cx="91" cy="96" r="1.7" fill={strokeColor} stroke="none" />
        <circle cx="109" cy="96" r="1.7" fill={strokeColor} stroke="none" />
        <path d="M100 94 L98.5 104 L101.5 105" />
        <path d="M93 111 Q100 115.5 107 111" />
      </g>

      {/* Twin tails curving up */}
      <g fill={cutColor}>
        <path d="M40 132 C22 118, 14 96, 20 75 C26 79, 32 86, 36 96 C41 85, 48 77, 54 74 C49 95, 50 116, 48 134 Z" />
        <path d="M160 132 C178 118, 186 96, 180 75 C174 79, 168 86, 164 96 C159 85, 152 77, 146 74 C151 95, 150 116, 152 134 Z" />
      </g>
      <g stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round">
        <line x1="19" y1="90" x2="45" y2="96" />
        <line x1="18" y1="102" x2="46" y2="108" />
        <line x1="21" y1="114" x2="47" y2="119" />
        <line x1="27" y1="125" x2="47" y2="129" />
        <line x1="181" y1="90" x2="155" y2="96" />
        <line x1="182" y1="102" x2="154" y2="108" />
        <line x1="179" y1="114" x2="153" y2="119" />
        <line x1="173" y1="125" x2="153" y2="129" />
      </g>
    </>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{
        display: 'block',
        opacity,
        transform: rotationDeg ? `rotate(${rotationDeg}deg)` : undefined,
        ...style,
      }}
    >
      {watermark ? (
        <>
          <defs>
            <mask id={`siren-wm-${uid}`}>{artwork}</mask>
          </defs>
          <rect
            x="0"
            y="0"
            width="200"
            height="200"
            fill={fillCircle}
            mask={`url(#siren-wm-${uid})`}
          />
        </>
      ) : (
        artwork
      )}
    </svg>
  );
};
