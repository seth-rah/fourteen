import type { Text } from '../../content/types';
import type { Card, CardMaker } from './card';
import { makeBlockCard, makeShapeCard } from './makers/shapes';
import { makeReadingCard, makeTileCard } from './makers/tiles';
import { makeFuCard, makeHanCard, makeScoreCard, makeYakuCard } from './makers/wins';

export interface Drill {
  id: string;
  title: Text;
  hint: Text;
  /** Cards in one round. */
  cards: number;
  makeCard: CardMaker<Card>;
}

export const drills: Drill[] = [
  {
    id: 'tiles',
    title: { en: 'Learning tiles', de: 'Steine lernen' },
    hint: { en: 'Name the tile.', de: 'Benenne den Stein.' },
    cards: 10,
    makeCard: makeTileCard,
  },
  {
    id: 'reading',
    title: { en: 'Reading without marks', de: 'Lesen ohne Eckzeichen' },
    hint: { en: 'Man, winds and dragons.', de: 'Man, Winds und Dragons.' },
    cards: 10,
    makeCard: makeReadingCard,
  },
  {
    id: 'blocks',
    title: { en: 'Finding blocks', de: 'Blöcke finden' },
    hint: {
      en: 'Sort a full hand, then finish it.',
      de: 'Sortiere eine ganze Hand und mach sie fertig.',
    },
    cards: 5,
    makeCard: makeBlockCard,
  },
  {
    id: 'hands',
    title: { en: 'Forming winning hands', de: 'Gewinnhände bauen' },
    hint: { en: 'What is missing, what can go?', de: 'Was fehlt, was kann weg?' },
    cards: 10,
    makeCard: makeShapeCard,
  },
  {
    id: 'yaku',
    title: { en: 'Learning yaku', de: 'Yaku lernen' },
    hint: { en: 'Spot the pattern.', de: 'Erkenne das Muster.' },
    cards: 10,
    makeCard: makeYakuCard,
  },
  {
    id: 'han',
    title: { en: 'Counting han', de: 'Han zählen' },
    hint: { en: 'Yaku plus dora.', de: 'Yaku plus Dora.' },
    cards: 10,
    makeCard: makeHanCard,
  },
  {
    id: 'fu',
    title: { en: 'Counting fu', de: 'Fu zählen' },
    hint: { en: 'Add up, then round up.', de: 'Zusammenzählen, dann aufrunden.' },
    cards: 10,
    makeCard: makeFuCard,
  },
  {
    id: 'points',
    title: { en: 'Counting points', de: 'Punkte zählen' },
    hint: { en: 'From han and fu to points.', de: 'Von Han und Fu zu Punkten.' },
    cards: 10,
    makeCard: makeScoreCard,
  },
];

export const drillById = (id: string | undefined): Drill | undefined =>
  drills.find((drill) => drill.id === id);
