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
    en: 'Tap an item, then a square of the crafting grid. Tap a filled square to take its item back.',
    de: 'Tippe zuerst einen Gegenstand und dann ein Feld der Werkbank an. Tippst du ein belegtes Feld an, nimmst du den Gegenstand zurück.',
  },
  nothing: {
    en: 'Items placed like this don’t make anything.',
    de: 'So angeordnet lässt sich aus diesen Gegenständen nichts herstellen.',
  },
  wrongWood: {
    en: 'The shape is right, but the wood is wrong. The bed needs oak planks, and the sticks need bamboo planks.',
    de: 'Die Form stimmt, aber es ist das falsche Holz. Für das Bett brauchst du Eiche, für die Stöcke Bambus.',
  },
  kit: { en: 'Your kit', de: 'Deine Ausrüstung' },
  bambooMissing: {
    en: 'You still need one more bamboo plank. Look in the chest.',
    de: 'Dir fehlt noch ein Bambusbrett. Sieh in der Truhe nach.',
  },
  openChest: { en: 'Open the chest', de: 'Truhe öffnen' },
  bambooFound: {
    en: 'There was a bamboo plank in the chest, exactly what you needed.',
    de: 'In der Truhe war ein Bambusbrett, genau das hat noch gefehlt.',
  },
  ready: {
    en: 'You have food, a bed and a pickaxe, made from exactly 14 items.',
    de: 'Du hast Nahrung, ein Bett und eine Spitzhacke. Dafür hast du genau 14 Gegenstände gebraucht.',
  },
  sleep: { en: 'Go to sleep', de: 'Schlafen gehen' },
  revealTitle: {
    en: 'GET PRANKED LOSER, YOU JUST PLAYED MAHJONG',
    de: 'REINGELEGT, DU LOSER! DU HAST GERADE MAHJONG GESPIELT',
  },
  group: { en: 'group', de: 'Gruppe' },
  pair: { en: 'pair', de: 'Paar' },
  skip: { en: 'Skip', de: 'Überspringen' },
  complete: {
    en: 'You have four groups and one pair. That’s a finished mahjong hand.',
    de: 'Du hast vier Gruppen und ein Paar. Das ist eine vollständige Mahjong-Hand.',
  },
  gathered: { en: 'What you gathered', de: 'Was du gesammelt hast' },
  again: { en: 'Watch again', de: 'Noch einmal ansehen' },
  points: { en: 'How many points is this hand worth?', de: 'Wie viele Punkte bringt diese Hand?' },
  showMe: { en: 'Show me how mahjong works', de: 'Zeig mir, wie Mahjong funktioniert' },
} satisfies Record<string, Text>;

export const mahjongFacts: Text[] = [
  {
    en: 'Four players each try to be the first to finish a hand like this.',
    de: 'Vier Spieler versuchen, als Erste eine solche Hand zu vervollständigen.',
  },
  {
    en: 'Each turn you draw a tile and discard a tile. Opening the chest was your last draw.',
    de: 'In jedem Zug ziehst du einen Stein und wirfst einen Stein ab. Das Öffnen der Truhe war dein letzter Zug.',
  },
  {
    en: 'Each of your groups has three of the same tile, and you found every tile yourself. A hand like that is very rare.',
    de: 'Jede deiner Gruppen besteht aus drei gleichen Steinen, und du hast jeden Stein selbst gefunden. Eine solche Hand ist sehr selten.',
  },
  {
    en: 'A group can also be three numbers that go up like stairs: 1, 2, 3. You’ll learn about these groups next.',
    de: 'Eine Gruppe kann auch aus drei Zahlen bestehen, die wie eine Treppe ansteigen: 1, 2, 3. Solche Gruppen lernst du als Nächstes kennen.',
  },
];
