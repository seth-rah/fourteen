import { expect, it } from 'vitest';
import { coachTexts } from '../content/coach';
import { fill } from '../content/fill';
import { sentenceNames } from '../content/positions';
import { ui } from '../content/ui';
import { oneOf, wording } from '../content/wording.testkit';
import { applyAction, createMatch, seatsToAct } from '../engine/match';
import { firstGameRules, rulesFor } from '../engine/rules';
import type { Action } from '../engine/state';
import { codeOf, typeOf } from '../engine/tiles';
import { viewFor, type PlayerView } from '../engine/view';
import type { WallScript } from '../engine/wall';
import { discardOptions } from './analysis';
import { playBotMatch } from './botMatches.testkit';
import { advise, compareDiscard } from './coach';

const LEARNER = 0;

const nudges = coachTexts.nudge;
const asksAboutLooseTiles = oneOf(nudges.loose, nudges.looseOne);

const discardDrawn = ({ legal, drawnId }: PlayerView): Action =>
  legal.find((action) => action.type === 'discard' && action.tileId === drawnId) ?? {
    type: 'pass',
  };

const riichiIfPossible = (view: PlayerView): Action =>
  view.legal.find((action) => action.type === 'discard' && action.riichi) ?? discardDrawn(view);

/** Plays on, the learner discarding what they draw, until the learner sees what is wanted. */
function playUntil(
  script: WallScript,
  isWanted: (view: PlayerView) => boolean,
  rules = rulesFor(4, 'east'),
): PlayerView {
  let state = createMatch(rules, 1, script);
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
  expect(nudge!.en).toMatch(asksAboutLooseTiles);
  expect(nudge!.en).not.toMatch(wording(ui.discardTile));
  expect(blocks!.missing).toBe(2);
});

it('names who is dangerous and drops the blocks while folding', () => {
  const view = playUntil(
    { hands: ['2468m3468p24688s', '234p345p678s56s99m'], draws: '5z1z' },
    ({ players, turn }) => turn === LEARNER && players[1]!.riichi,
  );
  const { nudge, blocks, helpful } = advise(view);
  const asked = fill(nudges.fold, { who: sentenceNames.right });
  expect(nudge!.en).toBe(asked.en);
  expect(nudge!.de).toBe(asked.de);
  expect(blocks).toBeNull();
  expect(helpful).toEqual([]);
});

it('asks about the block and the yaku when a discard can be taken', () => {
  const view = playUntil({ hands: ['55p234s678s99m123z'], draws: '1z5p' }, ({ offered }) =>
    Boolean(offered),
  );
  expect(advise(view).nudge!.en).toBe(fill(nudges.offer, { tile: '{5p}' }).en);
});

it('talks about pairs when the hand is closer to Seven Pairs', () => {
  const { nudge, blocks } = advise(firstTurn('11m44m99p22s66s3z5z7z', '9m'));
  expect(nudge!.en).toBe(nudges.pairs.en);
  expect(blocks).toBeNull();
});

it('talks about blocks when no other kind of hand is near', () => {
  const { nudge, blocks } = advise(firstTurn('147m258p369s1234z', '5z'));
  expect(nudge!.en).toMatch(asksAboutLooseTiles);
  expect(blocks).not.toBeNull();
});

it('says what another discard would cost', () => {
  const view = firstTurn('234p345p678s56s99m', '1z');
  const advice = advise(view);
  expect(advice.action).toMatchObject({ riichi: true, tileId: idOf(view, '1z') });
  expect(compareDiscard(view, advice, idOf(view, '9m'))!.en).toMatch(
    wording(coachTexts.compare.slower),
  );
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
  expect(nudge!.en).toBe(nudges.noYaku.en);
  expect(reason.en).toBe(coachTexts.noYaku.en);
});

it('sees the yaku of a hand that a call has just completed', () => {
  const view = afterCalls({ hands: ['23p789p456s555z11z'], draws: '2z3z4z1p' }, 1);
  const { nudge, reason } = advise(view);
  expect(nudge?.en).not.toBe(nudges.noYaku.en);
  expect(reason.en).toMatch(wording(coachTexts.tenpai));
});

it('only calls another discard just as good when it keeps the same value', () => {
  const view = playUntil({ hands: ['234p34778s12m99m5z'], draws: '1z', dora: '4z' }, () => true);
  const advice = advise(view);
  const advised = view.hand.find(
    ({ id }) => 'tileId' in advice.action && id === advice.action.tileId,
  );
  const [other] = [idOf(view, '1z'), idOf(view, '5z')].filter((id) => id !== advised!.id);
  expect(compareDiscard(view, advice, other!)!.en).toBe(
    `${fill(coachTexts.keep.dora, { tile: '{1z}' }).en}.`,
  );
});

/** Every decision in several matches between strong bots, as the player who takes it sees it. */
function decisionsOfBotMatches(matches: number): PlayerView[] {
  const decisions: PlayerView[] = [];
  for (let seed = 1; seed <= matches; seed++) {
    playBotMatch({
      players: 4,
      length: 'east',
      seed,
      levels: Array(4).fill('strong'),
      onAction: (state, seat) => decisions.push(viewFor(state, seat)),
    });
  }
  return decisions;
}

const turnsOfBotMatches = (matches: number): PlayerView[] =>
  decisionsOfBotMatches(matches).filter(({ offered }) => !offered);

