import type { Stage } from '../types';

export const stageC: Stage = {
  id: 'c',
  title: { en: 'Yaku: what you need to win', de: 'Yaku: Was du zum Gewinnen brauchst' },
  goal: {
    en: 'A finished hand isn’t enough to win. It also needs one of these patterns.',
    de: 'Eine fertige Hand reicht noch nicht zum Gewinnen. Sie braucht auch eins dieser Muster.',
  },
  lessons: [
    {
      id: 'no-yaku',
      title: { en: 'Why you need a yaku', de: 'Warum du einen Yaku brauchst' },
      teaches: ['needs-yaku'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'You can’t win with just any five blocks. Your hand also needs a [[yaku]], which is a pattern that counts.',
            de: 'Mit fünf beliebigen Blöcken kannst du noch nicht gewinnen. Deine Hand braucht auch einen [[yaku]], also ein Muster, das zählt.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'This hand has the yaku Tanyao, because it only uses 2 to 8.',
            de: 'Diese Hand hat den Yaku Tanyao, weil sie nur aus 2 bis 8 besteht.',
          },
          tiles: ['234m|567p|345s|678s|55p'],
        },
        {
          type: 'say',
          text: {
            en: 'Every yaku gives you some [[han]]. The more han you have, the more points you get.',
            de: 'Jeder Yaku bringt dir [[han]]. Je mehr Han du hast, desto mehr Punkte bekommst du.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Your hand is complete but has no yaku. What happens?',
            de: 'Deine Hand ist fertig, hat aber keinen Yaku. Was passiert?',
          },
          options: [
            { label: { en: 'You can’t win with it', de: 'Du kannst damit nicht gewinnen' } },
            {
              label: {
                en: 'You win, but only get a few points',
                de: 'Du gewinnst, bekommst aber nur wenige Punkte',
              },
            },
            { label: { en: 'You draw two tiles', de: 'Du ziehst zwei Steine' } },
          ],
          why: {
            en: 'Without a yaku you’re not allowed to win.',
            de: 'Ohne Yaku darfst du nicht gewinnen.',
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
            en: 'For [[tanyao]] your hand can only have numbers from 2 to 8. No 1, no 9 and no honors.',
            de: 'Für [[tanyao]] darf deine Hand nur Zahlen von 2 bis 8 haben. Keine 1, keine 9 und keine Ehrensteine.',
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
            en: 'With even one {9p} or one honor it isn’t Tanyao any more.',
            de: 'Schon mit einer einzigen {9p} oder einem Ehrenstein ist es kein Tanyao mehr.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Win with Tanyao. Throw away every 1, 9 and honor.',
            de: 'Gewinne mit Tanyao. Wirf jede 1, jede 9 und jeden Ehrenstein ab.',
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
            en: 'A triplet of any dragon is already a yaku. It’s called [[yakuhai]].',
            de: 'Ein Drilling aus einem Drachen ist schon ein Yaku. Er heißt [[yakuhai]].',
          },
          tiles: ['555z|666z|777z'],
        },
        {
          type: 'say',
          text: {
            en: 'It works with winds too, but only with [[seat-wind|your own]] and with the wind of the [[prevailing-wind|round]].',
            de: 'Mit Winden geht das auch, aber nur mit [[seat-wind|deinem eigenen]] und mit dem der [[prevailing-wind|Runde]].',
          },
          tiles: ['111z'],
        },
        {
          type: 'pick',
          text: {
            en: 'You are South, and it’s the East round. Which triplet isn’t a yaku?',
            de: 'Du bist Süd, und es ist die Ostrunde. Welcher Drilling ist kein Yaku?',
          },
          options: [{ tiles: '444z' }, { tiles: '222z' }, { tiles: '111z' }],
          why: {
            en: 'North isn’t your wind, and it isn’t the wind of the round either.',
            de: 'Nord ist nicht dein Wind und auch nicht der Wind der Runde.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'You already have two Green Dragons. Keep them and win with them.',
            de: 'Du hast schon zwei grüne Drachen. Behalte sie und gewinne damit.',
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
            en: 'So far you’ve drawn every tile yourself. That’s called a [[closed-hand|closed hand]].',
            de: 'Bisher hast du jeden Stein selbst gezogen. Das nennt man eine [[closed-hand|geschlossene Hand]].',
          },
        },
        {
          type: 'say',
          text: {
            en: 'If your hand is closed and only one tile is missing, you can declare [[riichi]]. That’s a yaku any closed hand can have.',
            de: 'Ist deine Hand geschlossen und fehlt nur noch ein Stein, kannst du [[riichi]] erklären. Das ist ein Yaku, der mit jeder geschlossenen Hand geht.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'It costs 1,000 points, and you can’t change your hand any more. From then on you discard whatever you draw.',
            de: 'Das kostet 1.000 Punkte, und du kannst deine Hand nicht mehr ändern. Ab dann wirfst du alles ab, was du ziehst.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Play until only one tile is missing. Then turn on Riichi and discard.',
            de: 'Spiel, bis nur noch ein Stein fehlt. Schalte dann Riichi ein und wirf ab.',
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
            en: 'If your hand is closed and you draw the last tile yourself, you get [[menzen-tsumo]]. It’s worth 1 han.',
            de: 'Ist deine Hand geschlossen und ziehst du den letzten Stein selbst, bekommst du [[menzen-tsumo]]. Das bringt 1 Han.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'For [[pinfu]] you need four sequences, a pair that isn’t worth anything and a two-sided wait.',
            de: 'Für [[pinfu]] brauchst du vier Sequenzen, ein Paar ohne Wert und beidseitiges Warten.',
          },
          tiles: ['123m|456p|789p|22s|67s'],
        },
        {
          type: 'pick',
          text: { en: 'Which hand could be Pinfu?', de: 'Welche Hand kann Pinfu sein?' },
          options: [
            { tiles: '123m456p678s99m34s' },
            { tiles: '123m456p888s99m34s' },
            { tiles: '123m456p678s77z34s' },
          ],
          why: {
            en: 'With a triplet or a pair of dragons it isn’t Pinfu any more.',
            de: 'Mit einem Drilling oder einem Paar aus Drachen ist es kein Pinfu mehr.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Build only sequences and declare Riichi. That way you get several yaku at once.',
            de: 'Baue nur Sequenzen und erkläre Riichi. So bekommst du mehrere Yaku auf einmal.',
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
