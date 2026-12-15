import type { YakuListing, YakuName } from 'riichi-score';
import type { TermId } from '../content/terms';
import type { Text } from '../content/types';
import { yakuCaptions, yakuhaiCaptions, type Badge } from '../content/winCaptions';
import type { WinResult } from '../engine/score';
import {
  compareCodes,
  isHonor,
  isTerminal,
  isTerminalOrHonor,
  isWind,
  rankOf,
  suitOf,
  TILE_TYPES,
  typeOf,
  type TileCode,
  type TileType,
} from '../engine/tiles';
import { refsToBlocks, refsWhere, type Block, type SplitHand, type TileRef } from './blocks';

export type CrossedOut =
  { kind: 'action'; action: 'Chi' | 'Pon' | 'Ron' } | { kind: 'tiles'; tiles: TileCode[] };

export interface WinStep {
  term: TermId;
  han: number;
  /** 1 for a Yakuman, 2 for a Double Yakuman, 0 for everything else. */
  yakuman: number;
  isYaku: boolean;
  caption: Text;
  highlight: TileRef[];
  crossed: CrossedOut[];
  /** The earning tiles lined up so that the pattern is obvious. */
  rows?: TileCode[][];
  badge?: Badge;
  indicator?: TileCode;
}

type CaptionId = keyof typeof yakuCaptions & TermId;

type Visual = Partial<Pick<WinStep, 'highlight' | 'crossed' | 'rows' | 'badge'>>;

const actions = (...names: ('Chi' | 'Pon' | 'Ron')[]): CrossedOut[] =>
  names.map((action) => ({ kind: 'action', action }));

const CLOSED_ONLY = actions('Chi', 'Pon');

const crossedTypes = (isAllowed: (type: TileType) => boolean): CrossedOut[] => {
  const suits = Map.groupBy(
    TILE_TYPES.filter((type) => !isAllowed(type)),
    suitOf,
  );
  return [...suits.values()].map((tiles) => ({ kind: 'tiles', tiles }));
};

const GHOST_TRIPLET: CrossedOut = { kind: 'tiles', tiles: ['5p', '5p', '5p'] };
const GHOST_SEQUENCE: CrossedOut = { kind: 'tiles', tiles: ['4p', '5p', '6p'] };
const GHOST_VALUE_PAIR: CrossedOut = { kind: 'tiles', tiles: ['7z', '7z'] };

const GREEN_TYPES: TileType[] = ['2s', '3s', '4s', '6s', '8s', '6z'];

const isDragon = (type: TileType): boolean => isHonor(type) && !isWind(type);
const isSet = ({ kind }: Block): boolean => kind === 'triplet' || kind === 'quad';
const typeOfBlock = (block: Block): TileType => typeOf(block.tiles[0]!);
const lowestType = (block: Block): TileType => block.tiles.map(typeOf).sort(compareCodes)[0]!;
const sorted = (tiles: TileCode[]): TileCode[] => [...tiles].sort(compareCodes);
const rowsOf = (blocks: Block[]): TileCode[][] => blocks.map(({ tiles }) => sorted(tiles));

const highlightBlocks = (all: Block[], chosen: Block[]): TileRef[] =>
  refsToBlocks(all, (block) => chosen.includes(block));

/** Pairs up equal sequences. */
function twinSequences(blocks: Block[]): Block[] {
  const sequences = blocks.filter(({ kind }) => kind === 'sequence');
  return [...Map.groupBy(sequences, lowestType).values()].flatMap((same) =>
    same.slice(0, same.length - (same.length % 2)),
  );
}

/** One block per suit that shares the same numbers. */
function matchingAcrossSuits(blocks: Block[], isCandidate: (block: Block) => boolean): Block[] {
  const candidates = blocks.filter((block) => isCandidate(block) && !isHonor(typeOfBlock(block)));
  const byRank = Map.groupBy(candidates, (block) => rankOf(lowestType(block)));
  for (const same of byRank.values()) {
    const onePerSuit = new Map(same.map((block) => [suitOf(typeOfBlock(block)), block]));
    if (onePerSuit.size === 3) return [...onePerSuit.values()];
  }
  return [];
}

