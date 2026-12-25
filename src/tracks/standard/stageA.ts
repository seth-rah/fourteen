import type { Stage } from '../types';

export const stageA: Stage = {
  id: 'a',
  title: { en: 'The basics: sets and pairs', de: 'Grundlagen: Gruppen und Paare' },
  goal: {
    en: 'Learn which tiles go together and finish a few small hands.',
    de: 'Lerne, welche Steine zusammengehören, und vervollständige deine ersten kleinen Hände.',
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
            de: 'Diese Steine heißen Pin. Die Anzahl der Kreise gibt ihren Wert an, von 1 bis 9.',
          },
          tiles: ['123456789p'],
          showsNoBlocks: true,
        },
        {
          type: 'pick',
          text: { en: 'Which one is 7 Pin?', de: 'Welcher Stein ist die 7 Pin?' },
          options: [
            { tiles: '7p' },
            {
              tiles: '8p',
              whyNot: {
                en: '{8p} is 8 Pin, with two full columns of four.',
                de: '{8p} ist die 8 Pin. Sie besteht aus zwei Spalten mit je vier Kreisen.',
              },
            },
            {
              tiles: '6p',
              whyNot: {
                en: '{6p} is 6 Pin, with two circles on top and four below.',
                de: '{6p} ist die 6 Pin. Oben liegen zwei Kreise, unten vier.',
              },
            },
          ],
          why: {
            en: '{7p} has three circles in a diagonal and four more below.',
            de: '{7p} zeigt oben drei schräg angeordnete Kreise und darunter vier weitere.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'There are four of every tile.',
            de: 'Jeder Stein ist viermal vorhanden.',
          },
          tiles: ['5555p'],
          showsNoBlocks: true,
        },
        {
          type: 'pick',
          text: {
            en: 'You hold two {3p}. How many are left?',
            de: 'Du hast zwei {3p} auf der Hand. Wie viele sind noch übrig?',
          },
          options: [
            { label: { en: 'Two', de: 'Zwei' } },
            {
              label: { en: 'Three', de: 'Drei' },
              whyNot: {
                en: 'Three would be left if you only held one.',
                de: 'Drei wären übrig, wenn du nur einen davon hättest.',
              },
            },
            {
              label: { en: 'Four', de: 'Vier' },
              whyNot: {
                en: 'Four is the total, and that includes the two you hold.',
                de: 'Vier sind es insgesamt, deine beiden mitgezählt.',
              },
            },
          ],
          why: {
            en: 'There are four in the game, and you have two of them.',
            de: 'Von vier Steinen hast du zwei, also bleiben zwei übrig.',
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
            de: 'Drei aufeinanderfolgende Zahlen bilden eine [[sequence|Sequenz]].',
          },
          tiles: ['345p'],
        },
        {
          type: 'pick',
          text: {
            en: 'Which of these is a sequence?',
            de: 'Welche drei Steine bilden eine Sequenz?',
          },
          options: [
            { tiles: '234p' },
            {
              tiles: '244p',
              whyNot: {
                en: '{244p} has the 4 twice, and the 3 is missing.',
                de: 'In {244p} kommt die 4 doppelt vor, und die 3 fehlt.',
              },
            },
            {
              tiles: '246p',
              whyNot: {
                en: '{246p} has gaps, because the 3 and the 5 are missing.',
                de: '{246p} hat Lücken, denn die 3 und die 5 fehlen.',
              },
            },
          ],
          why: {
            en: '2, 3 and 4 follow each other without a gap.',
            de: '2, 3 und 4 folgen lückenlos aufeinander.',
          },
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
            de: 'Eine Sequenz endet spätestens bei der 9. Danach folgt nicht wieder die 1.',
          },
          tiles: ['89p|1p'],
        },
        {
          type: 'pick',
          text: {
            en: 'Which tile turns {78p} into a sequence?',
            de: 'Welcher Stein ergänzt {78p} zu einer Sequenz?',
          },
          options: [
            { tiles: '6p' },
            {
              tiles: '1p',
              whyNot: {
                en: '{1p} isn’t next to 7 or 8, and a sequence stops at 9.',
                de: '{1p} liegt weder neben der 7 noch neben der 8, und nach der 9 ist Schluss.',
              },
            },
            {
              tiles: '7p',
              whyNot: {
                en: 'With {7p} you’d have the 7 twice and still no third number.',
                de: 'Mit {7p} hättest du die 7 doppelt, aber immer noch keine dritte Zahl.',
              },
            },
          ],
          why: {
            en: 'With {6p} you get {678p}. {9p} would work too.',
            de: 'Mit {6p} entsteht {678p}. Auch {9p} wäre richtig.',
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
            de: 'Drei gleiche Steine bilden einen [[triplet|Drilling]].',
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
            de: 'Eine Gruppe ist entweder eine Sequenz oder ein Drilling. Welche drei Steine sind keine Gruppe?',
          },
          options: [
            { tiles: '557p' },
            {
              tiles: '555p',
              whyNot: {
                en: '{555p} is three of the same tile, so it’s a triplet.',
                de: '{555p} besteht aus drei gleichen Steinen und ist damit ein Drilling.',
              },
            },
            {
              tiles: '567p',
              whyNot: {
                en: '{567p} is three numbers in a row, so it’s a sequence.',
                de: '{567p} besteht aus drei aufeinanderfolgenden Zahlen und ist damit eine Sequenz.',
              },
            },
          ],
          why: {
            en: '{557p} has the 5 twice and a 7 that doesn’t go with it.',
            de: '{557p} enthält die 5 nur zweimal, und für eine Sequenz fehlt die 6.',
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
            de: 'Zwei gleiche Steine bilden ein [[pair|Paar]]. Eine vollständige Hand enthält genau eines.',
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
            de: 'Eine Mini-Hand besteht aus einer Gruppe und einem Paar. Welche ist vollständig?',
          },
          options: [
            { tiles: '12388p' },
            {
              tiles: '12378p',
              whyNot: {
                en: '{123p} is a group, but {7p} and {8p} aren’t a pair.',
                de: '{123p} ist eine Gruppe, aber {7p} und {8p} sind kein Paar.',
              },
            },
            {
              tiles: '13588p',
              whyNot: {
                en: '{88p} is a pair, but {135p} isn’t a group.',
                de: '{88p} ist ein Paar, aber {135p} ist keine Gruppe.',
              },
            },
          ],
          why: {
            en: '{123p} is the group, {88p} is the pair.',
            de: '{123p} ist die Gruppe, {88p} das Paar.',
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
            de: 'In jedem Zug wirfst du einen Stein ab und ziehst einen neuen. Dein Ziel sind eine Gruppe und ein Paar.',
          },
          setup: { size: 5, draws: 'pin' },
        },
        {
          type: 'solo',
          text: {
            en: 'One more. Keep tiles that are close to each other.',
            de: 'Spiele noch eine Mini-Hand. Behalte Steine, deren Zahlen nah beieinander liegen.',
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
