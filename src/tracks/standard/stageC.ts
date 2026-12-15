import type { Stage } from '../types';

export const stageC: Stage = {
  id: 'c',
  title: { en: 'Why a hand counts', de: 'Warum eine Hand zählt' },
  lessons: [
    {
      id: 'no-yaku',
      title: { en: 'No yaku, no win', de: 'Kein Yaku, kein Sieg' },
      teaches: ['needs-yaku'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Five blocks are not enough. Your hand also needs a [[yaku]], a pattern that counts.',
            de: 'Fünf Blöcke reichen nicht. Deine Hand braucht auch einen [[yaku]], ein Muster, das zählt.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'This one has a yaku called Tanyao: only 2 to 8.',
            de: 'Diese hier hat den Yaku Tanyao: nur 2 bis 8.',
          },
          tiles: ['234m|567p|345s|678s|55p'],
        },
        {
          type: 'say',
          text: {
            en: 'Yaku are worth [[han]]. More han, more points.',
            de: 'Yaku bringen [[han]]. Mehr Han, mehr Punkte.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Your hand is complete but has no yaku. What happens?',
            de: 'Deine Hand ist fertig, hat aber keinen Yaku. Was passiert?',
          },
          options: [
            { label: { en: 'You cannot win with it', de: 'Du kannst damit nicht gewinnen' } },
            {
              label: {
                en: 'You win, but for few points',
                de: 'Du gewinnst, aber mit wenig Punkten',
              },
            },
            { label: { en: 'You draw two tiles', de: 'Du ziehst zwei Steine' } },
          ],
          why: {
            en: 'Without a yaku the game does not let you win.',
            de: 'Ohne Yaku lässt dich das Spiel nicht gewinnen.',
          },
        },
      ],
    },
    {
      id: 'tanyao',
      title: { en: 'Tanyao', de: 'Tanyao' },
      teaches: ['tanyao'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[tanyao]]: only the numbers 2 to 8. No 1, no 9, no honors.',
            de: '[[tanyao]]: nur die Zahlen 2 bis 8. Keine 1, keine 9, keine Honors.',
          },
          tiles: ['234m|678m|345p|666s|88p'],
        },
        {
          type: 'pick',
          text: { en: 'Which hand is Tanyao?', de: 'Welche Hand ist Tanyao?' },
          options: [
            { tiles: '345m678p444s22p' },
            { tiles: '345m789p444s22p' },
            { tiles: '345m678p444s22z' },
          ],
          why: {
            en: 'One {9p} or one honor is enough to ruin it.',
            de: 'Eine {9p} oder ein Honor reicht, und es ist keins mehr.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Win with Tanyao. Get rid of every 1, 9 and honor.',
            de: 'Gewinne mit Tanyao. Wirf jede 1, 9 und jeden Honor ab.',
          },
          setup: { size: 14, draws: 'simples', hand: '19m1p34567p678s7z', goal: 'tanyao' },
          explainWin: true,
        },
      ],
    },
    {
      id: 'yakuhai',
      title: { en: 'Yakuhai', de: 'Yakuhai' },
      teaches: ['yakuhai'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[yakuhai]]: a triplet of any dragon. That alone is a yaku.',
            de: '[[yakuhai]]: ein Triplet aus einem Dragon. Das allein ist ein Yaku.',
          },
          tiles: ['555z|666z|777z'],
        },
        {
          type: 'say',
          text: {
            en: 'Winds count too, but only [[seat-wind|your own]] and the one of the [[prevailing-wind|round]].',
            de: 'Winds zählen auch, aber nur [[seat-wind|dein eigener]] und der der [[prevailing-wind|Runde]].',
          },
          tiles: ['111z'],
        },
        {
          type: 'pick',
          text: {
            en: 'You sit South in the East round. Which triplet is no yaku?',
            de: 'Du bist South in der East-Runde. Welches Triplet ist kein Yaku?',
          },
          options: [{ tiles: '444z' }, { tiles: '222z' }, { tiles: '111z' }],
          why: {
            en: 'North is neither your wind nor the round’s.',
            de: 'North ist weder dein Wind noch der der Runde.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'You already have two Green Dragons. Keep them and win.',
            de: 'Du hast schon zwei Green Dragons. Behalte sie und gewinne.',
          },
          setup: {
            size: 14,
            hand: '1123m45p789p68s66z',
            firstDraws: '3z6z',
            goal: 'yakuhai',
          },
          explainWin: true,
        },
      ],
    },
    {
      id: 'riichi',
      title: { en: 'Riichi', de: 'Riichi' },
      teaches: ['riichi'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'So far you drew every tile yourself. That is a [[closed-hand|closed hand]].',
            de: 'Bisher hast du jeden Stein selbst gezogen. Das ist eine [[closed-hand|geschlossene Hand]].',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Closed and one tile away? Declare [[riichi]], a yaku for any hand.',
            de: 'Geschlossen, und ein Stein fehlt? Erkläre [[riichi]], ein Yaku für jede Hand.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'The price: 1,000 points, and your hand is locked. From then on you discard whatever you draw.',
            de: 'Der Preis: 1.000 Punkte, und deine Hand ist fest. Ab dann wirfst du ab, was du ziehst.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Get one tile away, turn on Riichi, then discard.',
            de: 'Bring die Hand auf einen Stein, schalte Riichi ein und wirf dann ab.',
          },
          setup: { size: 14, hand: '123m456p79s34s22z9p', firstDraws: '8s', riichiAllowed: true },
          explainWin: true,
        },
      ],
    },
    {
      id: 'pinfu',
      title: { en: 'Menzen Tsumo and Pinfu', de: 'Menzen Tsumo und Pinfu' },
      teaches: ['pinfu'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[menzen-tsumo]]: a closed hand, finished with a tile you drew yourself. 1 han.',
            de: '[[menzen-tsumo]]: eine geschlossene Hand, vollendet mit einem selbst gezogenen Stein. 1 Han.',
          },
        },
        {
          type: 'say',
          text: {
            en: '[[pinfu]]: four sequences, a pair that is worth nothing, and a two-sided wait.',
            de: '[[pinfu]]: vier Sequences, ein Paar ohne Wert und ein beidseitiger Wait.',
          },
          tiles: ['123m|456p|789p|22s|67s'],
        },
        {
          type: 'pick',
          text: { en: 'Which one can be Pinfu?', de: 'Was kann Pinfu sein?' },
          options: [
            { tiles: '123m456p678s99m34s' },
            { tiles: '123m456p888s99m34s' },
            { tiles: '123m456p678s77z34s' },
          ],
          why: {
            en: 'A triplet or a pair of dragons breaks it.',
            de: 'Ein Triplet oder ein Paar aus Dragons macht es kaputt.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Build sequences only, declare Riichi and collect several yaku at once.',
            de: 'Baue nur Sequences, erkläre Riichi und sammle mehrere Yaku auf einmal.',
          },
          setup: {
            size: 14,
            hand: '234m567m34p678s5s1z',
            firstDraws: '5s9m5p',
            riichiAllowed: true,
          },
          explainWin: true,
        },
      ],
    },
  ],
};