function straight(blocks: Block[]): Block[] {
  const sequences = blocks.filter(({ kind }) => kind === 'sequence');
  for (const suit of ['m', 'p', 's']) {
    const parts = [1, 4, 7].map((rank) =>
      sequences.find((block) => lowestType(block) === `${rank}${suit}`),
    );
    if (parts.every((part) => part !== undefined)) return parts;
  }
  return [];
}

function visualFor(term: CaptionId, hand: SplitHand): Visual {
  const { blocks, winning } = hand;
  const all = refsWhere(blocks, () => true);
  const winningTile = [winning];
  const tilesOf = (matches: (type: TileType) => boolean) =>
    refsWhere(blocks, (tile) => matches(typeOf(tile)));
  const setsOf = (matches: (block: Block) => boolean) => refsToBlocks(blocks, matches);

  switch (term) {
    case 'riichi':
    case 'double-riichi':
      return { highlight: all, crossed: CLOSED_ONLY, badge: 'riichi-stick' };
    case 'ippatsu':
      return { highlight: winningTile, crossed: CLOSED_ONLY, badge: 'one-turn' };
    case 'menzen-tsumo':
      return {
        highlight: winningTile,
        crossed: actions('Chi', 'Pon', 'Ron'),
        badge: 'own-draw',
      };
    case 'pinfu':
      return {
        highlight: setsOf(({ kind }) => kind === 'sequence'),
        crossed: [GHOST_TRIPLET, GHOST_VALUE_PAIR, ...CLOSED_ONLY],
      };
    case 'tanyao':
      return { highlight: all, crossed: crossedTypes((type) => !isTerminalOrHonor(type)) };
    case 'iipeikou':
    case 'ryanpeikou': {
      const twins = twinSequences(blocks);
      return {
        highlight: highlightBlocks(blocks, twins),
        rows: rowsOf(twins),
        crossed: CLOSED_ONLY,
      };
    }
    case 'sanshoku': {
      const chosen = matchingAcrossSuits(blocks, ({ kind }) => kind === 'sequence');
      return { highlight: highlightBlocks(blocks, chosen), rows: rowsOf(chosen) };
    }
    case 'sanshoku-doukou': {
      const chosen = matchingAcrossSuits(blocks, isSet);
      return { highlight: highlightBlocks(blocks, chosen), rows: rowsOf(chosen) };
    }
    case 'ittsuu': {
      const chosen = straight(blocks);
      return { highlight: highlightBlocks(blocks, chosen), rows: [rowsOf(chosen).flat()] };
    }
    case 'chanta':
      return { highlight: tilesOf(isTerminalOrHonor) };
    case 'junchan':
      return { highlight: tilesOf(isTerminal), crossed: crossedTypes((type) => !isHonor(type)) };
    case 'honroutou':
      return { highlight: all, crossed: crossedTypes(isTerminalOrHonor) };
    case 'toitoi':
      return { highlight: setsOf(isSet), crossed: [GHOST_SEQUENCE] };
    case 'sanankou':
    case 'suuankou':
    case 'suuankou-tanki':
      return {
        highlight: setsOf((block) => isSet(block) && block.concealed),
        crossed: actions('Pon'),
        badge: 'concealed',
      };
    case 'sankantsu':
    case 'suukantsu':
      return { highlight: setsOf(({ kind }) => kind === 'quad') };
    case 'shousangen':
    case 'daisangen':
      return { highlight: tilesOf(isDragon) };
    case 'shousuushii':
    case 'daisuushii':
      return { highlight: tilesOf(isWind) };
    case 'honitsu':
    case 'chinitsu':
    case 'chuuren':
    case 'junsei-chuuren': {
      const suit = blocks.map((block) => suitOf(typeOfBlock(block))).find((own) => own !== 'z')!;
      const honorsAllowed = term === 'honitsu';
      const crossed = crossedTypes(
        (type) => suitOf(type) === suit || (honorsAllowed && isHonor(type)),
      );
      const isNineGates = term === 'chuuren' || term === 'junsei-chuuren';
      const rows = isNineGates ? [nineGatesFirst(blocks.flatMap(({ tiles }) => tiles))] : undefined;
      return { highlight: all, crossed, rows };
    }
    case 'chiitoitsu':
      return { highlight: all };
    case 'kokushi':
    case 'kokushi-13':
      return { highlight: all, crossed: crossedTypes(isTerminalOrHonor) };
    case 'tsuuiisou':
      return { highlight: all, crossed: crossedTypes(isHonor) };
    case 'chinroutou':
      return { highlight: all, crossed: crossedTypes(isTerminal) };
    case 'ryuuiisou':
      return { highlight: all, crossed: crossedTypes((type) => GREEN_TYPES.includes(type)) };
    case 'haitei':
    case 'houtei':
      return { highlight: winningTile, badge: 'last-tile' };
    case 'rinshan':
      return { highlight: winningTile, badge: 'dead-wall' };
    case 'chankan':
      return { highlight: winningTile, badge: 'robbed-kan' };
    case 'tenhou':
    case 'chiihou':
      return { highlight: all, badge: 'first-turn' };
  }
}

