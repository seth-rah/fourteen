import type { Stage } from '../types';

export const stageB: Stage = {
  id: 'b',
  title: { en: 'All tiles, just you', de: 'Alle Steine, nur du' },
  lessons: [
    {
      id: 'sou-and-man',
      title: { en: 'Sou and Man', de: 'Sou und Man' },
      teaches: ['all-suits'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Sou is bamboo. Count the sticks, only the 1 is a bird.',
            de: 'Sou ist Bambus. Zähl die Stäbe, nur die 1 ist ein Vogel.',
          },
          tiles: ['123456789s'],
        },
        {
          type: 'say',
          text: {
            en: 'Man shows its number at the top. Below is always the same red character.',
            de: 'Man zeigt seine Zahl oben. Darunter steht immer dasselbe rote Zeichen.',
          },
          tiles: ['123456789m'],
        },
        {
          type: 'pick',
          text: { en: 'Which one is a sequence?', de: 'Was ist eine Sequence?' },
          options: [{ tiles: '567s' }, { tiles: '5s6p7m' }, { tiles: '557s' }],
          why: {
            en: 'All three tiles must be from the same suit.',
            de: 'Alle drei Steine müssen dieselbe Farbe haben.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Two groups and a pair, now with all three suits.',
            de: 'Zwei Gruppen und ein Paar, jetzt mit allen drei Farben.',
          },
          setup: { size: 8, draws: 'numbers' },
        },
      ],
    },
    {
      id: 'reading-tiles',
      title: { en: 'Reading tiles without marks', de: 'Steine ohne Zeichen lesen' },
      teaches: ['reading'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Real tiles have no number in the corner. {4m} looks like a window, {6m} like a hat on two legs.',
            de: 'Echte Steine haben keine Zahl in der Ecke. {4m} sieht aus wie ein Fenster, {6m} wie ein Hut auf zwei Beinen.',
          },
        },
        {
          type: 'pick',
          marks: false,
          text: { en: 'Which one is 6 Man?', de: 'Welcher Stein ist 6 Man?' },
          options: [{ tiles: '6m' }, { tiles: '8m' }, { tiles: '4m' }],
          why: { en: 'A hat on two legs.', de: 'Ein Hut auf zwei Beinen.' },
        },
        {
          type: 'pick',
          marks: false,
          text: { en: 'Which one is 7 Man?', de: 'Welcher Stein ist 7 Man?' },
          options: [{ tiles: '7m' }, { tiles: '9m' }, { tiles: '5m' }],
          why: { en: 'A 7 turned upside down.', de: 'Eine 7, die auf dem Kopf steht.' },
        },
        {
          type: 'pick',
          marks: false,
          text: { en: 'Which one is 8 Sou?', de: 'Welcher Stein ist 8 Sou?' },
          options: [{ tiles: '8s' }, { tiles: '7s' }, { tiles: '6s' }],
          why: { en: 'An M standing on a W.', de: 'Ein M, das auf einem W steht.' },
        },
        {
          type: 'say',
          text: {
            en: 'All pictures are in the dictionary under [[reading-tiles]]. You can turn the marks off in the settings.',
            de: 'Alle Bilder stehen im Wörterbuch unter [[reading-tiles]]. In den Einstellungen kannst du die Zeichen ausschalten.',
          },
        },
      ],
    },
    {
      id: 'simples-terminals',
      title: { en: 'Simples and terminals', de: 'Simples und Terminals' },
      teaches: ['simples'],
      screens: [
        {
          type: 'say',
          text: {
            en: '2 to 8 are [[simple-tiles|simples]]. 1 and 9 are [[terminal-tiles|terminals]].',
            de: '2 bis 8 sind [[simple-tiles|Simples]]. 1 und 9 sind [[terminal-tiles|Terminals]].',
          },
          tiles: ['1p|2345678p|9p'],
        },
        {
          type: 'pick',
          text: {
            en: 'Which tile fits into the most sequences?',
            de: 'Welcher Stein passt in die meisten Sequences?',
          },
          options: [{ tiles: '5s' }, { tiles: '9s' }, { tiles: '2s' }],
          why: {
            en: '{5s} fits {345s}, {456s} and {567s}. {9s} only fits {789s}.',
            de: '{5s} passt in {345s}, {456s} und {567s}. {9s} nur in {789s}.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'All three stand alone. Which one do you discard first?',
            de: 'Alle drei stehen allein. Welchen wirfst du zuerst ab?',
          },
          options: [{ tiles: '1m' }, { tiles: '6p' }, { tiles: '4s' }],
          why: {
            en: 'A lone terminal is the hardest to use.',
            de: 'Ein einzelner Terminal ist am schwersten zu verwenden.',
          },
        },
      ],
    },
    {
      id: 'winds-dragons',
      title: { en: 'Winds and dragons', de: 'Winds und Dragons' },
      teaches: ['honors'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'The [[wind-tiles|winds]]: East, South, West, North.',
            de: 'Die [[wind-tiles|Winds]]: East, South, West, North.',
          },
          tiles: ['1234z'],
        },
        {
          type: 'say',
          text: {
            en: 'The [[dragon-tiles|dragons]]: White, Green, Red. White is simply blank.',
            de: 'Die [[dragon-tiles|Dragons]]: White, Green, Red. White ist einfach leer.',
          },
          tiles: ['567z'],
        },
        {
          type: 'say',
          text: {
            en: 'Together they are the [[honor-tiles|honors]]. They never form a sequence, only pairs and triplets.',
            de: 'Zusammen sind sie die [[honor-tiles|Honors]]. Sie bilden nie eine Sequence, nur Paare und Triplets.',
          },
          tiles: ['222z|77z'],
        },
        {
          type: 'pick',
          text: { en: 'Which one is a group?', de: 'Was ist eine Gruppe?' },
          options: [{ tiles: '666z' }, { tiles: '567z' }, { tiles: '123z' }],
          why: {
            en: 'Honors only work as identical tiles.',
            de: 'Honors gehen nur mit gleichen Steinen.',
          },
        },
      ],
    },
    {
      id: 'tenpai-waits',
      title: { en: 'One tile away', de: 'Ein Stein fehlt' },
      teaches: ['waits'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'If one tile is missing, you are in [[tenpai]]. The tiles you need are your wait.',
            de: 'Fehlt nur noch ein Stein, bist du in [[tenpai]]. Die Steine, die du brauchst, sind dein Wait.',
          },
          tiles: ['123m|777p|234s|99m|45p'],
        },
        {
          type: 'pick',
          text: { en: 'What completes this hand?', de: 'Was macht diese Hand fertig?' },
          tiles: ['123m|777p|234s|99m|45p'],
          options: [{ tiles: '36p' }, { tiles: '45p' }, { tiles: '6p' }],
          why: {
            en: '{345p} or {456p}. Both ends work.',
            de: '{345p} oder {456p}. Beide Enden gehen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Which shape has the most winning tiles?',
            de: 'Welche Form hat die meisten Gewinnsteine?',
          },
          options: [{ tiles: '67s' }, { tiles: '68s' }, { tiles: '89s' }],
          why: {
            en: '{67s} waits for {5s} and {8s}: 8 tiles. The others wait for only 4.',
            de: '{67s} wartet auf {5s} und {8s}: 8 Steine. Die anderen nur auf 4.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'A full hand with every tile in the game.',
            de: 'Eine ganze Hand mit allen Steinen im Spiel.',
          },
          setup: { size: 14, draws: 'all' },
        },
      ],
    },
  ],
};
