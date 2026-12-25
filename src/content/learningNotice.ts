import type { Text } from './types';

/** Says that the app is made for learning, and which parts of the table are only help. */
export const learningNotice = {
  title: {
    en: 'A tool for learning, not for professional play',
    de: 'Zum Lernen, nicht für den Wettkampf',
  },
  text: {
    en: 'Fourteen helps you while you play so that you learn faster. You won’t get this help in other apps or at a real table.',
    de: 'Fourteen unterstützt dich während des Spiels, damit du schneller lernst. In anderen Apps und am echten Tisch fehlen diese Hilfen.',
  },
  aidsTitle: { en: 'Help you get here:', de: 'Diese Hilfen bietet dir die App:' },
  appTag: { en: 'Learning tool', de: 'Lern-App' },
  tableTag: { en: 'Learning table', de: 'Lerntisch' },
  aidTag: { en: 'Learning aid', de: 'Lernhilfe' },
  afterGame: {
    en: 'You played with learning aids. In other apps and at a real table, you have to spot your waiting tiles, your yaku and dangerous tiles yourself.',
    de: 'Du hast mit Lernhilfen gespielt. In anderen Apps und am echten Tisch musst du deine Wartesteine, deine Yaku und gefährliche Steine selbst erkennen.',
  },
} satisfies Record<string, Text>;

export const learningAids: Text[] = [
  { en: 'Hints and a coach', de: 'Tipps und ein Coach' },
  {
    en: 'A notice when you can be in [[tenpai]], and which [[yaku]] you have',
    de: 'Ein Hinweis, wann du [[tenpai]] erreichen kannst und welchen [[yaku]] du hast',
  },
  {
    en: 'The tiles you’re waiting for, and how many are left',
    de: 'Deine Wartesteine und wie viele davon übrig sind',
  },
  {
    en: 'Where you can see other copies of a tile',
    de: 'Wo weitere Exemplare eines Steins liegen',
  },
  { en: 'Shiny [[dora]]', de: 'Glänzende [[dora]]' },
  { en: 'Corner marks on the tiles', de: 'Eckzeichen auf den Steinen' },
  {
    en: 'After each hand, an explanation of what cost you a win or points',
    de: 'Nach jeder Hand eine Erklärung, was dich einen Sieg oder Punkte gekostet hat',
  },
];
