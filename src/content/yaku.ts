import type { MeldKind, WinInput } from '../engine/score';
import { parseTiles } from '../engine/tiles';
import type { TermId } from './terms';
import type { Text } from './types';
import { bonusCaptions, yakuCaptions } from './winCaptions';

export type YakuTab = 'bonus' | '1' | '2' | '3-6' | 'yakuman' | 'double-yakuman' | 'ryuukyoku';

export interface YakuEntry {
  id: TermId;
  tab: YakuTab;
  summary: Text;
  /** Han with a closed hand. Absent for bonus tiles, Yakuman and draws. */
  closedHan?: number;
  /** Han with an open hand. Absent when the yaku needs a closed hand. */
  openHan?: number;
  closedOnly?: boolean;
  example?: WinInput;
}

interface ExampleOptions extends Partial<Omit<WinInput, 'concealed' | 'melds' | 'winTile'>> {
  melds?: [MeldKind, string][];
}

const example = (
  concealed: string,
  winTile: string,
  { melds = [], ...options }: ExampleOptions = {},
): WinInput => ({
  concealed: parseTiles(concealed),
  melds: melds.map(([kind, tiles]) => ({ kind, tiles: parseTiles(tiles), calledIndex: 0 })),
  winTile: parseTiles(winTile)[0]!,
  by: 'ron',
  players: 4,
  seatWind: 1,
  roundWind: 0,
  doraIndicators: [],
  ...options,
});

const PLAIN = '123m678p99p234s57s';
const SIMPLES = '234m678p88p234s57s';
const WIN = '6s';

const bonus = (id: keyof typeof bonusCaptions, win: WinInput): YakuEntry => ({
  id,
  tab: 'bonus',
  summary: bonusCaptions[id],
  example: win,
});

type CaptionId = keyof typeof yakuCaptions;

const closedYaku = (id: CaptionId, tab: YakuTab, closedHan: number, win: WinInput): YakuEntry => ({
  id,
  tab,
  summary: yakuCaptions[id],
  closedHan,
  closedOnly: true,
  example: win,
});

const openYaku = (
  id: CaptionId,
  tab: YakuTab,
  closedHan: number,
  openHan: number,
  win: WinInput,
): YakuEntry => ({ id, tab, summary: yakuCaptions[id], closedHan, openHan, example: win });

const yakuman = (
  id: CaptionId,
  win: WinInput,
  { closedOnly = false, tab = 'yakuman' as YakuTab } = {},
): YakuEntry => ({ id, tab, summary: yakuCaptions[id], closedOnly, example: win });

const draw = (id: TermId, summary: Text): YakuEntry => ({ id, tab: 'ryuukyoku', summary });

