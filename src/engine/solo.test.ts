import { expect, it } from 'vitest';
import { bestDiscard, discardSolo, isSoloWon, setbackOf, startSolo, type SoloSetup } from './solo';
import { codeOf } from './tiles';

const idOf = (state: ReturnType<typeof startSolo>, code: string): number =>
  state.hand.find((tile) => codeOf(tile) === code)!.id;

const turnsToWin = (setup: SoloSetup): number => {
  let state = startSolo(setup);
  while (!isSoloWon(state)) state = discardSolo(state, bestDiscard(state).id);
  return state.draws;
};

it.each([5, 8, 11, 14] as const)('a %i-tile hand is always won with sensible discards', (size) => {
  for (let seed = 0; seed < 200; seed++) {
    expect(turnsToWin({ size, seed, draws: 'pin' })).toBeLessThanOrEqual(18);
  }
});

it('warns before a discard that breaks a finished block', () => {
  const state = startSolo({ size: 8, seed: 1, hand: '123p55p79p', firstDraws: '1z' });
  expect(setbackOf(state, idOf(state, '2p'))).toBe('breaks-block');
  expect(setbackOf(state, idOf(state, '7p'))).toBe('step-back');
  expect(setbackOf(state, idOf(state, '1z'))).toBeNull();
});
