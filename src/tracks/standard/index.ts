import type { Track } from '../types';
import { stageA } from './stageA';
import { stageB } from './stageB';
import { stageC } from './stageC';
import { stageD } from './stageD';
import { stageE } from './stageE';
import { stageF } from './stageF';

export const standardTrack: Track = {
  id: 'standard',
  title: { en: 'Mahjong, step by step', de: 'Mahjong, Schritt für Schritt' },
  intro: {
    en: 'From a single suit to a full game.',
    de: 'Von einer einzigen Farbe bis zur ganzen Partie.',
  },
  stages: [stageA, stageB, stageC, stageD, stageE, stageF],
};
