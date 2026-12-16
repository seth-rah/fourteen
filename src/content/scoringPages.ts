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
      en: 'Add up the han of every [[yaku]] and every bonus tile.',
      de: 'Zähl die Han aller [[yaku]] und aller Bonus-Steine zusammen.',
    },
    facts: [
      { label: same('1–4 han'), value: { en: 'Fu decides too', de: 'Fu entscheidet mit' } },
      { label: same('5 han'), value: same('Mangan') },
      { label: same('6–7 han'), value: same('Haneman') },
      { label: same('8–10 han'), value: same('Baiman') },
      { label: same('11–12 han'), value: same('Sanbaiman') },
      { label: same('13+ han'), value: same('Yakuman') },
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
      en: 'Start at 20, add what the hand earned, then round up to the next ten.',
      de: 'Beginne bei 20, addiere, was die Hand bringt, und runde auf den nächsten Zehner auf.',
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
        label: { en: 'Middle, edge or pair wait', de: 'Wait auf Mitte, Rand oder Paar' },
        value: same('+2'),
      },
      {
        label: { en: 'Pair of dragons or your winds', de: 'Paar aus Dragons oder deinen Winds' },
        value: same('+2'),
      },
      {
        label: { en: 'Triplet {555p}: open, concealed', de: 'Triplet {555p}: offen, verdeckt' },
        value: same('+2, +4'),
      },
      {
        label: { en: 'Triplet {111z}: open, concealed', de: 'Triplet {111z}: offen, verdeckt' },
        value: same('+4, +8'),
      },
      {
        label: { en: 'Quad {5555p}: open, concealed', de: 'Quad {5555p}: offen, verdeckt' },
        value: same('+8, +16'),
      },
      {
        label: { en: 'Quad {1111z}: open, concealed', de: 'Quad {1111z}: offen, verdeckt' },
        value: same('+16, +32'),
      },
      { label: same('[[chiitoitsu]]'), value: { en: 'always 25', de: 'immer 25' } },
      {
        label: { en: 'Open hand', de: 'Offene Hand' },
        value: { en: 'at least 30', de: 'mindestens 30' },
      },
    ],
    outro: {
      en: 'Shortcut: closed Ron is usually 40, Pinfu Tsumo is 20, almost everything else is 30.',
      de: 'Faustregel: Geschlossen mit Ron meist 40, Pinfu mit Tsumo 20, fast alles andere 30.',
    },
  },
  {
    id: 'payments',
    title: { en: 'Payments', de: 'Zahlungen' },
    intro: {
      en: 'With [[ron]] one player pays. With [[tsumo]] everybody does.',
      de: 'Bei [[ron]] zahlt eine Person. Bei [[tsumo]] zahlen alle.',
    },
    facts: [
      {
        label: { en: 'Non-dealer wins by Tsumo', de: 'Non-Dealer gewinnt mit Tsumo' },
        value: { en: 'dealer pays half', de: 'Dealer zahlt die Hälfte' },
      },
      {
        label: { en: 'Dealer wins', de: 'Dealer gewinnt' },
        value: { en: '1.5 times as much', de: 'das 1,5-Fache' },
      },
      {
        label: { en: 'Each [[honba]]', de: 'Jeder [[honba]]' },
        value: { en: '+100 per paying player', de: '+100 pro zahlender Person' },
      },
      {
        label: { en: 'Each [[deposit]]', de: 'Jeder [[deposit]]' },
        value: { en: '+1,000 for the winner', de: '+1.000 für den Sieg' },
      },
    ],
    outro: {
      en: 'With Ron, the discarder covers the honba of everyone: 300 each.',
      de: 'Bei Ron zahlt die Person, die abgelegt hat, für alle: 300 pro Honba.',
    },
  },
];
