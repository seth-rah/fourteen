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
          text: { en: 'Which tile is 7 Pin?', de: 'Welcher Stein ist die 7 Pin?' },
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
            en: 'There are four copies of every tile in the game. {5p} is an example.',
            de: 'Jeder Stein ist im Spiel viermal vorhanden, zum Beispiel {5p}.',
          },
          tiles: ['5555p'],
          showsNoBlocks: true,
        },
        {
          type: 'pick',
          text: {
            en: 'You have two {3p} in your hand. How many other {3p} are there in the game?',
            de: 'Du hast zwei {3p} auf der Hand. Wie viele weitere {3p} gibt es im Spiel?',
          },
          options: [
            { label: { en: 'Two', de: 'Zwei' } },
            {
              label: { en: 'Three', de: 'Drei' },
              whyNot: {
                en: 'There would be three others if you only had a single {3p}.',
                de: 'Drei weitere gäbe es, wenn du nur einen {3p} hättest.',
              },
            },
            {
              label: { en: 'Four', de: 'Vier' },
              whyNot: {
                en: 'There are four {3p} in total, but two of them are in your hand.',
                de: 'Insgesamt gibt es vier {3p}, aber zwei davon hast du auf der Hand.',
              },
            },
          ],
          why: {
            en: 'There are four {3p} in the game and you have two of them, so there are two others.',
            de: 'Im Spiel gibt es vier {3p}. Zwei davon hast du, also gibt es noch zwei weitere.',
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
            en: 'Three numbers in a row, like 3, 4 and 5, make a [[sequence|sequence]].',
            de: 'Drei aufeinanderfolgende Zahlen wie 3, 4 und 5 bilden eine [[sequence|Sequenz]].',
          },
          tiles: ['345p'],
        },
        {
          type: 'pick',
          text: {
            en: 'Which three tiles are a sequence?',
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
            en: 'The numbers in {234p} follow each other without a gap: 2, 3, 4.',
            de: 'Die Zahlen in {234p} folgen lückenlos aufeinander: 2, 3, 4.',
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
            en: 'A sequence can’t go from 9 back to 1, so {89p} and {1p} don’t make a sequence.',
            de: 'Eine Sequenz endet spätestens bei der 9. {89p} und {1p} bilden deshalb keine Sequenz.',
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
                en: '{1p} isn’t next to 7 or 8, and a sequence can’t go from 9 back to 1.',
                de: '{1p} liegt weder neben der 7 noch neben der 8, und auf die 9 folgt keine 1.',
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
            en: 'With {6p} you get {678p}. {9p} would be right too, because it makes {789p}.',
            de: 'Mit {6p} entsteht {678p}. Auch {9p} wäre richtig, denn damit entsteht {789p}.',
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
          text: {
            en: 'Tap the three tiles that make a triplet.',
            de: 'Tippe die drei Steine an, die einen Drilling bilden.',
          },
          tiles: '2244468p',
          goal: 'triplet',
        },
        {
          type: 'pick',
          text: {
            en: 'A group is either a sequence or a triplet. Which three tiles aren’t a group?',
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
            en: '{557p} has the 5 only twice, which isn’t enough for a triplet. For a sequence, the 6 is missing.',
            de: '{557p} enthält die 5 nur zweimal, das genügt nicht für einen Drilling. Für eine Sequenz fehlt die 6.',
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
            de: 'Zwei gleiche Steine bilden ein [[pair|Paar]]. Eine vollständige Hand enthält genau ein Paar.',
          },
          tiles: ['99p'],
        },
        {
          type: 'build',
          text: {
            en: 'Tap the two tiles that make a pair.',
            de: 'Tippe die zwei Steine an, die ein Paar bilden.',
          },
          tiles: '1245589p',
          goal: 'pair',
        },
        {
          type: 'pick',
          text: {
            en: 'One group and one pair make a mini hand. Which hand is complete?',
            de: 'Eine Mini-Hand besteht aus einer Gruppe und einem Paar. Welche Hand ist vollständig?',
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
            en: 'Each turn you discard a tile and then draw a new tile. Try to finish one group and one pair.',
            de: 'In jedem Zug wirfst du einen Stein ab und ziehst einen neuen. Dein Ziel sind eine Gruppe und ein Paar.',
          },
          setup: { size: 5, draws: 'pin' },
        },
        {
          type: 'solo',
          text: {
            en: 'Build another mini hand. Keep tiles whose numbers are close to each other.',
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
