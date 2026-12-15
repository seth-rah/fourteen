import type { DictionaryEntry } from './types';

export const scoringEntries: DictionaryEntry[] = [
  {
    id: 'hand-scoring',
    categories: ['scoring'],
    level: 'useful',
    topics: ['han', 'fu'],
    aliases: ['points', 'mangan', 'haneman', 'baiman', 'sanbaiman', 'yakuman', 'minipoints', 'fan'],
    summary: {
      en: 'Han come from yaku and bonus tiles, fu from the shape of the hand. Together they give the points.',
      de: 'Han kommen aus Yaku und Bonus-Steinen, Fu aus der Form der Hand. Zusammen ergeben sie die Punkte.',
    },
    points: [
      {
        en: 'Each han roughly doubles the points.',
        de: 'Jedes Han verdoppelt die Punkte ungefähr.',
      },
      { en: 'From 5 han, fu no longer matters.', de: 'Ab 5 Han spielt Fu keine Rolle mehr.' },
      {
        en: '5 Mangan, 6–7 Haneman, 8–10 Baiman, 11–12 Sanbaiman, 13+ Yakuman.',
        de: '5 Mangan, 6–7 Haneman, 8–10 Baiman, 11–12 Sanbaiman, 13+ Yakuman.',
      },
    ],
    related: ['point-payments', 'high-score-rule', 'yaku'],
  },
  {
    id: 'point-payments',
    categories: ['scoring'],
    level: 'useful',
    aliases: ['who pays', 'payment'],
    summary: {
      en: '[[ron]]: the discarder pays everything. [[tsumo]]: everyone pays a share.',
      de: '[[ron]]: Wer abgelegt hat, zahlt alles. [[tsumo]]: Alle zahlen einen Teil.',
    },
    points: [
      { en: 'The dealer wins 1.5 times as much.', de: 'Der Dealer gewinnt das 1,5-Fache.' },
      {
        en: 'On someone else’s Tsumo the dealer pays half.',
        de: 'Bei fremdem Tsumo zahlt der Dealer die Hälfte.',
      },
      {
        en: 'Each [[honba]] adds 300, each [[deposit]] 1,000.',
        de: 'Jeder [[honba]] bringt 300 dazu, jeder [[deposit]] 1.000.',
      },
    ],
    related: ['hand-scoring', 'dealer-non-dealer', 'honba'],
  },
  {
    id: 'match-result',
    categories: ['scoring'],
    level: 'useful',
    aliases: ['uma', 'oka', 'placement', 'final score', 'ranking'],
    summary: {
      en: 'Your final points plus a bonus for your place decide the result.',
      de: 'Deine Endpunkte plus ein Bonus für deinen Platz ergeben das Ergebnis.',
    },
    points: [
      {
        en: 'Here: (points − 25,000) ÷ 1,000, then +15, +5, −5 or −15.',
        de: 'Hier: (Punkte − 25.000) ÷ 1.000, dann +15, +5, −5 oder −15.',
      },
      {
        en: 'Avoiding last place is often worth more than one more win.',
        de: 'Nicht Letzter zu werden ist oft mehr wert als ein weiterer Sieg.',
      },
    ],
    related: ['match-length', 'tobi', 'statistics'],
  },
  {
    id: 'high-score-rule',
    categories: ['scoring'],
    level: 'advanced',
    aliases: ['takame', 'best reading'],
    summary: {
      en: 'If a hand can be read in several ways, the most valuable reading counts.',
      de: 'Lässt sich eine Hand unterschiedlich lesen, zählt die wertvollste Lesart.',
    },
    points: [
      {
        en: '{112233m}{778899p}{55s} is seven pairs, but also [[ryanpeikou]]. Ryanpeikou counts.',
        de: '{112233m}{778899p}{55s} sind sieben Paare, aber auch [[ryanpeikou]]. Ryanpeikou zählt.',
      },
    ],
    related: ['hand-scoring', 'ryanpeikou', 'chiitoitsu'],
  },
];
