import type { Text } from '../../content/types';

interface Credit {
  name: string;
  url?: string;
  note: Text;
}

interface CreditGroup {
  title: Text;
  credits: Credit[];
}

export const REPOSITORY = 'https://github.com/seth-rah/fourteen';

export const creditGroups: CreditGroup[] = [
  {
    title: { en: 'Inspired by', de: 'Inspiriert von' },
    credits: [
      {
        name: 'Riichi City',
        note: { en: 'A mahjong app.', de: 'Eine Mahjong-App.' },
      },
      {
        name: 'Mahjong Soul',
        note: { en: 'A mahjong app.', de: 'Eine Mahjong-App.' },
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
        note: {
          en: 'Works out yaku and fu, MIT licence.',
          de: 'Berechnet Yaku und Fu, MIT-Lizenz.',
        },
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
          en: 'A second scoring program by takayama-lily and 1Computer1, used to check the points in this app, MIT licence.',
          de: 'Ein zweiter Punkterechner von takayama-lily und 1Computer1, mit dem die Punkte dieser App überprüft werden, MIT-Lizenz.',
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
