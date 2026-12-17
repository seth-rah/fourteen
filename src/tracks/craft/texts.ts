import type { Text } from '../../content/types';

export const craftTexts = {
  title: { en: 'Can you survive the first night?', de: 'Überlebst du die erste Nacht?' },
  task: {
    en: 'It’s getting dark. Craft bread, a bed, sticks and a stone pickaxe.',
    de: 'Es wird dunkel. Stell Brot, ein Bett, Stöcke und eine Steinspitzhacke her.',
  },
  grid: { en: 'Crafting grid', de: 'Werkbank' },
  inventory: { en: 'Inventory', de: 'Inventar' },
  cell: { en: 'Row {row}, column {column}', de: 'Reihe {row}, Spalte {column}' },
  empty: { en: 'empty', de: 'leer' },
  craft: { en: 'Craft', de: 'Herstellen' },
  pickItem: {
    en: 'Tap an item, then a square. Tap a filled square to take the item back.',
    de: 'Tippe einen Gegenstand an, dann ein Feld. Tippe ein volles Feld an, um ihn zurückzunehmen.',
  },
  nothing: { en: 'That doesn’t make anything.', de: 'Daraus wird nichts.' },
  wrongWood: {
    en: 'The shape is right, but it’s the wrong wood. Oak is for the bed, bamboo for the sticks.',
    de: 'Die Form stimmt, aber das Holz ist falsch. Eiche ist fürs Bett, Bambus für die Stöcke.',
  },
  kit: { en: 'Your kit', de: 'Deine Ausrüstung' },
  bambooMissing: {
    en: 'You’re one bamboo plank short. There’s something in the chest.',
    de: 'Dir fehlt noch ein Bambusbrett. In der Truhe liegt etwas.',
  },
  openChest: { en: 'Open the chest', de: 'Truhe öffnen' },
  bambooFound: {
    en: 'It’s a bamboo plank, just the one you needed.',
    de: 'Ein Bambusbrett, genau das hat dir gefehlt.',
  },
  ready: {
    en: 'You have food, a bed and a pickaxe, made from exactly 14 items.',
    de: 'Du hast Essen, ein Bett und eine Spitzhacke, gemacht aus genau 14 Gegenständen.',
  },
  sleep: { en: 'Go to sleep', de: 'Schlafen gehen' },
  revealTitle: { en: 'That was mahjong.', de: 'Das war Mahjong.' },
  group: { en: 'group', de: 'Gruppe' },
  pair: { en: 'pair', de: 'Paar' },
  skip: { en: 'Skip', de: 'Überspringen' },
  complete: {
    en: 'You have four groups and one pair. That’s a finished mahjong hand.',
    de: 'Du hast vier Gruppen und ein Paar. Das ist eine fertige Mahjong-Hand.',
  },
  gathered: { en: 'What you gathered', de: 'Was du gesammelt hast' },
  again: { en: 'Watch again', de: 'Noch einmal ansehen' },
  points: { en: 'How many points is that?', de: 'Wie viele Punkte sind das?' },
  showMe: { en: 'Show me how it works', de: 'Zeig mir, wie es geht' },
} satisfies Record<string, Text>;

export const mahjongFacts: Text[] = [
  {
    en: 'Four players each try to be the first to finish a hand like this.',
    de: 'Vier Spieler versuchen, als Erste so eine Hand fertigzubekommen.',
  },
  {
    en: 'Each turn you draw one tile and throw one away. Opening the chest was your last draw.',
    de: 'In jedem Zug ziehst du einen Stein und wirfst einen ab. Mit der Truhe hast du den letzten gezogen.',
  },
  {
    en: 'All your groups are three of the same, and you found all of them yourself. That’s very rare.',
    de: 'Alle deine Gruppen sind drei gleiche, und du hast sie alle selbst gefunden. Das kommt sehr selten vor.',
  },
  {
    en: 'A group can also go up like stairs: 1, 2, 3. You’ll learn that next.',
    de: 'Eine Gruppe kann auch ansteigen wie eine Treppe: 1, 2, 3. Das lernst du als Nächstes.',
  },
];
