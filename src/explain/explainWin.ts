import type { FuReason } from 'riichi-score';
import type { TermId } from '../content/terms';
import type { Text } from '../content/types';
import { bonusCaptions, fuCaptions } from '../content/winCaptions';
import type { WinResult } from '../engine/score';
import { doraFor, isRedFive, isTerminalOrHonor, typeOf, type TileCode } from '../engine/tiles';
import { refsWhere, splitHand, type Block, type SplitHand } from './blocks';
import { yakuStep, type WinStep } from './yakuSteps';

export interface FuChip {
  fu: number;
  label: Text;
  /** The block that earned it; absent when the whole hand did. */
  block?: number;
}

export interface Explanation extends SplitHand {
  steps: WinStep[];
  fuChips: FuChip[];
  /** Fu before rounding up to the next ten. */
  rawFu: number;
  fuRounding: 'exact' | 'up' | 'open-minimum';
}

const TEN = 10;

/** An open hand without any extra fu is lifted from 20 to 30. */
function fuRounding({ fu, reading: { rawFu } }: WinResult): Explanation['fuRounding'] {
  if (rawFu === fu) return 'exact';
  return fu - rawFu < TEN ? 'up' : 'open-minimum';
}

type BonusId = keyof typeof bonusCaptions;

const bonusStep = (term: BonusId, han: number, details: Partial<WinStep> = {}): WinStep => ({
  term,
  han,
  yakuman: 0,
  isYaku: false,
  caption: bonusCaptions[term],
  highlight: [],
  crossed: [],
  ...details,
});

function bonusSteps({ input, dora }: WinResult, { blocks }: SplitHand): WinStep[] {
  const pointedAtBy = (term: BonusId, indicator: TileCode): WinStep => {
    const type = doraFor(indicator, input.players);
    const highlight = refsWhere(blocks, (tile) => typeOf(tile) === type);
    const setAside = type === '4z' ? (input.kita ?? 0) : 0;
    return bonusStep(term, highlight.length + setAside, { highlight, indicator });
  };
  const [first, ...added] = input.doraIndicators;
  const hidden = input.riichi ? (input.uraIndicators ?? []) : [];
  return [
    ...(first ? [pointedAtBy('dora', first)] : []),
    ...added.map((indicator) => pointedAtBy('kandora', indicator)),
    ...hidden.map((indicator) => pointedAtBy('uradora', indicator)),
    bonusStep('red-tiles', dora.red, { highlight: refsWhere(blocks, isRedFive) }),
    bonusStep('kita', dora.kita),
  ].filter(({ han }) => han > 0);
}

const FU_LABELS: Partial<Record<FuReason, keyof typeof fuCaptions>> = {
  base: 'base',
  chiitoitsu: 'chiitoitsu',
  'yakuhai pair': 'pair',
  'double wind pair': 'pair',
  'tanki wait': 'pair-wait',
  'kanchan wait': 'closed-wait',
  'penchan wait': 'edge-wait',
  'closed ron': 'closed-ron',
  tsumo: 'tsumo',
};

function reasonOfSet({ kind, concealed, tiles }: Block): string {
  const value = isTerminalOrHonor(typeOf(tiles[0]!)) ? 'terminals/honors' : 'simples';
  return `${concealed ? 'closed' : 'open'} ${kind === 'quad' ? 'kan' : 'triplet'} of ${value}`;
}

function fuChips({ reading }: WinResult, { blocks, winning }: SplitHand): FuChip[] {
  const unusedSets = new Set(blocks.filter(({ kind }) => kind === 'triplet' || kind === 'quad'));
  return reading.fuList.map(({ reason, value }): FuChip => {
    const label = FU_LABELS[reason];
    if (label) {
      const block = reason.endsWith('pair')
        ? blocks.findIndex(({ kind }) => kind === 'pair')
        : reason.endsWith('wait')
          ? winning.block
          : undefined;
      return { fu: value, label: fuCaptions[label], block };
    }
    const set = [...unusedSets].find((block) => reasonOfSet(block) === reason)!;
    unusedSets.delete(set);
    const kind = set.kind === 'quad' ? 'quad' : 'triplet';
    return { fu: value, label: fuCaptions[kind], block: blocks.indexOf(set) };
  });
}

/** Breaks a win down into one step per yaku, then the bonus tiles, then the fu. */
export function explainWin(result: WinResult): Explanation {
  const hand = splitHand(result);
  const yaku = result.reading.yaku.map((listing) => yakuStep(listing, result, hand));
  const isYakuman = result.yakuman > 0;
  return {
    ...hand,
    steps: isYakuman ? yaku : [...yaku, ...bonusSteps(result, hand)],
    fuChips: isYakuman ? [] : fuChips(result, hand),
    rawFu: result.reading.rawFu,
    fuRounding: fuRounding(result),
  };
}

/** Every yaku of a win once, without bonus tiles such as dora. */
export const yakuIn = (result: WinResult): TermId[] => {
  const hand = splitHand(result);
  return [...new Set(result.reading.yaku.map((listing) => yakuStep(listing, result, hand).term))];
};
