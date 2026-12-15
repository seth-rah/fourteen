import { expect, it } from 'vitest';
import type { Seat } from '../engine/state';
import type { BotLevel } from './bots';
import { playBotMatch } from './botMatches.testkit';

const MATCHES = 20;

const LINEUP: BotLevel[] = ['strong', 'beginner', 'strong', 'beginner'];

it('bots finish whole matches with legal actions only', () => {
  for (let seed = 0; seed < MATCHES; seed++) {
    const standings = playBotMatch({
      players: 4,
      length: 'east',
      seed,
      levels: ['beginner', 'normal', 'strong', 'normal'],
    });
    expect(standings).toHaveLength(4);
  }
}, 120_000);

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
