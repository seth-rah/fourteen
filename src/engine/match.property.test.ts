import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { applyAction, createMatch, legalActions, startNextHand } from './match';
import { createRng, pick, type Rng } from './rng';
import { RIICHI_COST, rulesFor, type MatchLength } from './rules';
import type { Action, MatchState, Seat } from './state';
import { liveTilesLeft } from './wall';
import type { PlayerCount } from './tiles';

const MATCHES = 10;
const MODES: [PlayerCount, MatchLength][] = [
  [4, 'east'],
  [4, 'south'],
  [3, 'east'],
  [3, 'south'],
];

interface Move {
  seat: Seat;
  action: Action;
}

/** Every kind of action gets an equal chance, so calls, riichi and wins all happen often. */
function randomMove(state: MatchState, rng: Rng): Move {
  const seats = state.points.map((_, seat) => seat);
  const seat = pick(
    rng,
    seats.filter((candidate) => legalActions(state, candidate).length > 0),
  );
  const kinds = Map.groupBy(legalActions(state, seat), (action) =>
    'riichi' in action ? 'riichi' : action.type,
  );
  return { seat, action: pick(rng, pick(rng, [...kinds.values()])) };
}

/** Plays a whole match at random and reports every state on the way. */
function playMatch(
  seed: number,
  players: PlayerCount,
  length: MatchLength,
  inspect: (state: MatchState) => void,
): { state: MatchState; moves: Move[] } {
  const rng = createRng(seed);
  let state = createMatch(rulesFor(players, length), seed);
  const moves: Move[] = [];
  while (state.phase.type !== 'matchEnd') {
    if (state.phase.type === 'handEnd') state = startNextHand(state).state;
    const move = randomMove(state, rng);
    moves.push(move);
    state = applyAction(state, move.seat, move.action).state;
    inspect(state);
  }
  return { state, moves };
}

function tileIds({ players, wall }: MatchState): number[] {
  const deadStart = wall.tiles.length - 14;
  const lateReplacements = Math.max(0, wall.rinshanDrawn - 4);
  return [
    ...players.flatMap(({ hand, melds, river, kita }) => [
      ...hand,
      ...kita,
      ...melds.flatMap(({ tiles }) => tiles),
      ...river.filter(({ called }) => !called).map(({ tile }) => tile),
    ]),
    ...wall.tiles.slice(wall.drawn, deadStart - lateReplacements),
    ...wall.tiles.slice(deadStart + Math.min(4, wall.rinshanDrawn)),
  ].map(({ id }) => id);
}

describe.each(MODES)('any %i-player %s match', (players, length) => {
  it('finishes, keeps every tile in play and never creates or loses points', () => {
    const total = rulesFor(players, length).startPoints * players;
    for (let seed = 0; seed < MATCHES; seed++) {
      const { state } = playMatch(seed, players, length, (current) => {
        const points = current.points.reduce((sum, value) => sum + value, 0);
        expect(points + current.deposits * RIICHI_COST).toBe(total);
        expect(new Set(tileIds(current)).size).toBe(players === 4 ? 136 : 108);
        expect(tileIds(current)).toHaveLength(players === 4 ? 136 : 108);
        expect(liveTilesLeft(current.wall)).toBeGreaterThanOrEqual(0);
      });
      expect(state.phase.type).toBe('matchEnd');
    }
  }, 120_000);
});

it('replays to the same result from the same seed and actions', () => {
  fc.assert(
    fc.property(fc.integer(), (seed) => {
      const first = playMatch(seed, 4, 'east', () => {});
      const second = playMatch(seed, 4, 'east', () => {});
      expect(second).toEqual(first);
    }),
    { numRuns: 5 },
  );
}, 60_000);
