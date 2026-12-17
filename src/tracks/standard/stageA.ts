import type { Stage } from '../types';

export const stageA: Stage = {
  id: 'a',
  title: { en: 'The basics: sets and pairs', de: 'Grundlagen: Gruppen und Paare' },
  goal: {
    en: 'Learn which tiles go together and finish a few small hands.',
    de: 'Lerne, welche Steine zusammengehören, und mach ein paar kleine Hände fertig.',
  },
  lessons: [
    {
      id: 'meet-pin',
      title: { en: 'The Pin tiles', de: 'Die Pin-Steine' },
      teaches: ['pin'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'These tiles are called Pin, or dots. The number of circles is the number of the tile, from 1 to 9.',
            de: 'Diese Steine heißen Pin, manche sagen auch Kreise. Die Anzahl der Kreise ist die Zahl des Steins, von 1 bis 9.',
          },
          tiles: ['123456789p'],
        },
        {
          type: 'pick',
          text: { en: 'Which one is 7 Pin?', de: 'Welcher Stein ist 7 Pin?' },
          options: [{ tiles: '7p' }, { tiles: '8p' }, { tiles: '6p' }],
          why: {
            en: '{7p} has three circles in a diagonal above a block of four.',
            de: 'Bei {7p} liegen drei Kreise schräg über einem Viererblock.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'There are four of every tile.',
            de: 'Jeden Stein gibt es viermal.',
          },
          tiles: ['5555p'],
        },
        {
          type: 'pick',
          text: {
            en: 'You hold two {3p}. How many are left?',
            de: 'Du hast zwei {3p}. Wie viele gibt es noch?',
          },
          options: [
            { label: { en: 'Two', de: 'Zwei' } },
            { label: { en: 'Three', de: 'Drei' } },
            { label: { en: 'Four', de: 'Vier' } },
          ],
          why: {
            en: 'There are four in the game, and you have two of them.',
            de: 'Es gibt vier davon, und zwei hast du.',
          },
        },
      ],
    },
    {
      id: 'sequences',
      title: { en: 'Sequences', de: 'Sequenzen' },
      teaches: ['sequence'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Three numbers in a row make a [[sequence|sequence]].',
            de: 'Drei Zahlen hintereinander sind eine [[sequence|Sequenz]].',
          },
          tiles: ['345p'],
        },
        {
          type: 'pick',
          text: { en: 'Which of these is a sequence?', de: 'Was davon ist eine Sequenz?' },
          options: [{ tiles: '234p' }, { tiles: '244p' }, { tiles: '246p' }],
          why: { en: '2, 3, 4, with no gap in between.', de: '2, 3, 4, ohne Lücke dazwischen.' },
        },
        {
          type: 'build',
          text: {
            en: 'Tap three tiles that make a sequence.',
            de: 'Tippe drei Steine an, die eine Sequenz bilden.',
          },
          tiles: '1245689p',
          goal: 'sequence',
        },
        {
          type: 'say',
          text: {
            en: 'A sequence can’t go from 9 back to 1.',
            de: 'Nach der 9 geht es nicht mit der 1 weiter.',
          },
          tiles: ['89p|1p'],
        },
        {
          type: 'pick',
          text: {
            en: 'Which tile turns {78p} into a sequence?',
            de: 'Welcher Stein macht aus {78p} eine Sequenz?',
          },
          options: [{ tiles: '6p' }, { tiles: '1p' }, { tiles: '7p' }],
          why: {
            en: 'With {6p} you get {678p}. {9p} would work too.',
            de: 'Mit {6p} hast du {678p}. {9p} würde auch passen.',
          },
        },
      ],
    },
    {
      id: 'triplets',
      title: { en: 'Triplets', de: 'Drillinge' },
      teaches: ['triplet'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Three of the same tile are a [[triplet|triplet]].',
            de: 'Drei gleiche Steine sind ein [[triplet|Drilling]].',
          },
          tiles: ['777p'],
        },
        {
          type: 'build',
          text: { en: 'Find the triplet.', de: 'Finde den Drilling.' },
          tiles: '2244468p',
          goal: 'triplet',
        },
        {
          type: 'pick',
          text: {
            en: 'A group is either a sequence or a triplet. Which of these is neither?',
            de: 'Eine Gruppe ist eine Sequenz oder ein Drilling. Was davon ist keins von beiden?',
          },
          options: [{ tiles: '557p' }, { tiles: '555p' }, { tiles: '567p' }],
          why: {
            en: '{557p} has two of the same and one that doesn’t fit.',
            de: '{557p} sind zwei gleiche und einer, der nicht dazu passt.',
          },
        },
      ],
    },
    {
      id: 'pair',
      title: { en: 'The pair', de: 'Das Paar' },
      teaches: ['pair'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Two of the same tile are a [[pair|pair]]. A finished hand has exactly one pair.',
            de: 'Zwei gleiche Steine sind ein [[pair|Paar]]. Eine fertige Hand hat genau eins.',
          },
          tiles: ['99p'],
        },
        {
          type: 'build',
          text: { en: 'Find the pair.', de: 'Finde das Paar.' },
          tiles: '1245589p',
          goal: 'pair',
        },
        {
          type: 'pick',
          text: {
            en: 'One group and one pair make a mini hand. Which one is complete?',
            de: 'Eine Gruppe und ein Paar sind eine Mini-Hand. Welche ist fertig?',
          },
          options: [{ tiles: '12388p' }, { tiles: '12378p' }, { tiles: '13588p' }],
          why: {
            en: '{123p} is the group, {88p} is the pair.',
            de: '{123p} ist die Gruppe, {88p} ist das Paar.',
          },
        },
      ],
    },
    {
      id: 'mini-hands',
      title: { en: 'Mini hands', de: 'Mini-Hände' },
      teaches: ['draw-discard'],
      screens: [
        {
          type: 'solo',
          text: {
            en: 'Each turn you discard one tile and then draw a new one. Try to finish one group and one pair.',
            de: 'In jedem Zug wirfst du einen Stein ab und ziehst dann einen neuen. Sammle eine Gruppe und ein Paar.',
          },
          setup: { size: 5, draws: 'pin' },
        },
        {
          type: 'solo',
          text: {
            en: 'One more. Keep tiles that are close to each other.',
            de: 'Und noch einmal. Behalte Steine, die nah beieinander liegen.',
          },
          setup: { size: 5, draws: 'pin' },
        },
        {
          type: 'solo',
          text: {
            en: 'This time you need two groups and one pair.',
            de: 'Diesmal brauchst du zwei Gruppen und ein Paar.',
          },
          setup: { size: 8, draws: 'pin' },
        },
      ],
    },
  ],
};
