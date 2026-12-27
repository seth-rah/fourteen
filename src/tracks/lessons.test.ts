import { describe, expect, it } from 'vitest';
import { parseRichText, type Segment } from '../content/richText';
import { fullName, isYaku, leadingName, terms, type TermId } from '../content/terms';
import type { Text } from '../content/types';
import { bestArrangement, isFinishable, shapeKind } from '../engine/arrangement';
import { blockShape, groupShanten, shanten, splitIntoBlocks } from '../engine/shape';
import {
  bestDiscard,
  canDeclareRiichi,
  discardSolo,
  isSoloWon,
  startSolo,
  tilesAway,
  type SoloState,
} from '../engine/solo';
import { applyAction, createMatch, seatsToAct } from '../engine/match';
import { rulesFor } from '../engine/rules';
import type { MatchState } from '../engine/state';
import { codeOf, parseTiles, type TileCode } from '../engine/tiles';
import { forcedAction, viewFor } from '../engine/view';
import { lessonsOf, tracks } from './index';
import { standardTrack } from './standard';
import { isExpected, LEARNER, scriptedRival } from './tableScript';
import type { Screen, SkillId, SoloScreen, TableScreen } from './types';

const screens = tracks.flatMap((track) =>
  lessonsOf(track).flatMap((lesson) =>
    lesson.screens.map((screen, index) => ({ name: `${track.id}/${lesson.id}/${index}`, screen })),
  ),
);

function textsOf(screen: Screen): Text[] {
  if (screen.type === 'pick') {
    const [, ...wrongAnswers] = screen.options;
    return [screen.text, screen.why, ...wrongAnswers.map(({ whyNot }) => whyNot)];
  }
  if (screen.type !== 'table') return [screen.text];
  const ending = screen.ending ? [screen.ending] : [];
  return [screen.text, ...screen.moves.map(({ say }) => say), ...ending];
}

const LANGUAGES = ['en', 'de'] as const;

/** Yaku that lessons also use as the name of a button or an action. */
const ALSO_ACTIONS: TermId[] = ['riichi', 'kita'];

const yakuIds = (Object.keys(terms) as TermId[]).filter(
  (id) => isYaku(id) && !ALSO_ACTIONS.includes(id),
);

function readingLength(segments: Segment[], language: (typeof LANGUAGES)[number]): number {
  const TILE_LENGTH = 2;
  return segments.reduce((length, segment) => {
    if (segment.kind === 'text') return length + segment.text.length;
    if (segment.kind === 'tiles') return length + segment.tiles.length * TILE_LENGTH;
    const name = isYaku(segment.id) ? fullName(segment.id) : leadingName(terms[segment.id]);
    return length + (segment.label ?? name[language]).length;
  }, 0);
}

