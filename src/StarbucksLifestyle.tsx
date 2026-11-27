import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { StudioBackground } from './components/StudioBackground';
import { Scene1Intro } from './scenes/Scene1Intro';
import { Scene2Frappuccinos } from './scenes/Scene2Frappuccinos';
import { Scene3Experience } from './scenes/Scene3Experience';
import { Scene4Montage } from './scenes/Scene4Montage';
import { Scene5NotCoffee } from './scenes/Scene5NotCoffee';
import { Scene6Feeling } from './scenes/Scene6Feeling';

export const StarbucksLifestyle: React.FC = () => {
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <StudioBackground />
      <Audio src={staticFile('audio/soundtrack.wav')} volume={0.85} />
      <Scene1Intro />
      <Scene2Frappuccinos />
      <Scene3Experience />
      <Scene4Montage />
      <Scene5NotCoffee />
      <Scene6Feeling />
    </AbsoluteFill>
  );
};
