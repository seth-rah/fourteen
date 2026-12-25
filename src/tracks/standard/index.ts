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
    en: 'You start with nine different tiles and end with a full game.',
    de: 'Du fängst mit neun verschiedenen Steinen an und spielst am Ende eine ganze Partie.',
  },
  stages: [stageA, stageB, stageC, stageD, stageE, stageF],
};
