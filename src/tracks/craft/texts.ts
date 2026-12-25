import type { Text } from '../../content/types';

export const craftTexts = {
  title: { en: 'Can you survive the first night?', de: 'Überlebst du die erste Nacht?' },
  task: {
    en: 'It’s getting dark. Craft bread, a bed, sticks and a stone pickaxe.',
    de: 'Es wird dunkel. Stelle Brot, ein Bett, Stöcke und eine Steinspitzhacke her.',
  },
  grid: { en: 'Crafting grid', de: 'Werkbank' },
  inventory: { en: 'Inventory', de: 'Inventar' },
  cell: { en: 'Row {row}, column {column}', de: 'Reihe {row}, Spalte {column}' },
  empty: { en: 'empty', de: 'leer' },
  craft: { en: 'Craft', de: 'Herstellen' },
  pickItem: {
    en: 'Tap an item, then a square. Tap a filled square to take the item back.',
    de: 'Tippe zuerst einen Gegenstand und dann ein Feld an. Tippst du ein belegtes Feld an, nimmst du den Gegenstand zurück.',
  },
  nothing: { en: 'That doesn’t make anything.', de: 'Daraus lässt sich nichts herstellen.' },
  wrongWood: {
    en: 'The shape is right, but it’s the wrong wood. Oak is for the bed, bamboo for the sticks.',
    de: 'Die Form stimmt, aber es ist das falsche Holz. Für das Bett brauchst du Eiche, für die Stöcke Bambus.',
  },
  kit: { en: 'Your kit', de: 'Deine Ausrüstung' },
  bambooMissing: {
    en: 'You’re one bamboo plank short. There’s something in the chest.',
    de: 'Dir fehlt noch ein Bambusbrett. Sieh in der Truhe nach.',
  },
  openChest: { en: 'Open the chest', de: 'Truhe öffnen' },
  bambooFound: {
    en: 'It’s a bamboo plank, just the one you needed.',
    de: 'Ein Bambusbrett, genau das hat noch gefehlt.',
  },
  ready: {
    en: 'You have food, a bed and a pickaxe, made from exactly 14 items.',
    de: 'Du hast Nahrung, ein Bett und eine Spitzhacke. Dafür hast du genau 14 Gegenstände gebraucht.',
  },
  sleep: { en: 'Go to sleep', de: 'Schlafen gehen' },
  revealTitle: { en: 'That was mahjong.', de: 'Das war Mahjong.' },
  group: { en: 'group', de: 'Gruppe' },
  pair: { en: 'pair', de: 'Paar' },
  skip: { en: 'Skip', de: 'Überspringen' },
  complete: {
    en: 'You have four groups and one pair. That’s a finished mahjong hand.',
    de: 'Du hast vier Gruppen und ein Paar. Das ist eine vollständige Mahjong-Hand.',
  },
  gathered: { en: 'What you gathered', de: 'Was du gesammelt hast' },
  again: { en: 'Watch again', de: 'Noch einmal ansehen' },
  points: { en: 'How many points is that?', de: 'Wie viele Punkte sind das?' },
  showMe: { en: 'Show me how it works', de: 'Zeig mir, wie es geht' },
} satisfies Record<string, Text>;

export const mahjongFacts: Text[] = [
  {
    en: 'Four players each try to be the first to finish a hand like this.',
    de: 'Vier Spieler versuchen, als Erste eine solche Hand zu vervollständigen.',
  },
  {
    en: 'Each turn you draw one tile and throw one away. Opening the chest was your last draw.',
    de: 'In jedem Zug ziehst du einen Stein und wirfst einen ab. Das Öffnen der Truhe war dein letzter Zug.',
  },
  {
    en: 'All your groups are three of the same, and you found all of them yourself. That’s very rare.',
    de: 'Jede deiner Gruppen besteht aus drei gleichen Steinen, und du hast sie alle selbst gefunden. Das kommt sehr selten vor.',
  },
  {
    en: 'A group can also go up like stairs: 1, 2, 3. You’ll learn that next.',
    de: 'Eine Gruppe kann auch wie eine Treppe ansteigen: 1, 2, 3. Das lernst du als Nächstes.',
  },
];
