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
    title: { en: 'Play online with people', de: 'Online mit anderen spielen' },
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
    title: { en: 'Read more', de: 'Mehr lesen' },
    credits: [
      {
        name: 'Riichi Wiki',
        url: 'https://riichi.wiki/',
        note: { en: 'Every rule in detail.', de: 'Alle Regeln im Detail (Englisch).' },
      },
    ],
  },
  {
    title: { en: 'Made with', de: 'Gebaut mit' },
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
          en: 'Distance to a finished hand, MIT licence.',
          de: 'Abstand zur fertigen Hand, MIT-Lizenz.',
        },
      },
      {
        name: 'riichi',
        url: 'https://github.com/1Computer1/riichi',
        note: {
          en: 'Second scorer by takayama-lily and 1Computer1 that checks ours, MIT licence.',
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
