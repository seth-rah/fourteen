import { expect, it } from 'vitest';
import type { Action, Seat } from '../engine/state';
import type { PlayerCount } from '../engine/tiles';
import type { BotLevel } from './bots';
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
  120_000,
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
}, 60_000);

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
}, 120_000);
