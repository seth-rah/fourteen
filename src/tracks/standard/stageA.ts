import type { Stage } from '../types';

export const stageA: Stage = {
  id: 'a',
  title: { en: 'One suit, just you', de: 'Eine Farbe, nur du' },
  lessons: [
    {
      id: 'meet-pin',
      title: { en: 'Meet Pin', de: 'Das ist Pin' },
      teaches: ['pin'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'These tiles are called Pin, also dots or wheels. Count the circles: 1 to 9.',
            de: 'Diese Steine heißen Pin, auch Punkte oder Räder. Zähl die Kreise: 1 bis 9.',
          },
          tiles: ['123456789p'],
        },
        {
          type: 'pick',
          text: { en: 'Which one is 7 Pin?', de: 'Welcher Stein ist 7 Pin?' },
          options: [{ tiles: '7p' }, { tiles: '8p' }, { tiles: '6p' }],
          why: {
            en: '{7p} has a diagonal of three over a block of four.',
            de: '{7p} hat eine Schräge aus drei über einem Viererblock.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Every tile exists four times.',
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
          why: { en: 'Four copies, minus your two.', de: 'Vier Kopien, minus deine zwei.' },
        },
      ],
    },
    {
      id: 'sequences',
      title: { en: 'Sequences', de: 'Sequences' },
      teaches: ['sequence'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Three numbers in a row are a [[sequence|sequence]].',
            de: 'Drei Zahlen in Folge sind eine [[sequence|Sequence]].',
          },
          tiles: ['345p'],
        },
        {
          type: 'pick',
          text: { en: 'Which one is a sequence?', de: 'Was ist eine Sequence?' },
          options: [{ tiles: '234p' }, { tiles: '244p' }, { tiles: '246p' }],
          why: { en: '2, 3, 4: no gap, no double.', de: '2, 3, 4: keine Lücke, nichts doppelt.' },
        },
        {
          type: 'build',
          text: {
            en: 'Tap three tiles that make a sequence.',
            de: 'Tippe drei Steine an, die eine Sequence bilden.',
          },
          tiles: '1245689p',
          goal: 'sequence',
        },
        {
          type: 'say',
          text: {
            en: 'It does not wrap around. After 9 it simply ends.',
            de: 'Sie geht nicht im Kreis. Nach 9 ist einfach Schluss.',
          },
          tiles: ['89p|1p'],
        },
        {
          type: 'pick',
          text: {
            en: 'Which tile turns {78p} into a sequence?',
            de: 'Welcher Stein macht aus {78p} eine Sequence?',
          },
          options: [{ tiles: '6p' }, { tiles: '1p' }, { tiles: '7p' }],
          why: { en: '{678p}. {9p} would work too.', de: '{678p}. {9p} würde auch passen.' },
        },
      ],
    },
    {
      id: 'triplets',
      title: { en: 'Triplets', de: 'Triplets' },
      teaches: ['triplet'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Three identical tiles are a [[triplet|triplet]].',
            de: 'Drei gleiche Steine sind ein [[triplet|Triplet]].',
          },
          tiles: ['777p'],
        },
        {
          type: 'build',
          text: { en: 'Find the triplet.', de: 'Finde das Triplet.' },
          tiles: '2244468p',
          goal: 'triplet',
        },
        {
          type: 'pick',
          text: {
            en: 'A group is a sequence or a triplet. Which one is no group?',
            de: 'Eine Gruppe ist eine Sequence oder ein Triplet. Was ist keine Gruppe?',
          },
          options: [{ tiles: '557p' }, { tiles: '555p' }, { tiles: '567p' }],
          why: {
            en: '{557p} is neither three in a row nor three of a kind.',
            de: '{557p} sind weder drei in Folge noch drei gleiche.',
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
            en: 'Two identical tiles are a [[pair|pair]]. A finished hand has exactly one.',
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
            en: 'One group plus one pair is a mini hand. Which one is complete?',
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
            en: 'Each turn you discard one tile, then draw a new one. Finish one group and one pair.',
            de: 'In jedem Zug wirfst du einen Stein ab und ziehst dann einen neuen. Mach eine Gruppe und ein Paar fertig.',
          },
          setup: { size: 5, draws: 'pin' },
        },
        {
          type: 'solo',
          text: {
            en: 'Now two groups and one pair.',
            de: 'Jetzt zwei Gruppen und ein Paar.',
          },
          setup: { size: 8, draws: 'pin' },
        },
        {
          type: 'solo',
          text: {
            en: 'Three groups and one pair.',
            de: 'Drei Gruppen und ein Paar.',
          },
          setup: { size: 11, draws: 'pin' },
        },
      ],
    },
    {
      id: 'five-blocks',
      title: { en: 'Five blocks', de: 'Fünf Blöcke' },
      teaches: ['blocks'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'A full hand has 14 tiles: four groups and one pair. That makes five [[blocks|blocks]].',
            de: 'Eine ganze Hand hat 14 Steine: vier Gruppen und ein Paar. Das sind fünf [[blocks|Blöcke]].',
          },
          tiles: ['123p|456p|777p|789p|22p'],
        },
        {
          type: 'blocks',
          text: {
            en: 'Split this hand into its five blocks.',
            de: 'Teile diese Hand in ihre fünf Blöcke.',
          },
          tiles: '11223345678999p',
        },
        {
          type: 'say',
          text: {
            en: 'Two tiles can be an unfinished block. One more tile completes it.',
            de: 'Zwei Steine können ein unfertiger Block sein. Ein Stein macht ihn fertig.',
          },
          tiles: ['45p|88p'],
        },
        {
          type: 'blocks',
          text: {
            en: 'One tile is missing here. Make the blocks, then finish the last one.',
            de: 'Hier fehlt ein Stein. Bilde die Blöcke und mach dann den letzten fertig.',
          },
          tiles: '234678p55599p67p',
        },
        {
          type: 'pick',
          text: {
            en: 'You have six blocks, one too many. Which one goes?',
            de: 'Du hast sechs Blöcke, einen zu viel. Welcher geht?',
          },
          tiles: ['123p|555p|88p|67p|34p|1p9p'],
          options: [{ tiles: '1p9p' }, { tiles: '67p' }, { tiles: '123p' }],
          why: {
            en: '{1p} and {9p} do not work together. Finished and nearly finished blocks stay.',
            de: '{1p} und {9p} passen nicht zusammen. Fertige und fast fertige Blöcke bleiben.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Which unfinished block has the best chances?',
            de: 'Welcher unfertige Block hat die besten Chancen?',
          },
          options: [{ tiles: '45p' }, { tiles: '46p' }, { tiles: '12p' }],
          why: {
            en: '{45p} takes {3p} or {6p}. The others need one exact tile.',
            de: '{45p} nimmt {3p} oder {6p}. Die anderen brauchen genau einen Stein.',
          },
        },
      ],
    },
    {
      id: 'first-win',
      title: { en: 'Your first full win', de: 'Dein erster ganzer Sieg' },
      teaches: ['full-hand'],
      screens: [
        {
          type: 'solo',
          text: {
            en: 'Four groups and one pair. Take your time.',
            de: 'Vier Gruppen und ein Paar. Lass dir Zeit.',
          },
          setup: { size: 14, draws: 'pin' },
        },
        {
          type: 'say',
          text: {
            en: 'That is the heart of mahjong. Everything else builds on it.',
            de: 'Das ist der Kern von Mahjong. Alles andere baut darauf auf.',
          },
        },
      ],
    },
  ],
};