describe('lesson screens', () => {
  it('are short enough to read at a glance', () => {
    const LONGEST_TEXT = 140;
    const tooLong = screens.flatMap(({ name, screen }) =>
      textsOf(screen).flatMap((text) =>
        LANGUAGES.map((language) => ({
          name,
          text: text[language],
          length: readingLength(parseRichText(text[language]), language),
        })).filter(({ length }) => length > LONGEST_TEXT),
      ),
    );
    expect(tooLong).toEqual([]);
  });

  it('show only real blocks and loose tiles as parts of a hand', () => {
    const rowsOf = (screen: Screen): string[] => {
      if (screen.type === 'say') return screen.showsNoBlocks ? [] : (screen.tiles ?? []);
      return screen.type === 'pick' ? (screen.tiles ?? []) : [];
    };
    const impossibleParts = screens.flatMap(({ name, screen }) =>
      rowsOf(screen)
        .flatMap((row) => row.split('|'))
        .filter((part) => parseTiles(part).length > 1 && !shapeKind(parseTiles(part)))
        .map((part) => `${name}: ${part}`),
    );
    expect(impossibleParts).toEqual([]);
  });

  it('name every yaku together with its English meaning', () => {
    const unexplained = screens.flatMap(({ name, screen }) => {
      const texts = textsOf(screen).flatMap((text) => Object.values(text));
      const introduced = texts.flatMap((text) =>
        parseRichText(text).flatMap((segment) => (segment.kind === 'term' ? [segment.id] : [])),
      );
      const answers = screen.type === 'pick' ? screen.options : [];
      const isNamedInAnswer = (id: TermId) =>
        answers.some((answer) => 'label' in answer && answer.label.en === fullName(id).en);
      const words = texts
        .flatMap(parseRichText)
        .map((segment) => (segment.kind === 'text' ? segment.text : ''))
        .join(' ');
      return yakuIds
        .filter((id) => !introduced.includes(id) && !isNamedInAnswer(id))
        .filter((id) => new RegExp(`\\b${terms[id].jp}\\b`).test(words))
        .map((id) => `${name}: ${id}`);
    });
    expect(unexplained).toEqual([]);
  });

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

it.each(tracks)('$id teaches Riichi before any other yaku', (track) => {
  const order = lessonsOf(track).flatMap(({ teaches }) => teaches);
  const others: SkillId[] = ['tanyao', 'yakuhai', 'pinfu'];
  for (const skill of others.filter((other) => order.includes(other))) {
    expect(order.indexOf('riichi')).toBeLessThan(order.indexOf(skill));
  }
});

const soloScreens = screens.filter(
  (listed): listed is { name: string; screen: SoloScreen } => listed.screen.type === 'solo',
);

function playSensibly(state: SoloState): SoloState {
  const { id } = bestDiscard(state);
  return discardSolo(state, id, { riichi: canDeclareRiichi(state, id) });
}

it.each(tracks)('$id has a hand that is only won after declaring Riichi', (track) => {
  const riichiLesson = lessonsOf(track).find(({ teaches }) => teaches.includes('riichi'))!;
  const { setup } = riichiLesson.screens.find((screen) => screen.type === 'solo')!;
  let state = startSolo({ ...setup, seed: 1 });
  for (let turn = 0; turn < 30; turn++) {
    state = discardSolo(state, bestDiscard(state).id);
    expect(isSoloWon(state)).toBe(false);
  }
});

it.each(soloScreens)('$name leaves the player something to build', ({ screen }) => {
  for (let seed = 0; seed < 200; seed++) {
    expect(tilesAway(startSolo({ ...screen.setup, seed }))).toBeGreaterThan(0);
  }
});

it.each(soloScreens)('$name is about groups and a pair, not about a special hand', ({ screen }) => {
  const hand = parseTiles(screen.setup.hand ?? '');
  expect(shanten(hand)).toBe(groupShanten(hand));
});

it.each(soloScreens)('$name is always won with sensible discards', ({ screen }) => {
  for (let seed = 0; seed < 200; seed++) {
    let state = startSolo({ ...screen.setup, seed });
    while (!isSoloWon(state)) {
      state = playSensibly(state);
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
        state = playSensibly(state);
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

describe('full games', () => {
  const lessons = lessonsOf(standardTrack);
  const placeOf = (skill: SkillId) => lessons.findIndex(({ teaches }) => teaches.includes(skill));
  const games = lessons.flatMap(({ screens }, place) =>
    screens.flatMap((screen) => (screen.type === 'match' ? [{ place, screen }] : [])),
  );
  const calls = (['pon', 'chi', 'kan', 'kuikae'] as const).map(placeOf);

  it('start without calls before they are taught, and with them right afterwards', () => {
    expect(games.map(({ screen }) => Boolean(screen.isFirst))).toEqual([true, false]);
    expect(games[0]!.place).toBe(Math.min(...calls) - 1);
    expect(games[1]!.place).toBe(Math.max(...calls) + 1);
  });

  it('come before draws, defense and points are studied in detail', () => {
    for (const skill of ['draws', 'defense', 'points'] as const) {
      expect(placeOf(skill)).toBeGreaterThan(games[1]!.place);
    }
  });
});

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
