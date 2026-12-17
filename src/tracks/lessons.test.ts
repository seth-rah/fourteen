import { describe, expect, it } from 'vitest';
import { parseRichText } from '../content/richText';
import type { Text } from '../content/types';
import { bestArrangement, isFinishable } from '../engine/arrangement';
import { blockShape, splitIntoBlocks } from '../engine/shape';
import { bestDiscard, discardSolo, isSoloWon, startSolo } from '../engine/solo';
import { applyAction, createMatch, seatsToAct } from '../engine/match';
import { rulesFor } from '../engine/rules';
import type { MatchState } from '../engine/state';
import { codeOf, parseTiles, type TileCode } from '../engine/tiles';
import { forcedAction, viewFor } from '../engine/view';
import { lessonsOf, tracks } from './index';
import { isExpected, LEARNER, scriptedRival } from './tableScript';
import type { Screen, SoloScreen, TableScreen } from './types';

const screens = tracks.flatMap((track) =>
  lessonsOf(track).flatMap((lesson) =>
    lesson.screens.map((screen, index) => ({ name: `${track.id}/${lesson.id}/${index}`, screen })),
  ),
);

function textsOf(screen: Screen): Text[] {
  if (screen.type === 'pick') return [screen.text, screen.why];
  if (screen.type !== 'table') return [screen.text];
  const ending = screen.ending ? [screen.ending] : [];
  return [screen.text, ...screen.moves.map(({ say }) => say), ...ending];
}

describe('lesson screens', () => {
  it('say at most two sentences', () => {
    for (const { name, screen } of screens) {
      for (const source of textsOf(screen).flatMap((text) => Object.values(text))) {
        const sentences = source.match(/[.?!](\s|$)/g) ?? [];
        expect(sentences.length, `${name}: ${source}`).toBeLessThanOrEqual(2);
      }
    }
  });

  it('contain only valid tiles and links', () => {
    for (const { name, screen } of screens) {
      for (const source of textsOf(screen).flatMap((text) => Object.values(text))) {
        expect(() => parseRichText(source), name).not.toThrow();
      }
      const rows = 'tiles' in screen ? [screen.tiles ?? []].flat() : [];
      for (const row of rows) expect(() => row.split('|').map(parseTiles), name).not.toThrow();
    }
  });

  it('can be solved', () => {
    for (const { name, screen } of screens) {
      if (screen.type === 'blocks') {
        const arrangement = bestArrangement(parseTiles(screen.tiles));
        const { blocks, missing } = arrangement;
        expect(isFinishable(arrangement), name).toBe(true);
        expect(missing, name).toBeLessThanOrEqual(1);
        expect(blocks.filter((block) => blockShape(block) === 'pair').length, name).toBe(1);
      }
      if (screen.type === 'build') {
        const tiles = parseTiles(screen.tiles);
        const size = screen.goal === 'pair' ? 2 : 3;
        const picks = tiles.flatMap((a, i) =>
          tiles.flatMap((b, j) =>
            size === 2
              ? j > i
                ? [[a, b]]
                : []
              : tiles.slice(j + 1).map((c) => (j > i ? [a, b, c] : [])),
          ),
        );
        expect(
          picks.some((pick) => blockShape(pick) === screen.goal),
          name,
        ).toBe(true);
      }
    }
  });
});

const soloScreens = screens.filter(
  (listed): listed is { name: string; screen: SoloScreen } => listed.screen.type === 'solo',
);

it.each(soloScreens)('$name is always won with sensible discards', ({ screen }) => {
  for (let seed = 0; seed < 200; seed++) {
    let state = startSolo({ ...screen.setup, seed });
    while (!isSoloWon(state)) {
      state = discardSolo(state, bestDiscard(state).id);
      expect(state.draws).toBeLessThanOrEqual(30);
    }
  }
});

