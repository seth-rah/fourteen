import type { Text } from '../../content/types';

interface Credit {
  name: string;
  url: string;
  note: Text;
}

interface CreditGroup {
  title: Text;
  credits: Credit[];
}

export const REPOSITORY = 'https://github.com/seth-rah/fourteen';

export const creditGroups: CreditGroup[] = [
  {
    title: { en: 'Play online with other people', de: 'Online mit anderen spielen' },
    credits: [
      {
        name: 'Riichi City',
        url: 'https://www.mahjong-jp.com/',
        note: { en: 'Free online mahjong.', de: 'Kostenloses Online-Mahjong.' },
      },
      {
        name: 'Mahjong Soul',
        url: 'https://mahjongsoul.yo-star.com/',
        note: { en: 'Free online mahjong.', de: 'Kostenloses Online-Mahjong.' },
      },
    ],
  },
  {
    title: { en: 'Read more', de: 'Zum Weiterlesen' },
    credits: [
      {
        name: 'Riichi Wiki',
        url: 'https://riichi.wiki/',
        note: { en: 'All the rules in detail.', de: 'Alle Regeln im Detail (Englisch).' },
      },
    ],
  },
  {
    title: { en: 'Made with', de: 'Entstanden mit' },
    credits: [
      {
        name: 'riichi-mahjong-tiles',
        url: 'https://github.com/FluffyStuff/riichi-mahjong-tiles',
        note: {
          en: 'Tile art by FluffyStuff, public domain.',
          de: 'Steine von FluffyStuff, gemeinfrei.',
        },
      },
      {
        name: 'riichi-score',
        url: 'https://github.com/cwebley/kotenho',
        note: { en: 'Yaku and fu, MIT licence.', de: 'Yaku und Fu, MIT-Lizenz.' },
      },
      {
        name: 'mahjong-tile-efficiency',
        url: 'https://github.com/garyleung142857/mahjong-tile-efficiency',
        note: {
          en: 'Works out how far a hand is from winning, MIT licence.',
          de: 'Berechnet, wie viele Steine einer Hand noch fehlen, MIT-Lizenz.',
        },
      },
      {
        name: 'riichi',
        url: 'https://github.com/1Computer1/riichi',
        note: {
          en: 'A second scorer by takayama-lily and 1Computer1 that we check ours against, MIT licence.',
          de: 'Zweiter Punkterechner von takayama-lily und 1Computer1 zur Kontrolle, MIT-Lizenz.',
        },
      },
      {
        name: 'Svelte',
        url: 'https://svelte.dev/',
        note: { en: 'App framework, MIT licence.', de: 'App-Framework, MIT-Lizenz.' },
      },
    ],
  },
];
