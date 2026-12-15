import type { Text } from '../../content/types';

export const craftTexts = {
  title: { en: 'Can you survive the first night?', de: 'Überlebst du die erste Nacht?' },
  task: {
    en: 'It is getting dark. Craft bread, a bed, sticks and a stone pickaxe.',
    de: 'Es wird dunkel. Stell Brot, ein Bett, Stöcke und eine Steinspitzhacke her.',
  },
  grid: { en: 'Crafting grid', de: 'Werkbank' },
  inventory: { en: 'Inventory', de: 'Inventar' },
  cell: { en: 'Row {row}, column {column}', de: 'Reihe {row}, Spalte {column}' },
  empty: { en: 'empty', de: 'leer' },
  craft: { en: 'Craft', de: 'Herstellen' },
  pickItem: {
    en: 'Tap an item, then a field. Tap a filled field to take it back.',
    de: 'Tippe einen Gegenstand an, dann ein Feld. Tippe ein volles Feld an, um ihn zurückzunehmen.',
  },
  nothing: { en: 'That makes nothing.', de: 'Das ergibt nichts.' },
  wrongWood: {
    en: 'Right shape, wrong wood. Oak is for the bed, bamboo for the sticks.',
    de: 'Richtige Form, falsches Holz. Eiche ist fürs Bett, Bambus für die Stöcke.',
  },
  kit: { en: 'Your kit', de: 'Deine Ausrüstung' },
  bambooMissing: {
    en: 'You are one bamboo plank short. Something is in the chest.',
    de: 'Dir fehlt ein Bambusbrett. In der Truhe liegt etwas.',
  },
  openChest: { en: 'Open the chest', de: 'Truhe öffnen' },
  bambooFound: {
    en: 'A single bamboo plank. Exactly what you need.',
    de: 'Ein einzelnes Bambusbrett. Genau, was du brauchst.',
  },
  ready: {
    en: 'Food, bed, pickaxe. All from exactly 14 items you gathered.',
    de: 'Essen, Bett, Spitzhacke. Alles aus genau 14 gesammelten Gegenständen.',
  },
  sleep: { en: 'Go to sleep', de: 'Schlafen gehen' },
  revealTitle: { en: 'That was mahjong.', de: 'Das war Mahjong.' },
  group: { en: 'group', de: 'Gruppe' },
  pair: { en: 'pair', de: 'Paar' },
  skip: { en: 'Skip', de: 'Überspringen' },
  complete: {
    en: 'Four groups and one pair. That is a finished mahjong hand.',
    de: 'Vier Gruppen und ein Paar. Das ist eine fertige Mahjong-Hand.',
  },
  gathered: { en: 'What you gathered', de: 'Was du gesammelt hast' },
  again: { en: 'Watch again', de: 'Noch einmal ansehen' },
  points: { en: 'How many points is that?', de: 'Wie viele Punkte sind das?' },
  showMe: { en: 'Show me how it works', de: 'Zeig mir, wie es geht' },
} satisfies Record<string, Text>;

export const mahjongFacts: Text[] = [
  {
    en: 'Four players race to finish a hand like this.',
    de: 'Vier Spieler versuchen, als Erste so eine Hand fertigzubekommen.',
  },
  {
    en: 'Each turn you draw one tile and throw one away. The chest was your last draw.',
    de: 'In jedem Zug ziehst du einen Stein und wirfst einen ab. Die Truhe war dein letzter Zug.',
  },
  {
    en: 'All your groups are three of the same, and you found them all yourself. That is very rare.',
    de: 'Alle deine Gruppen sind drei gleiche, und du hast sie alle selbst gefunden. Das ist sehr selten.',
  },
  {
    en: 'Groups can also climb like stairs: 1, 2, 3. That comes next.',
    de: 'Gruppen können auch steigen wie eine Treppe: 1, 2, 3. Das kommt als Nächstes.',
  },
];
