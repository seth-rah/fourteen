import { expect, it } from 'vitest';
import { applyAction, createMatch, seatsToAct } from '../engine/match';
import { rulesFor } from '../engine/rules';
import type { Action } from '../engine/state';
import { codeOf } from '../engine/tiles';
import { viewFor, type PlayerView } from '../engine/view';
import { reachableYaku, readyDiscards, readyNow } from './readiness';

const LEARNER = 0;

const discardDrawn = ({ legal, drawnId }: PlayerView): Action =>
  legal.find((action) => action.type === 'discard' && action.tileId === drawnId) ?? {
    type: 'pass',
  };

const takeCall = (view: PlayerView): Action =>
  view.legal.find(({ type }) => type === 'chi' || type === 'pon') ?? discardDrawn(view);

/** The learner's turn after as many calls as wanted; everyone discards what they draw. */
function turnAfter(calls: number, hand: string, draws: string): PlayerView {
  let state = createMatch(rulesFor(4, 'east'), 1, { hands: [hand], draws, dora: '4z' });
  for (;;) {
    const seat = seatsToAct(state)[0]!;
    const view = viewFor(state, seat);
    const isLearner = seat === LEARNER;
    if (isLearner && view.turn === LEARNER && view.players[LEARNER]!.melds.length === calls) {
      return view;
    }
    const action = isLearner ? takeCall(view) : discardDrawn(view);
    state = applyAction(state, seat, action).state;
  }
}

const idOf = (view: PlayerView, code: string) =>
  view.hand.find((tile) => codeOf(tile) === code)!.id;

const yakuByWait = (view: PlayerView, discard: string) =>
  Object.fromEntries(
    readyNow(view, idOf(view, discard))!.waits.map(({ type, yaku }) => [type, yaku]),
  );

it('lists every discard that leaves one tile missing, before any is chosen', () => {
  const view = turnAfter(0, '234p345p678s56s99m', '1z');
  expect(readyDiscards(view).map(({ tile }) => codeOf(tile))).toEqual(['1z']);
  expect(readyDiscards(turnAfter(0, '147m258p369s1234z', '5z'))).toEqual([]);
});

it('keeps saying that a hand in Riichi is Furiten once it has passed on a win', () => {
  const script = { hands: ['234p345p678s56s99m'], draws: '1z4s2z3z4z', dora: '7z' };
  let state = createMatch(rulesFor(4, 'east'), 1, script);
  for (;;) {
    const seat = seatsToAct(state)[0]!;
    const view = viewFor(state, seat);
    const isLearner = seat === LEARNER;
    if (isLearner && view.drawnId !== null && view.players[LEARNER]!.riichi) {
      expect(readyNow(view, view.drawnId)!.isFuriten).toBe(true);
      return;
    }
    const riichi = view.legal.find((action) => action.type === 'discard' && action.riichi);
    const action = isLearner && riichi ? riichi : discardDrawn(view);
    state = applyAction(state, seat, action).state;
  }
});

it('tells which waits of a closed hand have a yaku even without Riichi', () => {
  const tanyao = turnAfter(0, '234p345p678s56s88m', '1z');
  expect(yakuByWait(tanyao, '1z')).toEqual({
    '4s': expect.arrayContaining(['tanyao', 'pinfu']),
    '7s': expect.arrayContaining(['tanyao', 'pinfu']),
  });
  const nothing = turnAfter(0, '123p345p678s46s99m', '1z');
  expect(yakuByWait(nothing, '1z')).toEqual({ '5s': [] });
});

it('tells an open hand which of its waits has a yaku', () => {
  const view = turnAfter(1, '24p345p678s23s55m1z', '2z9m9m3p');
  const waits = yakuByWait(view, '1z');
  expect(waits).toEqual({ '1s': [], '4s': ['tanyao'] });
});

it('only suggests yaku that the called blocks still allow', () => {
  const idsAfter = (calls: number, hand: string, draws: string) =>
    reachableYaku(turnAfter(calls, hand, draws), null).map(({ id }) => id);

  const simple = idsAfter(1, '24p345p678s23s55m1z', '2z9m9m3p');
  expect(simple).toContain('tanyao');
  expect(simple).not.toContain('toitoi');

  const withTerminal = idsAfter(1, '12p345p678s23s55m1z', '2z9m9m3p');
  expect(withTerminal).not.toContain('tanyao');

  const oneSuit = idsAfter(1, '12p4567p99p11z77z5s', '2z9m9m3p');
  expect(oneSuit).toContain('honitsu');
  expect(oneSuit).toContain('yakuhai');

  for (const ids of [simple, withTerminal, oneSuit]) {
    expect(ids).not.toContain('riichi');
    expect(ids.length).toBeLessThanOrEqual(3);
  }
});

it('finds Chanta and Junchan when every block can hold a terminal', () => {
  const view = turnAfter(1, '23m789p79s12s99p1s5z', '2z8m8m1m');
  expect(reachableYaku(view, null).map(({ id }) => id)).toEqual(
    expect.arrayContaining(['chanta', 'junchan']),
  );
});

it('counts a finished value triplet as a yaku that is already there', () => {
  const view = turnAfter(1, '24p345p68s23s555z1m', '2z9m9m3p');
  expect(reachableYaku(view, null)[0]).toEqual({ id: 'yakuhai', missing: 0 });
});
