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
    hint: { en: 'Which tile is this?', de: 'Welcher Stein ist das?' },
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
      en: 'Sort a hand into 5 blocks, then finish the ones that are unfinished.',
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
    title: { en: 'Pure tile efficiency', de: 'Reine Steineffizienz' },
    hint: {
      en: 'Find the discard that brings you closest to Tenpai.',
      de: 'Finde den Abwurf, der dich am nächsten an Tenpai bringt.',
    },
    note: {
      en: 'This drill only looks at how fast you get to [[tenpai]]. In a real game you might throw something else, for example to get a better wait, more points or a safer discard.',
      de: 'Hier geht es nur darum, wie schnell du [[tenpai]] erreichst. Im echten Spiel wirfst du vielleicht etwas anderes ab, zum Beispiel für bessere Wartesteine, mehr Punkte oder einen sichereren Abwurf.',
    },
    cards: 10,
    makeCard: makeDiscardCard,
  },
  {
    id: 'yaku',
    title: { en: 'Learning yaku', de: 'Yaku lernen' },
    hint: { en: 'Which pattern is this?', de: 'Welches Muster ist das?' },
    cards: 10,
    makeCard: makeYakuCard,
  },
  {
    id: 'han',
    title: { en: 'Counting han', de: 'Han zählen' },
    hint: { en: 'Add up yaku and dora.', de: 'Yaku und Dora zusammenzählen.' },
    cards: 10,
    makeCard: makeHanCard,
  },
  {
    id: 'fu',
    title: { en: 'Counting fu', de: 'Fu zählen' },
    hint: { en: 'Add them up, then round up.', de: 'Zusammenzählen, dann aufrunden.' },
    cards: 10,
    makeCard: makeFuCard,
  },
  {
    id: 'points',
    title: { en: 'Counting points', de: 'Punkte zählen' },
    hint: {
      en: 'Count han and fu yourself, then find the points.',
      de: 'Zähl Han und Fu selbst und finde dann die Punkte.',
    },
    cards: 10,
    makeCard: makeScoreCard,
  },
];

export const drillById = (id: string | undefined): Drill | undefined =>
  drills.find((drill) => drill.id === id);