describe('hands to build alone', () => {
  const READABLE_IN_ONE_SUIT = 9;
  const LARGEST_HAND_IN_ONE_SUIT = 8;

  function expectReadable(tiles: TileCode[], name: string) {
    const suits = tiles.map((tile) => tile.charAt(1));
    const sizeOf = (suit: string) => suits.filter((other) => other === suit).length;
    for (const suit of ['m', 'p', 's']) {
      expect(sizeOf(suit), name).toBeLessThanOrEqual(READABLE_IN_ONE_SUIT);
    }
    if (tiles.length > LARGEST_HAND_IN_ONE_SUIT)
      expect(new Set(suits).size, name).toBeGreaterThan(1);
  }

  it.each(soloScreens)('$name never turns into a puzzle of one suit', ({ name, screen }) => {
    for (let seed = 0; seed < 200; seed++) {
      let state = startSolo({ ...screen.setup, seed });
      expectReadable(state.hand.map(codeOf), name);
      while (!isSoloWon(state)) {
        state = discardSolo(state, bestDiscard(state).id);
        expectReadable(state.hand.map(codeOf), name);
      }
    }
  });

  it('are just as readable when they only have to be sorted', () => {
    for (const { name, screen } of screens) {
      if (screen.type === 'blocks') expectReadable(parseTiles(screen.tiles), name);
    }
  });
});

const tableScreens = screens.filter(
  (listed): listed is { name: string; screen: TableScreen } => listed.screen.type === 'table',
);

/** Follows the instructions of a scripted hand and reports every button the learner was offered. */
function followInstructions(screen: TableScreen): { state: MatchState; offered: Set<string> } {
  const decide = scriptedRival(screen);
  const offered = new Set<string>();
  const moves = [...screen.moves];
  let state = createMatch(rulesFor(screen.players ?? 4, 'east'), 1, screen.script);
  while (state.phase.type === 'turn' || state.phase.type === 'claims') {
    const seat = seatsToAct(state)[0]!;
    const view = viewFor(state, seat);
    if (seat !== LEARNER) {
      state = applyAction(state, seat, decide(view)).state;
      continue;
    }
    const forced = forcedAction(view);
    if (!forced && moves.length === 0) break;
    view.legal.forEach(({ type }) => offered.add(type));
    const move = forced ? undefined : moves.shift()!.move;
    const action = forced ?? view.legal.find((legal) => isExpected(move!, legal, view));
    if (!action) {
      throw new Error(`${JSON.stringify(move)} is not possible: ${JSON.stringify(view.legal)}`);
    }
    state = applyAction(state, LEARNER, action).state;
  }
  expect(moves).toHaveLength(0);
  return { state, offered };
}

describe('hands at the table', () => {
  it.each(tableScreens)('$name works out by following its instructions', ({ screen }) => {
    const { state } = followInstructions(screen);
    const asksForWin = screen.moves.some(
      ({ move }) => 'press' in move && (move.press === 'ron' || move.press === 'tsumo'),
    );
    if (!asksForWin) return;
    expect(state.phase).toMatchObject({
      type: 'handEnd',
      end: { outcome: { type: 'win', wins: [{ seat: LEARNER }] } },
    });
  });

  it('never offer Pon, Chi or Kan before they are taught', () => {
    for (const { name, screen } of tableScreens.filter((listed) =>
      ['turns', 'ron-tsumo', 'furiten', 'riichi-table', 'dora'].some((lesson) =>
        listed.name.startsWith(`standard/${lesson}/`),
      ),
    )) {
      const { offered } = followInstructions(screen);
      for (const call of ['pon', 'chi', 'kan']) expect(offered, name).not.toContain(call);
    }
  });

  it('show a complete hand that may not win without a yaku', () => {
    const { screen } = tableScreens.find(({ name }) => name.includes('/no-yaku-trap/'))!;
    const { state, offered } = followInstructions(screen);
    const { river, hand: held, drawnId } = state.players[LEARNER]!;
    const beforeDrawing = held.filter(({ id }) => id !== drawnId);
    const hand = [...beforeDrawing, river.at(-1)!.tile].map(({ type }) => type);
    expect(splitIntoBlocks(hand)).not.toBeNull();
    expect(offered).not.toContain('tsumo');
    expect(offered).not.toContain('ron');
  });

  it('show how Riichi can force you to pay', () => {
    const { screen } = tableScreens.find(
      (listed) => listed.name.includes('/riichi-table/') && listed.screen.rivalRiichi,
    )!;
    expect(followInstructions(screen).state.phase).toMatchObject({
      end: { outcome: { type: 'win', wins: [{ seat: 1, from: LEARNER }] } },
    });
  });
});
