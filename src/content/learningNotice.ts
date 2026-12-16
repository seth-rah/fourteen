import type { Text } from './types';

/** Says that the app is made for learning, and which parts of the table are only help. */
export const learningNotice = {
  title: {
    en: 'A tool for learning, not for professional play',
    de: 'Zum Lernen da, nicht für Profi-Spiele',
  },
  text: {
    en: "Fourteen helps you on purpose, so you learn faster. Don't expect this help in other apps or at a real table.",
    de: 'Fourteen hilft dir mit Absicht, damit du schneller lernst. Rechne in anderen Apps oder am echten Tisch nicht mit dieser Hilfe.',
  },
  aidsTitle: { en: 'Help you get here:', de: 'Diese Hilfen bekommst du hier:' },
  appTag: { en: 'Learning tool', de: 'Lern-Tool' },
  tableTag: { en: 'Learning table', de: 'Lerntisch' },
  aidTag: { en: 'Learning aid', de: 'Lernhilfe' },
  afterGame: {
    en: 'You played with learning aids. Elsewhere you will have to spot these things yourself.',
    de: 'Du hast mit Lernhilfen gespielt. Anderswo musst du das alles selbst sehen.',
  },
} satisfies Record<string, Text>;

export const learningAids: Text[] = [
  { en: 'Hints and a coach', de: 'Tipps und ein Coach' },
  {
    en: 'A notice when you can be [[tenpai]], and which [[yaku]] you have',
    de: 'Ein Hinweis, wann du [[tenpai]] sein kannst und welchen [[yaku]] du hast',
  },
  {
    en: 'Your waits with the copies left',
    de: 'Deine Waits mit den übrigen Steinen',
  },
  { en: 'Where else a tile lies', de: 'Wo ein Stein noch liegt' },
  { en: 'Shiny [[dora]]', de: 'Glänzende [[dora]]' },
  { en: 'Corner marks on the tiles', de: 'Eckzeichen auf den Steinen' },
];