export const yakuEntries: YakuEntry[] = [
  bonus('dora', example(SIMPLES, WIN, { doraIndicators: ['7p'] })),
  bonus('red-tiles', example('234m067p88p234s57s', WIN)),
  bonus(
    'kandora',
    example('234m678p88p57s', WIN, {
      melds: [['daiminkan', '2222s']],
      doraIndicators: ['9m', '1s'],
    }),
  ),
  bonus(
    'uradora',
    example(SIMPLES, WIN, {
      riichi: 'riichi',
      doraIndicators: ['1z'],
      uraIndicators: ['7p'],
    }),
  ),
  bonus('kita', example('345p678p88p234s57s', WIN, { players: 3, kita: 2 })),

  closedYaku('riichi', '1', 1, example(PLAIN, WIN, { riichi: 'riichi' })),
  closedYaku('ippatsu', '1', 1, example(PLAIN, WIN, { riichi: 'riichi', ippatsu: true })),
  closedYaku('menzen-tsumo', '1', 1, example(PLAIN, WIN, { by: 'tsumo' })),
  closedYaku('pinfu', '1', 1, example('123m678p99p234s67s', '8s')),
  openYaku('tanyao', '1', 1, 1, example(SIMPLES, WIN)),
  closedYaku('iipeikou', '1', 1, example('112233m678p99p57s', WIN)),
  {
    id: 'yakuhai',
    tab: '1',
    summary: {
      en: 'A triplet of dragons, of your own wind or of the prevailing wind.',
      de: 'Ein Drilling aus Drachen, deinem Platzwind oder dem Rundenwind.',
    },
    closedHan: 1,
    openHan: 1,
    example: example('123m678p99p57s', WIN, { melds: [['pon', '777z']] }),
  },
  openYaku('haitei', '1', 1, 1, example(PLAIN, WIN, { by: 'tsumo', lastTile: true })),
  openYaku('houtei', '1', 1, 1, example(PLAIN, WIN, { lastTile: true })),
  openYaku(
    'rinshan',
    '1',
    1,
    1,
    example('123m678p99p57s', WIN, { melds: [['ankan', '9999s']], by: 'tsumo', rinshan: true }),
  ),
  openYaku('chankan', '1', 1, 1, example(PLAIN, WIN, { chankan: true })),

  closedYaku('double-riichi', '2', 2, example(PLAIN, WIN, { riichi: 'double' })),
  closedYaku('chiitoitsu', '2', 2, example('1133m5577p2299s6z', '6z')),
  openYaku('sanshoku', '2', 2, 1, example('234m234p234s99m57s', WIN)),
  openYaku('ittsuu', '2', 2, 1, example('123456789p55s13m', '2m')),
  openYaku('chanta', '2', 2, 1, example('123m789p123s99s44z', '4z')),
  openYaku(
    'toitoi',
    '2',
    2,
    2,
    example('55p88s', '8s', {
      melds: [
        ['pon', '222m'],
        ['pon', '999p'],
        ['pon', '444s'],
      ],
    }),
  ),
  openYaku('sanankou', '2', 2, 2, example('222m999p444s55p67s', '8s')),
  openYaku(
    'sanshoku-doukou',
    '2',
    2,
    2,
    example('222p222s99m67s', '8s', { melds: [['pon', '222m']] }),
  ),
  openYaku(
    'sankantsu',
    '2',
    2,
    2,
    example('99m67s', '8s', {
      melds: [
        ['daiminkan', '2222m'],
        ['ankan', '9999p'],
        ['shouminkan', '4444s'],
      ],
    }),
  ),
  openYaku(
    'honroutou',
    '2',
    2,
    2,
    example('11m99s', '1m', {
      melds: [
        ['pon', '999p'],
        ['pon', '111s'],
        ['pon', '444z'],
      ],
    }),
  ),
  openYaku('shousangen', '2', 2, 2, example('123m67s555666z77z', '8s')),

  closedYaku('ryanpeikou', '3-6', 3, example('112233m778899p5s', '5s')),
  openYaku('junchan', '3-6', 3, 2, example('123m789p123s99m79s', '8s')),
  openYaku('honitsu', '3-6', 3, 2, example('123567999p88p44z', '4z')),
  openYaku('chinitsu', '3-6', 6, 5, example('222345678s99s67s', '8s')),

  yakuman('kokushi', example('19m19p19s1123456z', '7z'), { closedOnly: true }),
  yakuman('suuankou', example('222m555p777s33p99s', '9s', { by: 'tsumo' }), { closedOnly: true }),
  yakuman('daisangen', example('23m99p555666777z', '4m')),
  yakuman('shousuushii', example('67s11122233344z', '8s')),
  yakuman(
    'tsuuiisou',
    example('5556622z', '6z', {
      melds: [
        ['pon', '111z'],
        ['pon', '333z'],
      ],
    }),
  ),
  yakuman(
    'chinroutou',
    example('11m111p99s', '9s', {
      melds: [
        ['pon', '999p'],
        ['pon', '111s'],
      ],
    }),
  ),
  yakuman('ryuuiisou', example('223344666s88s66z', '6z')),
  yakuman('chuuren', example('1112234567899p', '9p'), { closedOnly: true }),
  yakuman(
    'suukantsu',
    example('5p', '5p', {
      melds: [
        ['ankan', '2222m'],
        ['daiminkan', '9999p'],
        ['shouminkan', '4444s'],
        ['ankan', '3333z'],
      ],
    }),
  ),
  yakuman('tenhou', example(PLAIN, WIN, { by: 'tsumo', firstTurn: true, seatWind: 0 }), {
    closedOnly: true,
  }),
  yakuman('chiihou', example(PLAIN, WIN, { by: 'tsumo', firstTurn: true }), { closedOnly: true }),
  {
    id: 'kazoe-yakuman',
    tab: 'yakuman',
    summary: {
      en: 'Any hand that reaches 13 han from yaku and bonus tiles.',
      de: 'Jede Hand, die mit Yaku und Bonus-Steinen auf mindestens 13 Han kommt.',
    },
    example: example('22334466778m55m', '8m', { riichi: 'riichi', doraIndicators: ['1m', '3m'] }),
  },

  yakuman('kokushi-13', example('19m19p19s1234567z', '1m'), {
    closedOnly: true,
    tab: 'double-yakuman',
  }),
  yakuman('suuankou-tanki', example('222m555p777s333p9s', '9s'), {
    closedOnly: true,
    tab: 'double-yakuman',
  }),
  yakuman('junsei-chuuren', example('1112345678999p', '5p'), {
    closedOnly: true,
    tab: 'double-yakuman',
  }),
  yakuman('daisuushii', example('99p11122233344z', '4z'), { tab: 'double-yakuman' }),

  draw('exhaustive-draw', {
    en: 'The wall is empty. The players in Tenpai share 3,000 points (2,000 with three players), and the others pay them.',
    de: 'Die Mauer ist aufgebraucht. Wer in Tenpai ist, teilt sich 3.000 Punkte (zu dritt 2.000), die von den übrigen Spielern kommen.',
  }),
  draw('nagashi-mangan', {
    en: 'The wall is empty, you only discarded terminals and honors, and nobody called any of your discards.',
    de: 'Die Mauer ist aufgebraucht, du hast nur Endsteine und Ehrensteine abgeworfen, und niemand hat einen davon gerufen.',
  }),
  draw('kyuushu-kyuuhai', {
    en: 'You have nine different terminals and honors on your first turn. You can stop the hand.',
    de: 'Du hast in deinem ersten Zug neun verschiedene Endsteine und Ehrensteine. Dann darfst du die Hand abbrechen.',
  }),
  draw('four-winds', {
    en: 'All four players discard the same wind on their first turn.',
    de: 'Alle vier werfen im ersten Zug denselben Wind ab.',
  }),
  draw('four-riichi', {
    en: 'All four players declare Riichi.',
    de: 'Alle vier haben Riichi angesagt.',
  }),
  draw('four-kans', {
    en: 'At least two different players have declared four Kans in total.',
    de: 'Mindestens zwei verschiedene Spieler haben zusammen vier Kans angesagt.',
  }),
];

export const yakuEntry = (id: TermId): YakuEntry | undefined =>
  yakuEntries.find((entry) => entry.id === id);
