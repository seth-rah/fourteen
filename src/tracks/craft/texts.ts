import type { Text } from '../../content/types';

export const craftTexts = {
  title: { en: 'Can you survive the first night?', de: 'Überlebst du die erste Nacht?' },
  task: {
    en: 'It is getting dark. Craft bread, a bed and a stone pickaxe.',
    de: 'Es wird dunkel. Stell Brot, ein Bett und eine Steinspitzhacke her.',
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
  kit: { en: 'Your kit', de: 'Deine Ausrüstung' },
  stickMissing: {
    en: 'You are one stick short. Something is in the chest.',
    de: 'Dir fehlt ein Stock. In der Truhe liegt etwas.',
  },
  openChest: { en: 'Open the chest', de: 'Truhe öffnen' },
  stickFound: {
    en: 'A single stick. Exactly what you need.',
    de: 'Ein einzelner Stock. Genau, was du brauchst.',
  },
  ready: {
    en: 'Food, bed, pickaxe. You used exactly 14 items.',
    de: 'Essen, Bett, Spitzhacke. Du hast genau 14 Gegenstände benutzt.',
  },
  sleep: { en: 'Go to sleep', de: 'Schlafen gehen' },
  revealTitle: { en: 'That was mahjong.', de: 'Das war Mahjong.' },
  revealText: {
    en: 'Your 14 items are a winning hand, and one of the rarest there is.',
    de: 'Deine 14 Gegenstände sind eine Gewinnhand, und zwar eine der seltensten.',
  },
  showMe: { en: 'Show me how it works', de: 'Zeig mir, wie es geht' },
  notOfficial: {
    en: 'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
    de: 'Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden.',
  },
} satisfies Record<string, Text>;