/** 1112345678999 in order, with the extra tile moved to the end. */
function nineGatesFirst(tiles: TileCode[]): TileCode[] {
  const ordered = sorted(tiles);
  const needed = (type: TileType) => (isTerminal(type) ? 3 : 1);
  const extra = ordered.findLast(
    (tile) =>
      ordered.filter((other) => typeOf(other) === typeOf(tile)).length > needed(typeOf(tile)),
  )!;
  const base = [...ordered];
  base.splice(base.lastIndexOf(extra), 1);
  return [...base, extra];
}

const TERM_OF_YAKU: Partial<Record<YakuName, CaptionId>> = {
  'kokushi-musou': 'kokushi',
  'rinshan-kaihou': 'rinshan',
  iipeiko: 'iipeikou',
  'chuuren-poutou': 'chuuren',
};

const TERM_OF_DOUBLE_YAKUMAN: Partial<Record<YakuName, CaptionId>> = {
  'kokushi-musou': 'kokushi-13',
  suuankou: 'suuankou-tanki',
  'chuuren-poutou': 'junsei-chuuren',
};

const isCaptionId = (name: string): name is CaptionId => Object.hasOwn(yakuCaptions, name);
const isYakuhai = (name: string): name is keyof typeof yakuhaiCaptions =>
  Object.hasOwn(yakuhaiCaptions, name);

function yakumanCount({ limit }: YakuListing): number {
  if (!limit) return 0;
  return limit === 'yakuman' ? 1 : 2;
}

const DRAGON_OF: Record<'haku' | 'hatsu' | 'chun', TileType> = {
  haku: '5z',
  hatsu: '6z',
  chun: '7z',
};

function yakuhaiType(name: keyof typeof yakuhaiCaptions, { input }: WinResult): TileType {
  if (name === 'round-wind') return `${input.roundWind + 1}z` as TileType;
  if (name === 'seat-wind') return `${input.seatWind + 1}z` as TileType;
  return DRAGON_OF[name];
}

export function yakuStep(listing: YakuListing, result: WinResult, hand: SplitHand): WinStep {
  const { name, han } = listing;
  const yakuman = yakumanCount(listing);
  if (isYakuhai(name)) {
    const type = yakuhaiType(name, result);
    return {
      term: 'yakuhai',
      han,
      yakuman,
      isYaku: true,
      caption: yakuhaiCaptions[name],
      highlight: refsWhere(hand.blocks, (tile) => typeOf(tile) === type),
      crossed: [],
    };
  }
  const doubled = yakuman === 2 ? TERM_OF_DOUBLE_YAKUMAN[name] : undefined;
  const term = doubled ?? TERM_OF_YAKU[name] ?? name;
  if (!isCaptionId(term)) throw new Error(`No explanation for ${name}`);
  return {
    term,
    han,
    yakuman,
    isYaku: true,
    caption: yakuCaptions[term],
    highlight: [],
    crossed: [],
    ...visualFor(term, hand),
  };
}
