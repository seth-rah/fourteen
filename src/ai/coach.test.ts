import { expect, it } from 'vitest';
import { applyAction, createMatch, seatsToAct } from '../engine/match';
import { rulesFor } from '../engine/rules';
import type { Action } from '../engine/state';
import { codeOf } from '../engine/tiles';
import { viewFor, type PlayerView } from '../engine/view';
import type { WallScript } from '../engine/wall';
import { advise, compareDiscard } from './coach';

const LEARNER = 0;

const discardDrawn = ({ legal, drawnId }: PlayerView): Action =>
  legal.find((action) => action.type === 'discard' && action.tileId === drawnId) ?? {
    type: 'pass',
  };

const riichiIfPossible = (view: PlayerView): Action =>
  view.legal.find((action) => action.type === 'discard' && action.riichi) ?? discardDrawn(view);

/** Plays on, the learner discarding what they draw, until the learner sees what is wanted. */
function playUntil(script: WallScript, isWanted: (view: PlayerView) => boolean): PlayerView {
  let state = createMatch(rulesFor(4, 'east'), 1, script);
  for (;;) {
    const seat = seatsToAct(state)[0]!;
    const view = viewFor(state, seat);
    if (seat === LEARNER && isWanted(view)) return view;
    const action = seat === LEARNER ? discardDrawn(view) : riichiIfPossible(view);
    state = applyAction(state, seat, action).state;
  }
}

const firstTurn = (hand: string, draws: string) => playUntil({ hands: [hand], draws }, () => true);

const idOf = (view: PlayerView, code: string) =>
  view.hand.find((tile) => codeOf(tile) === code)!.id;

it('asks about the tiles that belong to no block, without naming the move', () => {
  const { nudge, blocks } = advise(firstTurn('234p345p678s99m1z4s', '3z'));
  expect(nudge!.en).toMatch(/belong.* to no block/);
  expect(nudge!.en).not.toMatch(/Discard/);
  expect(blocks!.missing).toBe(2);
});

it('names who is dangerous and drops the blocks while folding', () => {
  const view = playUntil(
    { hands: ['2468m3468p24688s', '234p345p678s56s99m'], draws: '5z1z' },
    ({ players, turn }) => turn === LEARNER && players[1]!.riichi,
  );
  const { nudge, blocks, helpful } = advise(view);
  expect(nudge!.en).toMatch(/^Right may be about to win/);
  expect(nudge!.de).toMatch(/^Rechts könnte/);
  expect(blocks).toBeNull();
  expect(helpful).toEqual([]);
});

it('asks about the block and the yaku when a discard can be taken', () => {
  const view = playUntil({ hands: ['55p234s678s99m123z'], draws: '1z5p' }, ({ offered }) =>
    Boolean(offered),
  );
  expect(advise(view).nudge!.en).toMatch(/Would \{5p\} finish a block\?.*yaku\?/);
});

it('talks about pairs when the hand is closer to Seven Pairs', () => {
  const { nudge, blocks } = advise(firstTurn('11m44m99p22s66s3z5z7z', '9m'));
  expect(nudge!.en).toMatch(/chiitoitsu/);
  expect(blocks).toBeNull();
});

it('talks about blocks when no other kind of hand is near', () => {
  const { nudge, blocks } = advise(firstTurn('147m258p369s1234z', '5z'));
  expect(nudge!.en).toMatch(/belong to no block/);
  expect(blocks).not.toBeNull();
});

it('says what another discard would cost', () => {
  const view = firstTurn('234p345p678s56s99m', '1z');
  const advice = advise(view);
  expect(advice.action).toMatchObject({ riichi: true, tileId: idOf(view, '1z') });
  expect(compareDiscard(view, advice, idOf(view, '9m'))!.en).toMatch(/one step further/);
  expect(compareDiscard(view, advice, idOf(view, '1z'))).toBeNull();
});

const callIfOffered = (view: PlayerView): Action =>
  view.legal.find(({ type }) => type === 'chi' || type === 'pon') ?? discardDrawn(view);

/** Plays until the learner has to discard right after their calls. */
function afterCalls(script: WallScript, calls: number): PlayerView {
  let state = createMatch(rulesFor(4, 'east'), 1, script);
  for (;;) {
    const seat = seatsToAct(state)[0]!;
    const view = viewFor(state, seat);
    const own = view.players[LEARNER]!;
    if (seat === LEARNER && own.melds.length === calls && view.turn === LEARNER) return view;
    const action = seat === LEARNER ? callIfOffered(view) : discardDrawn(view);
    state = applyAction(state, seat, action).state;
  }
}

it('never compares with a tile that Kuikae forbids', () => {
  const view = afterCalls({ hands: ['67888p456s234m99m'], draws: '1z2z3z5p' }, 1);
  const allowed = new Set(
    view.legal.flatMap((action) => (action.type === 'discard' ? [action.tileId] : [])),
  );
  const forbidden = view.hand.filter(({ id }) => !allowed.has(id));
  expect(forbidden.length).toBeGreaterThan(0);
  const advice = advise(view);
  for (const { id } of forbidden) expect(compareDiscard(view, advice, id)).toBeNull();
  for (const tile of forbidden) {
    expect(compareDiscard(view, advice, null)?.en).not.toContain(`{${codeOf(tile)}}`);
  }
});

it('explains that a complete open hand without a yaku may not win', () => {
  const view = afterCalls({ hands: ['23p789p456s999m11z'], draws: '2z3z5z1p' }, 1);
  const { nudge, reason } = advise(view);
  expect(view.legal.some(({ type }) => type === 'tsumo')).toBe(false);
  expect(nudge!.en).toMatch(/complete.*without a yaku/);
  expect(reason.en).toMatch(/without a yaku/);
});

it('only calls another discard just as good when it keeps the same value', () => {
  const view = playUntil({ hands: ['234p34778s12m99m5z'], draws: '1z', dora: '4z' }, () => true);
  const advice = advise(view);
  const advised = view.hand.find(
    ({ id }) => 'tileId' in advice.action && id === advice.action.tileId,
  );
  const [other] = [idOf(view, '1z'), idOf(view, '5z')].filter((id) => id !== advised!.id);
  expect(compareDiscard(view, advice, other!)!.en).toMatch(/worth more/);
});
