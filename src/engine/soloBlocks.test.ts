import { describe, expect, it } from 'vitest';
import { groupShanten } from './shape';
import { bestDiscard, discardSolo, isSoloWon, startSolo, type SoloSetup } from './solo';
import { hiddenWins, soloBlocks, soloWins, type SoloBlocks } from './soloBlocks';
import { codeOf, formatTiles, type Tile } from './tiles';

const dealt = (setup: Partial<SoloSetup>) => startSolo({ size: 14, seed: 1, ...setup });

const written = (tiles: Tile[]) => formatTiles(tiles.map(codeOf));

const finished = ({ blocks }: SoloBlocks) =>
  blocks.filter(({ isFinished }) => isFinished).map(({ tiles }) => written(tiles));
const unfinished = ({ blocks }: SoloBlocks) =>
  blocks.filter(({ isFinished }) => !isFinished).map(({ tiles }) => written(tiles));
const tilesOf = ({ blocks, loose }: SoloBlocks) => [
  ...blocks.flatMap(({ tiles }) => tiles),
  ...loose,
];

describe('the blocks of a practice hand', () => {
  it('count finished groups and the pair', () => {
    const blocks = soloBlocks(dealt({ hand: '1239m46p79s34s22z9p', firstDraws: '1p' }));
    expect(finished(blocks)).toEqual(['123m', '22z']);
    expect(unfinished(blocks)).toEqual(['46p', '34s', '79s']);
    expect(written(blocks.loose)).toBe('9m19p');
    expect(blocks).toMatchObject({ total: 5, isReady: false, hasSparePair: false });
  });

  it('count only one of two pairs, because the other pair still has to become a triplet', () => {
    const blocks = soloBlocks(dealt({ hand: '123m456p22s77s34p1z', firstDraws: '9m' }));
    expect(finished(blocks)).toEqual(['123m', '456p', '22s']);
    expect(unfinished(blocks)).toContain('77s');
    expect(blocks.hasSparePair).toBe(true);
  });

  it('leave the pair unfinished that has to grow for the yaku of the lesson', () => {
    const blocks = soloBlocks(
      dealt({ hand: '123m55m45p789p1s66z', firstDraws: '3z', goal: 'yakuhai' }),
    );
    expect(finished(blocks)).toContain('55m');
    expect(unfinished(blocks)).toContain('66z');
  });

  it('say when nothing but the pair is missing', () => {
    const onlyPairMissing = dealt({ hand: '123m456p789s222s9m', firstDraws: '1z' });
    expect(soloBlocks(onlyPairMissing)).toMatchObject({ isReady: true, needsOnlyPair: true });
    const groupMissing = dealt({ hand: '123m456p789s34s22z', firstDraws: '1z' });
    expect(soloBlocks(groupMissing)).toMatchObject({ isReady: true, needsOnlyPair: false });
  });

  it('say when there are more blocks than the hand has room for', () => {
    const six = dealt({ hand: '123m222p88p67m56p4s', firstDraws: '6s' });
    expect(soloBlocks(six)).toMatchObject({ total: 5, hasTooMany: true });
    const five = dealt({ hand: '123m222p88p67m56p4s', firstDraws: '1z' });
    expect(soloBlocks(five)).toMatchObject({ total: 5, hasTooMany: false });
  });

  it('leave out the tile that is still on its way', () => {
    const state = dealt({ hand: '1239m46p79s34s22z9p', firstDraws: '5p' });
    const shown = tilesOf(soloBlocks(state, { withDrawn: false })).map(({ id }) => id);
    expect(shown).toHaveLength(13);
    expect(shown).not.toContain(state.drawnId);
  });

  it('show a finished group rather than two unfinished blocks', () => {
    const state = dealt({ hand: '159m134567p5678s', firstDraws: '7z' });
    expect(finished(soloBlocks(state)).join()).toContain('345p');
  });

  it('stay where they are when a tile finishes one of them', () => {
    const state = dealt({ hand: '1239m46p79s34s22z9p', firstDraws: '5p' });
    const before = soloBlocks(state, { withDrawn: false });
    const after = soloBlocks(state, { before });
    expect(after.blocks.map(({ id }) => id)).toEqual(before.blocks.map(({ id }) => id));
    const place = before.blocks.findIndex(({ tiles }) => written(tiles) === '46p');
    expect(written(after.blocks[place]!.tiles)).toBe('456p');
    expect(after.blocks[place]!.isFinished).toBe(true);
    const others = ({ blocks }: SoloBlocks) => blocks.toSpliced(place, 1);
    expect(others(after)).toEqual(others(before));
  });

  it('hold no tile after Riichi that is only drawn and discarded', () => {
    const start = dealt({
      hand: '123m456p789s34s22z',
      firstDraws: '9m1z5s',
      goal: 'riichi',
    });
    const declared = discardSolo(start, start.drawnId, { riichi: true });
    expect(tilesOf(soloBlocks(declared))).not.toContainEqual(
      expect.objectContaining({ id: declared.drawnId }),
    );
    const won = soloBlocks(discardSolo(declared, declared.drawnId));
    expect(finished(won)).toHaveLength(5);
    expect(won.loose).toEqual([]);
  });

  it('are all finished when seven pairs win by chance', () => {
    const won = soloBlocks(dealt({ hand: '1133m5577p2244s6z', firstDraws: '6z' }));
    expect(finished(won)).toHaveLength(7);
    expect(won.total).toBe(7);
  });

  it('put the advised discard outside the finished pair, loose or in an unfinished block', () => {
    const state = dealt({ size: 8, hand: '11p24p68p9p', firstDraws: '9p' });
    const before = soloBlocks(state);
    const discard = bestDiscard(state);
    const advised = soloBlocks(state, { before, around: discard });
    expect([...unfinished(advised), written(advised.loose)].join()).toContain(
      written([discard])[0],
    );
    const pair = advised.blocks.find(({ isFinished }) => isFinished)!;
    expect(pair.tiles.map(({ type }) => type)).not.toContain(discard.type);
  });

  it('name every winning tile, and how the blocks change for those that fit no unfinished block', () => {
    const state = dealt({ hand: '123m99m23456p777s', firstDraws: '1z' });
    const wins = soloWins(state);
    expect(wins.map(({ tile }) => tile)).toEqual(['1p', '4p', '7p']);
    const blocks = soloBlocks(state);
    expect(finished(blocks)).toContain('234p');
    expect(unfinished(blocks)).toEqual(['56p']);
    const [hidden, ...others] = hiddenWins(blocks, wins);
    expect(others).toEqual([]);
    expect(hidden!.tile).toBe('1p');
    expect(hidden!.blocks.map(formatTiles)).toEqual(['123p', '456p']);
  });

  it('name only winning tiles that the lesson accepts, and none before tenpai', () => {
    const tanyao = dealt({ hand: '234m55m678m23p678s', firstDraws: '1z', goal: 'tanyao' });
    expect(soloWins(tanyao).map(({ tile }) => tile)).toEqual(['4p']);
    expect(soloWins(dealt({ hand: '1239m46p79s34s22z9p', firstDraws: '1p' }))).toEqual([]);
  });

  it.each([5, 8, 11, 14] as const)('hold every tile once, and see tenpai coming: %i', (size) => {
    for (let seed = 0; seed < 50; seed++) {
      let state = startSolo({ size, seed, draws: 'pin-and-sou' });
      let before = soloBlocks(state, { withDrawn: false });
      while (!isSoloWon(state)) {
        const { hand } = state;
        const blocks = soloBlocks(state, { before });
        const ids = tilesOf(blocks).map(({ id }) => id);
        expect(ids.toSorted((a, b) => a - b)).toEqual(
          hand.map(({ id }) => id).toSorted((a, b) => a - b),
        );
        const canReachTenpai = hand.some(
          (_, index) => groupShanten(hand.toSpliced(index, 1).map(codeOf)) === 0,
        );
        expect(blocks.isReady).toBe(canReachTenpai);
        state = discardSolo(state, bestDiscard(state).id);
        before = soloBlocks(state, { withDrawn: false, before: blocks });
      }
    }
  });

  it('are hardly ever regrouped by a discard', () => {
    let untouched = 0;
    let all = 0;
    for (let seed = 0; seed < 100; seed++) {
      let state = startSolo({ size: 14, seed, draws: 'numbers' });
      let shown = soloBlocks(state);
      while (!isSoloWon(state)) {
        const discard = bestDiscard(state);
        state = discardSolo(state, discard.id);
        const after = soloBlocks(state, { withDrawn: false, before: shown });
        const others = shown.blocks.filter(({ tiles }) => !tiles.includes(discard));
        all += others.length;
        untouched += others.filter(({ tiles }) =>
          after.blocks.some((block) => written(block.tiles) === written(tiles)),
        ).length;
        shown = soloBlocks(state, { before: after });
      }
    }
    expect(untouched / all).toBeGreaterThan(0.9);
  });
});
