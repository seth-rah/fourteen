import type { Text } from './types';

/** Says that the app is made for learning, and which parts of the table are only help. */
export const learningNotice = {
  title: {
    en: 'A tool for learning, not for professional play',
    de: 'Zum Lernen da, nicht für Profi-Spiele',
  },
  text: {
    en: 'Fourteen helps you while you play so that you learn faster. You won’t get this help in other apps or at a real table.',
    de: 'Fourteen hilft dir beim Spielen, damit du schneller lernst. In anderen Apps oder am echten Tisch hast du diese Hilfe nicht.',
  },
  aidsTitle: { en: 'Help you get here:', de: 'Diese Hilfen bekommst du hier:' },
  appTag: { en: 'Learning tool', de: 'Lern-Tool' },
  tableTag: { en: 'Learning table', de: 'Lerntisch' },
  aidTag: { en: 'Learning aid', de: 'Lernhilfe' },
  afterGame: {
    en: 'You played with learning aids. In other places you have to spot all of this yourself.',
    de: 'Du hast mit Lernhilfen gespielt. Anderswo musst du das alles selbst sehen.',
  },
} satisfies Record<string, Text>;

export const learningAids: Text[] = [
  { en: 'Hints and a coach', de: 'Tipps und ein Coach' },
  {
    en: 'A notice when you can be in [[tenpai]], and which [[yaku]] you have',
    de: 'Ein Hinweis, wann du in [[tenpai]] sein kannst und welchen [[yaku]] du hast',
  },
  {
    en: 'The tiles you’re waiting for, and how many are left',
    de: 'Deine Wartesteine, und wie viele davon übrig sind',
  },
  { en: 'Where you can see other copies of a tile', de: 'Wo du andere Kopien eines Steins siehst' },
  { en: 'Shiny [[dora]]', de: 'Glänzende [[dora]]' },
  { en: 'Corner marks on the tiles', de: 'Eckzeichen auf den Steinen' },
];
