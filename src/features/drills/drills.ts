import type { Text } from '../../content/types';
import type { CardMaker } from './card';
import { makeShapeCard } from './makers/shapes';
import { makeReadingCard, makeTileCard } from './makers/tiles';
import { makeFuCard, makeHanCard, makeScoreCard, makeYakuCard } from './makers/wins';

export interface Drill {
  id: string;
  title: Text;
  hint: Text;
  makeCard: CardMaker;
}

export const CARDS_PER_ROUND = 10;

export const drills: Drill[] = [
  {
    id: 'tiles',
    title: { en: 'Learning tiles', de: 'Steine lernen' },
    hint: { en: 'Name the tile.', de: 'Benenne den Stein.' },
    makeCard: makeTileCard,
  },
  {
    id: 'reading',
    title: { en: 'Reading without marks', de: 'Lesen ohne Eckzeichen' },
    hint: { en: 'No numbers in the corner.', de: 'Ohne Zahl in der Ecke.' },
    makeCard: makeReadingCard,
  },
  {
    id: 'hands',
    title: { en: 'Forming winning hands', de: 'Gewinnhände bauen' },
    hint: { en: 'What is missing, what can go?', de: 'Was fehlt, was kann weg?' },
    makeCard: makeShapeCard,
  },
  {
    id: 'yaku',
    title: { en: 'Learning yaku', de: 'Yaku lernen' },
    hint: { en: 'Spot the pattern.', de: 'Erkenne das Muster.' },
    makeCard: makeYakuCard,
  },
  {
    id: 'han',
    title: { en: 'Counting han', de: 'Han zählen' },
    hint: { en: 'Yaku plus dora.', de: 'Yaku plus Dora.' },
    makeCard: makeHanCard,
  },
  {
    id: 'fu',
    title: { en: 'Counting fu', de: 'Fu zählen' },
    hint: { en: 'Add up, then round up.', de: 'Zusammenzählen, dann aufrunden.' },
    makeCard: makeFuCard,
  },
  {
    id: 'points',
    title: { en: 'Counting points', de: 'Punkte zählen' },
    hint: { en: 'From han and fu to points.', de: 'Von Han und Fu zu Punkten.' },
    makeCard: makeScoreCard,
  },
];

export const drillById = (id: string | undefined): Drill | undefined =>
  drills.find((drill) => drill.id === id);
