import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';
import { loadFont as loadLora } from '@remotion/google-fonts/Lora';

const montserrat = loadMontserrat('italic', {
  weights: ['300', '400'],
  subsets: ['latin'],
});

const lora = loadLora('italic', {
  weights: ['500', '600'],
  subsets: ['latin'],
});

export const FONT_SANS = montserrat.fontFamily;
export const FONT_SERIF = lora.fontFamily;

export const VIDEO_WIDTH = 720;
export const VIDEO_HEIGHT = 1280;
export const VIDEO_FPS = 30;
export const VIDEO_DURATION_FRAMES = 361;

export const COLORS = {
  bgCenter: '#EDF4F1',
  bgMid: '#D5DFDA',
  bgEdge: '#9CA19F',
  brandGreen: '#01663E',
  sirenGreen: '#00653B',
  sirenDark: '#0A4D31',
  inkPrimary: '#1E2421',
  inkSecondary: '#2C3430',
  bokehDark: '#141615',
  watermarkTint: 'rgba(116, 134, 125, 0.13)',
};
