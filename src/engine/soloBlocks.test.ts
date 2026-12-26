import { describe, expect, it } from 'vitest';
import { groupShanten } from './shape';
import { bestDiscard, discardSolo, isSoloWon, startSolo, type SoloSetup } from './solo';
import { soloBlocks } from './soloBlocks';
import { codeOf, formatTiles, type Tile } from './tiles';

const dealt = (setup: Partial<SoloSetup>) => startSolo({ size: 14, seed: 1, ...setup });

const written = (parts: Tile[][]) => parts.map((part) => formatTiles(part.map(codeOf)));

describe('the blocks of a practice hand', () => {
  it('count finished groups and the pair', () => {
    const blocks = soloBlocks(dealt({ hand: '1239m46p79s34s22z9p', firstDraws: '1p' }));
    expect(written(blocks.finished)).toEqual(['123m', '22z']);
    expect(written(blocks.unfinished)).toEqual(['46p', '34s', '79s']);
    expect(written([blocks.loose])).toEqual(['9m19p']);
    expect(blocks).toMatchObject({ total: 5, isReady: false, hasSparePair: false });
  });

  it('count only one of two pairs, because the other pair still has to become a triplet', () => {
    const blocks = soloBlocks(dealt({ hand: '123m456p22s77s34p1z', firstDraws: '9m' }));
    expect(written(blocks.finished)).toEqual(['123m', '456p', '22s']);
    expect(written(blocks.unfinished)).toContain('77s');
    expect(blocks.hasSparePair).toBe(true);
  });

  it('leave the pair unfinished that has to grow for the yaku of the lesson', () => {
    const blocks = soloBlocks(
      dealt({ hand: '123m55m45p789p1s66z', firstDraws: '3z', goal: 'yakuhai' }),
    );
    expect(written(blocks.finished)).toContain('55m');
    expect(written(blocks.unfinished)).toContain('66z');
  });

  it('say when nothing but the pair is missing', () => {
    const onlyPairMissing = dealt({ hand: '123m456p789s222s9m', firstDraws: '1z' });
    expect(soloBlocks(onlyPairMissing)).toMatchObject({ isReady: true, needsOnlyPair: true });
    const groupMissing = dealt({ hand: '123m456p789s34s22z', firstDraws: '1z' });
    expect(soloBlocks(groupMissing)).toMatchObject({ isReady: true, needsOnlyPair: false });
  });

  it('leave out the tile that is still on its way', () => {
    const state = dealt({ hand: '1239m46p79s34s22z9p', firstDraws: '5p' });
    const { finished, unfinished, loose } = soloBlocks(state, { isDrawing: true });
    const shown = [...finished, ...unfinished, loose].flat();
    expect(shown).toHaveLength(13);
    expect(shown.map(({ id }) => id)).not.toContain(state.drawnId);
  });

  it.each([5, 8, 11, 14] as const)('hold every tile once, and see tenpai coming: %i', (size) => {
    for (let seed = 0; seed < 50; seed++) {
      let state = startSolo({ size, seed, draws: 'pin-and-sou' });
      while (!isSoloWon(state)) {
        const { hand } = state;
        const { finished, unfinished, loose, isReady } = soloBlocks(state);
        const ids = [...finished, ...unfinished, loose].flat().map(({ id }) => id);
        expect(ids.toSorted((a, b) => a - b)).toEqual(
          hand.map(({ id }) => id).toSorted((a, b) => a - b),
        );
        const canReachTenpai = hand.some(
          (_, index) => groupShanten(hand.toSpliced(index, 1).map(codeOf)) === 0,
        );
        expect(isReady).toBe(canReachTenpai);
        state = discardSolo(state, bestDiscard(state).id);
      }
    }
  });
});