it('speaks of keeping the hand closed only while it is closed', () => {
  const declined = decisionsOfBotMatches(8)
    .filter(({ offered, legal }) => offered && legal.some(({ type }) => type !== 'pass'))
    .map((view) => ({ isOpen: view.players[view.seat]!.melds.length > 0, advice: advise(view) }))
    .filter(({ advice }) => advice.action.type === 'pass');
  const reasonsWhen = (wanted: boolean) =>
    declined.filter(({ isOpen }) => isOpen === wanted).map(({ advice }) => advice.reason.en);
  expect(
    reasonsWhen(false).filter((reason) => reason === coachTexts.skipStayClosed.en),
  ).not.toHaveLength(0);
  expect(reasonsWhen(true)).not.toHaveLength(0);
  expect(reasonsWhen(true).filter((reason) => reason === coachTexts.skipStayClosed.en)).toEqual([]);
});

it('asks only questions whose answer is the advised move, and gives true reasons', () => {
  const seen = { loose: 0, extra: 0, fastest: 0 };
  for (const view of turnsOfBotMatches(4)) {
    const { action, nudge, blocks, reason } = advise(view);
    if (action.type !== 'discard' || !nudge) continue;
    const discard = codeOf(view.hand.find(({ id }) => id === action.tileId)!);
    if (asksAboutLooseTiles.test(nudge.en)) {
      seen.loose++;
      expect(blocks!.loose.map(typeOf)).toContain(typeOf(discard));
    }
    if (wording(nudges.extra).test(nudge.en)) {
      seen.extra++;
      const unfinished = blocks!.blocks.filter(({ length }) => length < 3).flat();
      expect(unfinished.map(typeOf)).toContain(typeOf(discard));
    }
    if (wording(coachTexts.speed.most).test(reason.en)) {
      seen.fastest++;
      const [first, second] = discardOptions(view);
      expect(typeOf(codeOf(first!.tile))).toBe(typeOf(discard));
      if (second!.shanten === first!.shanten) {
        expect(second!.usefulCount).toBeLessThan(first!.usefulCount);
      }
    }
  }
  expect(Math.min(...Object.values(seen))).toBeGreaterThan(20);
});

it('explains a weak block by what could still finish it', () => {
  const view = firstTurn('12p67p79p567s79s44z', '5s');
  const { action, nudge, reason } = advise(view);
  expect(nudge!.en).toBe(fill(nudges.extra, { n: 6, wanted: 5 }).en);
  const discard = codeOf(view.hand.find(({ id }) => 'tileId' in action && id === action.tileId)!);
  expect(reason.en).toContain(discard.charAt(0));
  expect(reason.en).toMatch(oneOf(coachTexts.why.spareBlock, coachTexts.why.weakestBlock));
});

it('asks what four equal tiles are good for when a Kan is advised', () => {
  const { action, nudge, blocks } = advise(firstTurn('234p345p678s1111z', '9m'));
  expect(action.type).toBe('kan');
  expect(nudge!.en).toBe(fill(nudges.fourAlike, { tile: '{1z}' }).en);
  expect(blocks!.blocks).toContainEqual(['1z', '1z', '1z', '1z']);
});

it('says why a possible Kan is not advised', () => {
  const needed = advise(firstTurn('333345p678s789m1z', '2z'));
  expect(needed.action.type).toBe('discard');
  expect(needed.aside!.en).toBe(fill(coachTexts.kanNeeded, { tile: '{3p}' }).en);

  const risky = playUntil(
    { hands: ['234p345p678s1111z', '234p345p678s56s99m'], draws: '9m5z9m9p1p2m' },
    ({ players, turn }) => turn === LEARNER && players[1]!.riichi,
  );
  expect(advise(risky).aside!.en).toBe(
    fill(coachTexts.kanRisky, { tile: '{1z}', who: sentenceNames.right }).en,
  );
});

it('warns that a discard leads to Furiten', () => {
  const waitsForDiscard = playUntil(
    { hands: ['234567m3458p68s1z'], draws: '8p9m9p4z7s', dora: '2z' },
    ({ turn, hand }) => turn === LEARNER && hand.some((tile) => codeOf(tile) === '7s'),
  );
  expect(advise(waitsForDiscard).reason.en).not.toMatch(wording(coachTexts.furitenAfter));

  const view = playUntil(
    { hands: ['234567m34588p6s1z'], draws: '8s1m9m9p7s', dora: '2z' },
    ({ turn, players }) => turn === LEARNER && players[LEARNER]!.river.length === 1,
  );
  const { action, reason } = advise(view);
  expect(action).toMatchObject({ type: 'discard', riichi: true });
  expect(reason.en).toMatch(wording(coachTexts.furitenAfter));
});

it('says that Furiten would normally block a Ron that the first game allows', () => {
  const script = { hands: ['234567m34588p67s'], draws: '8s1z5s', dora: '2z' };
  const canRon = ({ legal }: PlayerView) => legal.some(({ type }) => type === 'ron');
  const { action, reason } = advise(playUntil(script, canRon, firstGameRules()));
  expect(action.type).toBe('ron');
  expect(reason).toEqual(coachTexts.winFuriten);
});

it('never speaks of calls in the first game', () => {
  const spoken: string[] = [];
  playBotMatch({
    rules: firstGameRules(),
    seed: 7,
    levels: ['strong', 'strong', 'strong', 'strong'],
    onAction: (state, seat) => {
      const view = viewFor(state, seat);
      const advice = advise(view);
      const { nudge, reason, aside } = advice;
      const comparison = compareDiscard(view, advice, null);
      for (const text of [nudge, reason, aside, comparison]) if (text) spoken.push(text.en);
    },
  });
  expect(spoken.length).toBeGreaterThan(100);
  expect(spoken.filter((text) => /\b(pon|chi|kan|call\w*)\b/i.test(text))).toEqual([]);
});
