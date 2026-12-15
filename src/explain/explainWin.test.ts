import { describe, expect, it } from 'vitest';
import type { TermId } from '../content/terms';
import { yakuEntries, yakuEntry } from '../content/yaku';
import { randomWin } from '../engine/randomWins.testkit';
import { createRng } from '../engine/rng';
import { scoreWin, winningHandTiles, type WinInput } from '../engine/score';
import { formatTiles, type TileCode } from '../engine/tiles';
import { explainWin, type Explanation } from './explainWin';

function explain(input: WinInput): Explanation {
  const result = scoreWin(input);
  if (!result) throw new Error('This hand has no yaku');
  return explainWin(result);
}

function stepFor(id: TermId) {
  const explanation = explain(yakuEntry(id)!.example!);
  const step = explanation.steps.find(({ term }) => term === id)!;
  const highlighted = step.highlight.map(
    ({ block, index }) => explanation.blocks[block]!.tiles[index]!,
  );
  return {
    step,
    highlighted: formatTiles(highlighted.sort()),
    crossedTiles: step.crossed
      .flatMap((crossed) => (crossed.kind === 'tiles' ? [formatTiles(crossed.tiles)] : []))
      .join(' '),
    crossedActions: step.crossed.flatMap((crossed) =>
      crossed.kind === 'action' ? [crossed.action] : [],
    ),
  };
}

const ALL = 'the whole hand';
const TERMINALS_AND_HONORS = '19m 19p 19s 1234567z';
const SIMPLES = '2345678m 2345678p 2345678s';
const CALLS = ['Chi', 'Pon'];

const rows: [TermId, highlighted: string, crossedTiles: string, crossedActions: string[]][] = [
  ['riichi', ALL, '', CALLS],
  ['double-riichi', ALL, '', CALLS],
  ['ippatsu', '6s', '', CALLS],
  ['menzen-tsumo', '6s', '', ['Chi', 'Pon', 'Ron']],
  ['pinfu', '123m678p234678s', '555p 77z', CALLS],
  ['tanyao', ALL, TERMINALS_AND_HONORS, []],
  ['yakuhai', '777z', '', []],
  ['iipeikou', '112233m', '', CALLS],
  ['ryanpeikou', '112233m778899p', '', CALLS],
  ['sanshoku', '234m234p234s', '', []],
  ['sanshoku-doukou', '222m222p222s', '', []],
  ['ittsuu', '123456789p', '', []],
  ['chanta', '1m9p199s444z', '', []],
  ['junchan', '199m9p19s', '1234567z', []],
  ['honroutou', ALL, SIMPLES, []],
  ['toitoi', '222m999p444888s', '456p', []],
  ['sanankou', '222m999p444s', '', ['Pon']],
  ['suuankou', '222m555p777999s', '', ['Pon']],
  ['suuankou-tanki', '222m333555p777s', '', ['Pon']],
  ['sankantsu', '2222m9999p4444s', '', []],
  ['suukantsu', '2222m9999p4444s3333z', '', []],
  ['shousangen', '55566677z', '', []],
  ['daisangen', '555666777z', '', []],
  ['honitsu', ALL, '123456789m 123456789s', []],
  ['chinitsu', ALL, '123456789m 123456789p 1234567z', []],
  ['chiitoitsu', ALL, '', []],
  ['kokushi', ALL, SIMPLES, []],
  ['kokushi-13', ALL, SIMPLES, []],
  ['shousuushii', '11122233344z', '', []],
  ['daisuushii', '111222333444z', '', []],
  ['tsuuiisou', ALL, '123456789m 123456789p 123456789s', []],
  ['chinroutou', ALL, `${SIMPLES} 1234567z`, []],
  ['ryuuiisou', ALL, '123456789m 123456789p 1579s 123457z', []],
  ['chuuren', ALL, '123456789m 123456789s 1234567z', []],
  ['junsei-chuuren', ALL, '123456789m 123456789s 1234567z', []],
  ['haitei', '6s', '', []],
  ['houtei', '6s', '', []],
  ['rinshan', '6s', '', []],
  ['chankan', '6s', '', []],
  ['tenhou', ALL, '', []],
  ['chiihou', ALL, '', []],
];

describe('each yaku', () => {
  it.each(rows)('%s highlights what earned it and crosses out the rest', (id, ...expected) => {
    const { highlighted, crossedTiles, crossedActions } = stepFor(id);
    const wholeHand = formatTiles(winningHandTiles(yakuEntry(id)!.example!).sort());
    expect([highlighted === wholeHand ? ALL : highlighted, crossedTiles, crossedActions]).toEqual(
      expected,
    );
  });

  it('has an explanation for every yaku in the list', () => {
    const explained = new Set(rows.map(([id]) => id));
    const withoutRow = yakuEntries.filter(
      ({ id, example, tab }) => example && tab !== 'bonus' && !explained.has(id),
    );
    expect(withoutRow.map(({ id }) => id)).toEqual(['kazoe-yakuman']);
  });

  it('lines up the tiles of patterns that span several groups', () => {
    const rowsOf = (id: TermId) => stepFor(id).step.rows?.map(formatTiles);
    expect(rowsOf('sanshoku')).toEqual(['234m', '234p', '234s']);
    expect(rowsOf('iipeikou')).toEqual(['123m', '123m']);
    expect(rowsOf('ittsuu')).toEqual(['123456789p']);
    expect(rowsOf('chuuren')).toEqual(['11123456789992p']);
  });
});

describe('bonus tiles', () => {
  it.each<[TermId, string, TileCode | undefined, number]>([
    ['dora', '888p', '7p', 3],
    ['kandora', '2222s', '1s', 4],
    ['uradora', '888p', '7p', 3],
    ['red-tiles', '0p', undefined, 1],
    ['kita', '', undefined, 2],
  ])('%s shows which tiles count', (id, tiles, indicator, han) => {
    const { step, highlighted } = stepFor(id);
    expect({ highlighted, indicator: step.indicator, han: step.han, isYaku: step.isYaku }).toEqual({
      highlighted: tiles,
      indicator,
      han,
      isYaku: false,
    });
  });
});

describe('any win', () => {
  it('shows exactly the tiles of the hand, and steps and fu that add up to the score', () => {
    const rng = createRng(7);
    let explained = 0;
    while (explained < 2000) {
      const input = randomWin(rng, explained % 2 ? 3 : 4);
      const result = input && scoreWin(input);
      if (!result) continue;
      explained++;
      const { blocks, winning, steps, fuChips, rawFu } = explainWin(result);

      const shown = blocks.flatMap(({ tiles }) => tiles);
      expect(shown.sort()).toEqual(winningHandTiles(result.input).sort());
      expect(explainWin(result).blocks[winning.block]!.tiles[winning.index]).toBe(
        result.input.winTile,
      );

      const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
      if (result.yakuman > 0) {
        expect(sum(steps.map(({ yakuman }) => yakuman))).toBe(result.yakuman);
      } else {
        expect(sum(steps.map(({ han }) => han))).toBe(result.han);
        expect(sum(fuChips.map(({ fu }) => fu))).toBe(rawFu);
      }
    }
  });

  it('keeps red fives visible', () => {
    const { blocks } = explain(yakuEntry('red-tiles')!.example!);
    expect(blocks.map(({ tiles }) => formatTiles(tiles))).toContain('067p');
  });
});
