import React from 'react';
import { Img, staticFile } from 'remotion';

interface PhotoCardProps {
  imagePath: string;
  width?: number;
  height?: number;
  borderRadius?: number;
  imageScale?: number;
  imageTranslateY?: number;
  flashIntensity?: number;
  style?: React.CSSProperties;
}

/**
 * Rounded editorial photo card with studio drop shadow, subtle Ken Burns motion,
 * and optional golden light-leak bloom overlay.
 */
export const PhotoCard: React.FC<PhotoCardProps> = ({
  imagePath,
  width = 480,
  height = 716,
  borderRadius = 32,
  imageScale = 1.02,
  imageTranslateY = 0,
  flashIntensity = 0,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius,
        overflow: 'hidden',
        position: 'relative',
        boxShadow:
          '0 28px 64px rgba(18, 24, 21, 0.36), 0 8px 20px rgba(18, 24, 21, 0.2)',
        backgroundColor: '#1B1F1D',
        ...style,
      }}
    >
      <Img
        src={staticFile(imagePath)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${imageScale}) translateY(${imageTranslateY}px)`,
          filter:
            flashIntensity > 0
              ? `brightness(${1 + flashIntensity * 1.1}) contrast(${1 - flashIntensity * 0.2})`
              : undefined,
        }}
      />

      {/* Warm golden light-leak bloom overlay */}
      {flashIntensity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 52% 42%, rgba(255, 250, 224, ${
              flashIntensity * 0.96
            }) 0%, rgba(255, 215, 130, ${
              flashIntensity * 0.78
            }) 46%, rgba(255, 175, 72, ${flashIntensity * 0.36}) 100%)`,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
