import { inHan } from './units';
import type { Text } from './types';

interface ScoringPage {
  id: string;
  title: Text;
  intro: Text;
  facts: { label: Text; value: Text }[];
  outro?: Text;
}

const same = (text: string): Text => ({ en: text, de: text });

export const scoringPages: ScoringPage[] = [
  {
    id: 'han',
    title: same('Han'),
    intro: {
      en: 'Add up the han of all your [[yaku]] and all your bonus tiles.',
      de: 'Zähle die Han deiner [[yaku]] und Bonus-Steine zusammen.',
    },
    facts: [
      { label: inHan('1–4'), value: { en: 'Fu counts too', de: 'Fu zählen mit' } },
      { label: inHan(5), value: same('Mangan') },
      { label: inHan('6–7'), value: same('Haneman') },
      { label: inHan('8–10'), value: same('Baiman') },
      { label: inHan('11–12'), value: same('Sanbaiman') },
      { label: inHan('13+'), value: same('Yakuman') },
    ],
    outro: {
      en: 'Below 5 han, each extra han doubles the points.',
      de: 'Unter 5 Han verdoppelt jedes weitere Han die Punkte.',
    },
  },
  {
    id: 'fu',
    title: same('Fu'),
    intro: {
      en: 'Start at 20 fu and add the fu for everything in this list that your hand has. Then round up to the next ten.',
      de: 'Beginne bei 20 Fu und addiere die Fu für alles aus dieser Liste, was auf deine Hand zutrifft. Runde die Summe auf den nächsten Zehner auf.',
    },
    facts: [
      {
        label: { en: 'Closed hand with [[ron]]', de: 'Geschlossene Hand mit [[ron]]' },
        value: same('+10'),
      },
      {
        label: { en: '[[tsumo]], except with [[pinfu]]', de: '[[tsumo]], außer mit [[pinfu]]' },
        value: same('+2'),
      },
      {
        label: {
          en: 'Waiting for a gap, an edge or the pair',
          de: 'Warten auf eine Lücke, am Rand oder auf das Paar',
        },
        value: same('+2'),
      },
      {
        label: {
          en: 'Pair of dragons, your wind or the round wind',
          de: 'Paar aus Drachen, deinem Platzwind oder dem Rundenwind',
        },
        value: same('+2'),
      },
      {
        label: {
          en: 'Triplet of 2 to 8, like {555p}: open / concealed',
          de: 'Drilling aus Mittelsteinen wie {555p}: offen / verdeckt',
        },
        value: same('+2 / +4'),
      },
      {
        label: {
          en: 'Triplet of 1, 9 or honors, like {111z}: open / concealed',
          de: 'Drilling aus Endsteinen oder Ehrensteinen wie {111z}: offen / verdeckt',
        },
        value: same('+4 / +8'),
      },
      {
        label: {
          en: 'Quad of 2 to 8, like {5555p}: open / concealed',
          de: 'Vierling aus Mittelsteinen wie {5555p}: offen / verdeckt',
        },
        value: same('+8 / +16'),
      },
      {
        label: {
          en: 'Quad of 1, 9 or honors, like {1111z}: open / concealed',
          de: 'Vierling aus Endsteinen oder Ehrensteinen wie {1111z}: offen / verdeckt',
        },
        value: same('+16 / +32'),
      },
      { label: same('[[chiitoitsu]]'), value: { en: 'always 25', de: 'immer 25' } },
      {
        label: { en: '[[open-hand|Open hand]]', de: '[[open-hand|Offene Hand]]' },
        value: { en: 'at least 30', de: 'mindestens 30' },
      },
    ],
    outro: {
      en: 'A quick rule: Ron with a closed hand usually gives 40 fu, Pinfu with Tsumo gives 20 fu, and almost every other hand gives 30 fu.',
      de: 'Faustregel: Ron mit geschlossener Hand ergibt meist 40 Fu, Pinfu mit Tsumo 20 Fu und fast jede andere Hand 30 Fu.',
    },
  },
  {
    id: 'payments',
    title: { en: 'Payments', de: 'Zahlungen' },
    intro: {
      en: 'With [[ron]], one player pays everything. With [[tsumo]], everybody pays.',
      de: 'Bei [[ron]] zahlt nur, wer den Stein abgeworfen hat. Bei [[tsumo]] zahlen alle.',
    },
    facts: [
      {
        label: { en: 'Non-dealer wins by Tsumo', de: 'Nichtgeber gewinnt mit Tsumo' },
        value: {
          en: 'the dealer pays half of the points',
          de: 'Geber zahlt die Hälfte der Punkte',
        },
      },
      {
        label: { en: 'Dealer wins', de: 'Geber gewinnt' },
        value: {
          en: '1.5 times the points of a non-dealer',
          de: 'das 1,5-Fache eines Nichtgebers',
        },
      },
      {
        label: { en: 'Each [[honba]]', de: 'Jeder [[honba]]' },
        value: { en: '+100 per paying player', de: '+100 pro zahlender Person' },
      },
      {
        label: { en: 'Each [[deposit]]', de: 'Jeder [[deposit]]' },
        value: { en: '+1,000 for the winner', de: '+1.000 für den Gewinner' },
      },
    ],
    outro: {
      en: 'With Ron, the player who discarded pays the honba for everyone. That’s 300 points per honba, or 200 with three players.',
      de: 'Bei Ron zahlt die abwerfende Person die Honba für alle. Das sind 300 Punkte pro Honba, zu dritt 200.',
    },
  },
];
