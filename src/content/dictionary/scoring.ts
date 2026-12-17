import type { DictionaryEntry } from './types';

export const scoringEntries: DictionaryEntry[] = [
  {
    id: 'hand-scoring',
    categories: ['scoring'],
    level: 'useful',
    topics: ['han', 'fu'],
    aliases: ['points', 'mangan', 'haneman', 'baiman', 'sanbaiman', 'yakuman', 'minipoints', 'fan'],
    summary: {
      en: 'You get han from yaku and bonus tiles, and fu from the shape of your hand. Together they decide how many points you get.',
      de: 'Han bekommst du für Yaku und Bonus-Steine, Fu für die Form deiner Hand. Zusammen ergeben sie deine Punkte.',
    },
    points: [
      {
        en: 'Each han roughly doubles the points.',
        de: 'Jedes Han verdoppelt die Punkte ungefähr.',
      },
      {
        en: 'From 5 han on, fu doesn’t matter any more.',
        de: 'Ab 5 Han spielt Fu keine Rolle mehr.',
      },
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
      en: 'With [[ron]], the player who discarded pays everything. With [[tsumo]], everyone pays a share.',
      de: 'Bei [[ron]] zahlt die Person, die abgeworfen hat, alles. Bei [[tsumo]] zahlen alle einen Teil.',
    },
    points: [
      {
        en: 'The dealer gets 1.5 times as much for a win.',
        de: 'Der Geber bekommt für einen Sieg das 1,5-Fache.',
      },
      {
        en: 'If someone else wins by Tsumo, the dealer pays half of it.',
        de: 'Gewinnt jemand anderes mit Tsumo, zahlt der Geber die Hälfte.',
      },
      {
        en: 'Every [[honba]] adds 300 (200 with three players), and every [[deposit|deposit]] adds 1,000.',
        de: 'Jeder [[honba]] bringt 300 dazu (zu dritt 200), und jeder [[deposit|Einsatz]] 1.000.',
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
      en: 'Your result is your points at the end plus a bonus for your place.',
      de: 'Dein Ergebnis sind deine Punkte am Ende plus ein Bonus für deinen Platz.',
    },
    points: [
      {
        en: 'With four players: (points − 25,000) ÷ 1,000, then +15, +5, −5 or −15.',
        de: 'Zu viert: (Punkte − 25.000) ÷ 1.000, dann +15, +5, −5 oder −15.',
      },
      {
        en: 'With three players: (points − 35,000) ÷ 1,000, then +15, 0 or −15.',
        de: 'Zu dritt: (Punkte − 35.000) ÷ 1.000, dann +15, 0 oder −15.',
      },
      {
        en: 'Not coming last is often worth more than winning another hand.',
        de: 'Nicht Letzter zu werden bringt oft mehr, als noch eine Hand zu gewinnen.',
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
      en: 'If you can read a hand in more than one way, the one that’s worth the most counts.',
      de: 'Kannst du eine Hand auf mehrere Arten lesen, zählt die, die am meisten bringt.',
    },
    points: [
      {
        en: '{112233m}{778899p}{55s} is seven pairs, but it’s also [[ryanpeikou]]. Ryanpeikou is worth more, so it counts.',
        de: '{112233m}{778899p}{55s} sind sieben Paare, aber auch [[ryanpeikou]]. Ryanpeikou bringt mehr, also zählt das.',
      },
    ],
    related: ['hand-scoring', 'ryanpeikou', 'chiitoitsu'],
  },
];
