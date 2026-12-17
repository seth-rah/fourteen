import { expect, it } from 'vitest';
import type { Action, Seat } from '../engine/state';
import type { PlayerCount } from '../engine/tiles';
import { viewFor } from '../engine/view';
import { discardOptions, isValueType } from './analysis';
import { chooseAction, type BotLevel } from './bots';
import { playBotMatch } from './botMatches.testkit';

const MATCHES = 20;

const LINEUP: BotLevel[] = ['strong', 'beginner', 'strong', 'beginner'];

it.each([4, 3] as const)(
  'bots finish whole matches of %i players with legal actions only',
  (players) => {
    for (let seed = 0; seed < MATCHES; seed++) {
      const standings = playBotMatch({
        players,
        length: 'east',
        seed,
        levels: ['beginner', 'normal', 'strong', 'normal'],
      });
      expect(standings).toHaveLength(players);
    }
  },
);

const actionsIn = (players: PlayerCount): Set<Action['type']> => {
  const types = new Set<Action['type']>();
  for (let seed = 0; seed < 5; seed++) {
    playBotMatch({
      players,
      length: 'east',
      seed,
      levels: ['strong', 'strong', 'strong', 'strong'],
      onAction: (_state, _seat, { type }) => types.add(type),
    });
  }
  return types;
};

it('bots use Kita and no Chi with three players, and the other way round with four', () => {
  const three = actionsIn(3);
  expect(three).toContain('kita');
  expect(three).not.toContain('chi');
  const four = actionsIn(4);
  expect(four).toContain('chi');
  expect(four).not.toContain('kita');
});

it('strong bots place better than beginners', () => {
  const places: Record<BotLevel, number[]> = { beginner: [], normal: [], strong: [] };
  for (let seed = 0; seed < MATCHES * 2; seed++) {
    for (const { seat, place } of playBotMatch({
      players: 4,
      length: 'east',
      seed: 1000 + seed,
      levels: LINEUP,
    })) {
      places[LINEUP[seat as Seat]!].push(place);
    }
  }
  const average = (values: number[]) =>
    values.reduce((sum, value) => sum + value, 0) / values.length;
  expect(average(places.strong)).toBeLessThan(average(places.beginner));
});

it('beginners slip no more often right after a call than at any other time', () => {
  const slips = { afterCall: [] as boolean[], otherwise: [] as boolean[] };
  for (let seed = 0; seed < 25; seed++) {
    playBotMatch({
      players: 4,
      length: 'east',
      seed,
      levels: Array(4).fill('beginner'),
      onAction: (state, seat, action) => {
        const view = viewFor(state, seat);
        if (action.type !== 'discard') return;
        const best = chooseAction(view, 'normal', seed);
        const isSlip = best.type !== 'discard' || best.tileId !== action.tileId;
        (view.drawnId === null ? slips.afterCall : slips.otherwise).push(isSlip);
      },
    });
  }
  const rate = (turns: boolean[]) => turns.filter(Boolean).length / turns.length;
  expect(slips.afterCall.length).toBeGreaterThan(50);
  expect(Math.abs(rate(slips.afterCall) - rate(slips.otherwise))).toBeLessThan(0.15);
});

it('strong bots open their hand for a cheap win only while enough winning tiles are left', () => {
  const left: number[] = [];
  for (let seed = 0; seed < 30; seed++) {
    playBotMatch({
      players: 4,
      length: 'east',
      seed,
      levels: Array(4).fill('strong'),
      onAction: (state, seat) => {
        const view = viewFor(state, seat);
        const lastCall = view.players[seat]!.melds.at(-1);
        if (view.offered || view.drawnId !== null || !lastCall) return;
        const [best] = discardOptions(view);
        const isValue = isValueType(lastCall.tiles[0]!.type, { view });
        if (best!.shanten === 0 && !isValue) left.push(best!.usefulCount);
      },
    });
  }
  expect(left.length).toBeGreaterThan(30);
  expect(Math.min(...left)).toBeGreaterThanOrEqual(3);
});
