import type { Text } from '../../content/types';
import type { Card, CardMaker } from './card';
import {
  makeBlockCard,
  makeCompletionCard,
  makeDiscardCard,
  makeDistanceCard,
} from './makers/shapes';
import { makeReadingCard, makeTileCard } from './makers/tiles';
import { makeFuCard, makeHanCard, makeScoreCard, makeYakuCard } from './makers/wins';

export interface Drill {
  id: string;
  title: Text;
  hint: Text;
  /** What the drill leaves out, shown during the whole round. */
  note?: Text;
  /** Cards in one round. */
  cards: number;
  /** Whether the player picks the tiles to practise. */
  hasTileChoice?: boolean;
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
    hint: {
      en: 'Choose the tiles you want to practise.',
      de: 'Wähle die Steine, die du üben willst.',
    },
    cards: 10,
    hasTileChoice: true,
    makeCard: makeReadingCard,
  },
  {
    id: 'blocks',
    title: { en: 'Finding blocks', de: 'Blöcke finden' },
    hint: {
      en: 'Sort a hand into 5 blocks, then finish what is incomplete.',
      de: 'Sortiere eine Hand in 5 Blöcke und mach fertig, was unfertig ist.',
    },
    cards: 5,
    makeCard: makeBlockCard,
  },
  {
    id: 'hands',
    title: { en: 'Forming winning hands', de: 'Gewinnhände bauen' },
    hint: { en: 'Which tile completes the hand?', de: 'Welcher Stein macht die Hand fertig?' },
    cards: 10,
    makeCard: makeCompletionCard,
  },
  {
    id: 'shanten',
    title: { en: 'Counting shanten', de: 'Shanten zählen' },
    hint: { en: 'How far away is the hand?', de: 'Wie weit ist die Hand noch weg?' },
    cards: 10,
    makeCard: makeDistanceCard,
  },
  {
    id: 'discards',
    title: { en: 'Pure tile efficiency', de: 'Pure Tile Efficiency' },
    hint: {
      en: 'Find the discard that brings you closest to tenpai.',
      de: 'Finde den Discard, der dich am nächsten an Tenpai bringt.',
    },
    note: {
      en: 'This drill only counts how fast you reach [[tenpai]]. In a game, a better wait, more value or a safer tile can be the smarter discard.',
      de: 'Hier zählt nur, wie schnell du [[tenpai]] erreichst. Im Spiel kann ein besserer Wait, mehr Wert oder ein sicherer Stein der klügere Discard sein.',
    },
    cards: 10,
    makeCard: makeDiscardCard,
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
    hint: {
      en: 'Count han and fu yourself, then work out the points.',
      de: 'Zähl Han und Fu selbst und finde dann die Punkte.',
    },
    cards: 10,
    makeCard: makeScoreCard,
  },
];

export const drillById = (id: string | undefined): Drill | undefined =>
  drills.find((drill) => drill.id === id);
