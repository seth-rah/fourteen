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
      de: 'Han bekommst du für Yaku und Bonus-Steine, Fu für die Form deiner Hand. Aus beidem ergeben sich deine Punkte.',
    },
    points: [
      {
        en: 'Up to 4 han, each han roughly doubles the points.',
        de: 'Bis 4 Han verdoppelt jedes weitere Han die Punkte ungefähr.',
      },
      {
        en: 'From 5 han on, fu doesn’t matter any more.',
        de: 'Ab 5 Han spielen Fu keine Rolle mehr.',
      },
      {
        en: '5 han: Mangan, 6–7: Haneman, 8–10: Baiman, 11–12: Sanbaiman, 13 or more: Yakuman.',
        de: '5 Han: Mangan, 6–7: Haneman, 8–10: Baiman, 11–12: Sanbaiman, ab 13: Yakuman.',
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
      en: 'With [[ron]], the player who discarded the winning tile pays everything. With [[tsumo]], everyone pays a share.',
      de: 'Bei [[ron]] zahlt nur, wer den Gewinnstein abgeworfen hat. Bei [[tsumo]] zahlen alle einen Teil.',
    },
    points: [
      {
        en: 'The dealer gets 1.5 times as many points for a win as a non-dealer.',
        de: 'Der Geber erhält für einen Sieg 1,5-mal so viele Punkte wie ein Nichtgeber.',
      },
      {
        en: 'If someone else wins by Tsumo, the dealer pays half of the points.',
        de: 'Gewinnt jemand anderes mit Tsumo, zahlt der Geber die Hälfte der Punkte.',
      },
      {
        en: 'Every [[honba]] gives the winner 300 extra points (200 with three players), and every [[deposit|Riichi stick]] on the table 1,000.',
        de: 'Jeder [[honba]] bringt dem Gewinner 300 Punkte zusätzlich (zu dritt 200), jeder [[deposit|Riichi-Stab]] auf dem Tisch 1.000.',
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
      de: 'Dein Ergebnis besteht aus deinen Punkten am Ende und einem Bonus für deinen Platz.',
    },
    points: [
      {
        en: 'With four players: (points − 25,000) ÷ 1,000, then +15 for first place, +5 for second, −5 for third or −15 for fourth.',
        de: 'Zu viert: (Punkte − 25.000) ÷ 1.000, dann +15 für den ersten Platz, +5 für den zweiten, −5 für den dritten oder −15 für den vierten.',
      },
      {
        en: 'With three players: (points − 35,000) ÷ 1,000, then +15 for first place, 0 for second or −15 for third.',
        de: 'Zu dritt: (Punkte − 35.000) ÷ 1.000, dann +15 für den ersten Platz, 0 für den zweiten oder −15 für den dritten.',
      },
      {
        en: 'Not coming last is often worth more than winning another hand.',
        de: 'Den letzten Platz zu vermeiden ist oft mehr wert als eine weitere gewonnene Hand.',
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
      en: 'If you can read a hand in more than one way, the most valuable reading counts.',
      de: 'Lässt sich eine Hand auf mehrere Arten aufteilen, zählt die wertvollste Aufteilung.',
    },
    points: [
      {
        en: '{112233m}{778899p}{55s} is seven pairs, but it’s also [[ryanpeikou]]. Ryanpeikou is worth more, so Ryanpeikou counts.',
        de: '{112233m}{778899p}{55s} sind sieben Paare, aber auch [[ryanpeikou]]. Gezählt wird Ryanpeikou, weil dieser Yaku mehr wert ist.',
      },
    ],
    related: ['hand-scoring', 'ryanpeikou', 'chiitoitsu'],
  },
];
