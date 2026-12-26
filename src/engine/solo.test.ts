import { expect, it } from 'vitest';
import { bestDiscard, discardSolo, isSoloWon, setbackOf, startSolo, type SoloSetup } from './solo';
import { splitIntoBlocks } from './shape';
import { codeOf } from './tiles';

const idOf = (state: ReturnType<typeof startSolo>, code: string): number =>
  state.hand.find((tile) => codeOf(tile) === code)!.id;

const turnsToWin = (setup: SoloSetup): number => {
  let state = startSolo(setup);
  while (!isSoloWon(state)) state = discardSolo(state, bestDiscard(state).id);
  return state.draws;
};

it.each([
  { size: 5, draws: 'pin' },
  { size: 8, draws: 'pin' },
  { size: 11, draws: 'pin-and-sou' },
  { size: 14, draws: 'numbers' },
] as const)('a hand of $size tiles is always won with sensible discards', (setup) => {
  for (let seed = 0; seed < 200; seed++) {
    expect(turnsToWin({ ...setup, seed })).toBeLessThanOrEqual(18);
  }
});

it('goes on however long the player takes', () => {
  let state = startSolo({ size: 5, draws: 'pin', seed: 1 });
  for (let turn = 0; turn < 100; turn++) state = discardSolo(state, state.drawnId);
  expect(state.hand).toHaveLength(5);
});

it('warns before a discard that breaks a finished block', () => {
  const state = startSolo({ size: 8, seed: 1, hand: '123p55p79p', firstDraws: '1z' });
  expect(setbackOf(state, idOf(state, '2p'))).toBe('breaks-block');
  expect(setbackOf(state, idOf(state, '7p'))).toBe('step-back');
  expect(setbackOf(state, idOf(state, '1z'))).toBeNull();
});

it('leads to four groups and a pair, never to seven pairs', () => {
  for (let seed = 0; seed < 200; seed++) {
    let state = startSolo({ size: 14, draws: 'all', seed });
    while (!isSoloWon(state)) state = discardSolo(state, bestDiscard(state).id);
    expect(splitIntoBlocks(state.hand.map(codeOf))).not.toBeNull();
  }
});
