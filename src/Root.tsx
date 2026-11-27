import React from 'react';
import { Composition } from 'remotion';
import { StarbucksLifestyle } from './StarbucksLifestyle';
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="StarbucksLifestyle"
      component={StarbucksLifestyle}
      durationInFrames={VIDEO_DURATION_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
