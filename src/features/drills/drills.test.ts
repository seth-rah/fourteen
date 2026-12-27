import { screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fill } from '../../content/fill';
import { parseRichText } from '../../content/richText';
import { bestArrangement, isFinishable, shapeKind } from '../../engine/arrangement';
import { createRng } from '../../engine/rng';
import { scoreReadings, scoreWin } from '../../engine/score';
import { shanten, waits } from '../../engine/shape';
import {
  compareCodes,
  parseTiles,
  TILE_KINDS,
  tileKindOf,
  TILE_TYPES,
  type TileCode,
} from '../../engine/tiles';
import { tileKindNames, tileName } from '../../content/tileNames';
import { ui } from '../../content/ui';
import { inFu, inHan } from '../../content/units';
import { wording } from '../../content/wording.testkit';
import { yakuEntries } from '../../content/yaku';
import type { WrongAnswer } from '../../content/question';
import type { Text } from '../../content/types';
import { explainWin } from '../../explain/explainWin';
import type { BlockCard, Card, QuestionCard } from './card';
import { drillById, drills } from './drills';
import { dealRound } from './round';

const CARDS = 1000;
const RARE_CASE_CARDS = 4000;

const isQuestion = (card: Card): card is QuestionCard => 'options' in card;

const questionDrills = drills.filter(({ id }) => id !== 'blocks');

describe.each(questionDrills)('$id', ({ makeCard }) => {
  it('always has three different answers and an explanation in both languages', () => {
    const rng = createRng(7);
    for (let index = 0; index < CARDS; index++) {
      const card = makeCard(rng, index % 2 === 1, TILE_KINDS) as QuestionCard;
      for (const language of ['en', 'de'] as const) {
        const answers = card.options.map((option) =>
          'tiles' in option ? option.tiles : option.label[language],
        );
        expect(new Set(answers).size, answers.join()).toBe(3);
        const [, ...wrong] = card.options;
        for (const reason of [card.why, ...wrong.map(({ whyNot }) => whyNot)]) {
          expect(reason[language].length).toBeGreaterThan(0);
          expect(() => parseRichText(reason[language])).not.toThrow();
        }
        expect(new Set(wrong.map(({ whyNot }) => whyNot[language])).size, answers.join()).toBe(2);
      }
    }
  });
});

const dealtCards = new Map<string, QuestionCard[]>();

function cardsOf(id: string, count = CARDS): QuestionCard[] {
  const known = dealtCards.get(id) ?? [];
  if (known.length >= count) return known.slice(0, count);
  const rng = createRng(11);
  const { makeCard } = drills.find((drill) => drill.id === id)!;
  const cards = Array.from({ length: count }, (_, index) =>
    makeCard(rng, index % 2 === 1, TILE_KINDS),
  ).filter(isQuestion);
  dealtCards.set(id, cards);
  return cards;
}

const tilesOf = ({ tiles }: QuestionCard) => parseTiles(tiles![0]!.replaceAll('|', ''));

it('asks for a tile that completes the hand, and only one answer does', () => {
  for (const card of cardsOf('hands')) {
    const hand = tilesOf(card);
    expect(hand).toHaveLength(13);
    const waiting = waits(hand, 4);
    const completes = card.options.map(
      (option) => 'tiles' in option && waiting.some((type) => type === option.tiles),
    );
    expect(completes).toEqual([true, false, false]);
    for (const option of card.options.slice(1)) {
      const added = 'tiles' in option ? [...hand, ...parseTiles(option.tiles)] : [];
      expect(shanten(added), `${card.tiles} with ${added.at(-1)}`).toBeGreaterThanOrEqual(0);
    }
  }
});

const isSorted = (tiles: TileCode[]) =>
  tiles.every((tile, index) => index === 0 || compareCodes(tiles[index - 1]!, tile) <= 0);

it('shows every hand sorted by Man, Pin, Sou, winds and dragons', () => {
  for (const { id } of questionDrills) {
    for (const { tiles, win } of cardsOf(id)) {
      if (win) expect(isSorted(win.input.concealed)).toBe(true);
      for (const part of tiles?.[0]?.split('|') ?? [])
        expect(isSorted(parseTiles(part))).toBe(true);
      const starts = tiles?.[0]?.split('|').map((part) => parseTiles(part)[0]!) ?? [];
      expect(isSorted(starts), tiles?.join()).toBe(true);
    }
  }
});

it('never asks about the same thing twice in a round', () => {
  for (const drill of drills) {
    for (let seed = 1; seed <= 40; seed++) {
      const topics = dealRound(drill, createRng(seed), TILE_KINDS).map(({ topic }) => topic);
      expect(new Set(topics).size, `${drill.id}: ${topics}`).toBe(drill.cards);
    }
  }
});

it('never repeats a tile right away when there are only three to read', () => {
  const reading = drills.find(({ id }) => id === 'reading')!;
  for (let seed = 1; seed <= 100; seed++) {
    const topics = dealRound(reading, createRng(seed), ['dragons']).map(({ topic }) => topic);
    expect(topics.every((topic, index) => topic !== topics[index - 1])).toBe(true);
  }
});

it('makes block cards that end in a full hand with exactly one pair', () => {
  const { makeCard } = drills.find(({ id }) => id === 'blocks')!;
  const rng = createRng(5);
  for (let index = 0; index < 200; index++) {
    const isHard = index % 2 === 1;
    const { blocks: hand } = makeCard(rng, isHard, TILE_KINDS) as BlockCard;
    const arrangement = bestArrangement(hand);
    const { blocks, missing } = arrangement;
    expect(isFinishable(arrangement)).toBe(true);
    expect(hand).toHaveLength(13);
    expect(missing).toBeLessThanOrEqual(isHard ? 2 : 1);
    expect(blocks.filter((block) => shapeKind(block) === 'pair')).toHaveLength(1);
  }
});

it.each([[['pin']], [['dragons']], [['man', 'winds']], [['sou', 'dragons']]] as const)(
  'only uses the chosen tiles for reading without marks: %s',
  (kinds) => {
    const { makeCard } = drills.find(({ id }) => id === 'reading')!;
    const chosen = TILE_TYPES.filter((type) => kinds.some((kind) => kind === tileKindOf(type)));
    const names = chosen.map((type) => tileName(type).en);
    const rng = createRng(3);
    for (let index = 0; index < 300; index++) {
      const { tiles, options } = makeCard(rng, index % 2 === 1, kinds) as QuestionCard;
      expect(chosen).toContain(tiles![0]);
      for (const option of options) expect(names).toContain('label' in option && option.label.en);
    }
  },
);

const numbersIn = ({ en }: Text) => en.replace(/\{[^}]*\}/g, '').match(/\d+/g);

it('asks for the discard that leads to tenpai fastest, and never ranks finished waits', () => {
  for (const card of cardsOf('discards', 100)) {
    const hand = tilesOf(card);
    const speeds = new Map(
      [...new Set(hand)].map((tile) => {
        const rest = hand.toSpliced(hand.indexOf(tile), 1);
        const distance = shanten(rest);
        const helpful = TILE_TYPES.filter(
          (type) => hand.filter((held) => held === type).length < 4,
        ).filter((type) => shanten([...rest, type]) < distance);
        const copies = helpful.reduce(
          (sum, type) => sum + 4 - hand.filter((held) => held === type).length,
          0,
        );
        return [tile, { distance, copies }];
      }),
    );
    const [right] = card.options.map((option) => 'tiles' in option && option.tiles);
    const best = speeds.get(right as TileCode)!;
    expect(best.distance).toBeGreaterThan(0);
    expect(numbersIn(card.why)).toContain(String(best.copies));
    for (const option of card.options.slice(1) as WrongAnswer[]) {
      const { distance, copies } = speeds.get(
        'tiles' in option ? (option.tiles as TileCode) : '1m',
      )!;
      expect(numbersIn(option.whyNot)).toContain(
        String(distance > best.distance ? distance : copies),
      );
    }
    for (const [tile, { distance, copies }] of speeds) {
      if (tile === right) continue;
      const isSlower =
        distance > best.distance || (distance === best.distance && copies < best.copies);
      expect(isSlower, `${card.tiles}: ${tile}`).toBe(true);
    }
  }
});

it('says that pure tile efficiency is only about speed', async () => {
  await openDrill('discards');
  expect(screen.getByRole('heading', { name: drillById('discards')!.title.en })).toBeVisible();
  expect(screen.getByText(wording(drillById('discards')!.note!))).toBeVisible();
});

it('counts shanten correctly', () => {
  for (const card of cardsOf('shanten')) {
    const distance = shanten(tilesOf(card));
    const name = distance === 0 ? 'Tenpai' : String(distance);
    expect(card.options[0]).toMatchObject({ label: { en: expect.stringContaining(name) } });
  }
});

const SITUATIONAL = [
  'riichi',
  'double-riichi',
  'ippatsu',
  'menzen-tsumo',
  'haitei',
  'houtei',
  'rinshan',
  'chankan',
  'tenhou',
  'chiihou',
  'kazoe-yakuman',
];

it('asks about every yaku that depends on the tiles, and about none too often', () => {
  const asked = cardsOf('yaku', RARE_CASE_CARDS).filter(({ win }) => win);
  const counts = Map.groupBy(asked, ({ topic }) => topic);
  const expected = yakuEntries
    .filter(({ tab }) => tab !== 'bonus' && tab !== 'ryuukyoku')
    .map(({ id }) => id)
    .filter((id) => !SITUATIONAL.includes(id));
  expect([...counts.keys()].sort()).toEqual([...expected].sort());
  for (const [id, cards] of counts) {
    expect(cards.length / asked.length, id).toBeLessThan(0.1);
  }
});

it('asks for the most valuable yaku only when a hand has a cheaper one too', () => {
  const whenAsked = new Map<string, Set<boolean>>();
  cardsOf('yaku', RARE_CASE_CARDS).forEach(({ win, topic, question }) => {
    if (!win) return;
    const worth = new Map(
      explainWin(win)
        .steps.filter(({ isYaku }) => isYaku)
        .map(({ term, han, yakuman }) => [term as string, yakuman * 100 + han]),
    );
    expect(worth.size).toBeLessThanOrEqual(2);
    const own = worth.get(topic)!;
    worth.delete(topic);
    const isBest = [...worth.values()].every((han) => han < own);
    expect(Math.max(own, ...worth.values())).toBe(own);
    const situations = whenAsked.get(question.en) ?? new Set();
    whenAsked.set(question.en, situations.add(worth.size > 0 && isBest));
  });
  expect([...whenAsked.values()].map((situations) => [...situations])).toEqual(
    expect.arrayContaining([[true], [false]]),
  );
  expect(whenAsked.size).toBe(2);
});

it('starts with hands that have a single yaku', () => {
  const { makeCard } = drills.find(({ id }) => id === 'yaku')!;
  const rng = createRng(8);
  for (let index = 0; index < 500; index++) {
    const { win } = makeCard(rng, false, TILE_KINDS) as QuestionCard;
    if (!win) continue;
    const yaku = explainWin(win).steps.filter(({ isYaku }) => isYaku);
    expect(new Set(yaku.map(({ term }) => term)).size).toBe(1);
  }
});

it('never calls a yaku wrong that another reading of the hand contains', () => {
  const twins = cardsOf('yaku', RARE_CASE_CARDS)
    .filter(({ win }) => win)
    .filter(({ win, options }) =>
      options
        .slice(1)
        .some(
          (option) =>
            'label' in option &&
            option.label.en.startsWith('Iipeikou') &&
            scoreReadings(win!.input).some(({ reading }) =>
              reading.yaku.some(({ name }) => name === 'iipeiko'),
            ),
        ),
    );
  expect(twins).toEqual([]);
});

it('asks for points without giving han and fu away, and names them with the result', async () => {
  await openDrill('points');
  const anyHan = inHan('\\d+').en;
  const anyFu = inFu('\\d+').en;
  expect(document.body).not.toHaveTextContent(new RegExp(`${anyHan}|${anyFu}`));
  const answers = within(screen.getByRole('group', { name: ui.answers.en })).getAllByRole('button');
  await userEvent.click(answers[0]!);
  expect(screen.getByText(new RegExp(`${anyHan}, ${anyFu}, .*(Ron|Tsumo)`))).toBeVisible();
});

it('starts counting points with hands of few han and fu', () => {
  const rng = createRng(5);
  const { makeCard } = drills.find(({ id }) => id === 'points')!;
  for (let index = 0; index < 100; index++) {
    const { win } = makeCard(rng, false, TILE_KINDS) as QuestionCard;
    expect(win!.han).toBeLessThanOrEqual(4);
    expect(win!.fu).toBeLessThanOrEqual(40);
  }
});

it('says why an open hand without extra fu counts as 30', () => {
  const lifted = cardsOf('fu', RARE_CASE_CARDS).filter(
    ({ win }) => win!.fu === 30 && win!.reading.rawFu === 20,
  );
  expect(lifted.length).toBeGreaterThan(0);
  for (const { why } of lifted) expect(why.en).toMatch(wording(fill(ui.fuOpenMinimum, { fu: 30 })));
});

it('asks for the han and fu that scoring gives', () => {
  for (const { win, options } of cardsOf('han')) {
    expect(options[0]).toMatchObject({ label: inHan(scoreWin(win!.input)!.han) });
  }
  for (const { win, options, why } of cardsOf('fu')) {
    const { fu } = scoreWin(win!.input)!;
    expect(options[0]).toMatchObject({ label: inFu(fu) });
    const { rawFu } = win!.reading;
    const [, terms = `${rawFu}`] = why.en.match(/([\d +]+) = /) ?? [];
    const added = terms.split(' + ').reduce((total, part) => total + Number(part), 0);
    expect(added, why.en).toBe(rawFu);
    expect(why.en).toContain(`${rawFu}`);
  }
});

async function openDrill(id: string) {
  vi.resetModules();
  document.body.innerHTML = '';
  history.replaceState(null, '', `/#/drills/${id}`);
  const { default: App } = await import('../../App.svelte');
  const { render } = await import('@testing-library/svelte');
  render(App);
}

beforeEach(() => localStorage.clear());

describe('reading without marks', () => {
  const choice = (name: string) => screen.getByRole('checkbox', { name });
  const answers = () =>
    within(screen.getByRole('group', { name: ui.answers.en }))
      .getAllByRole('button')
      .map((option) => option.textContent.trim());

  const start = () => userEvent.click(screen.getByRole('button', { name: ui.startGame.en }));

  it('asks for the tiles before the first question and remembers the choice', async () => {
    await openDrill('reading');
    expect(screen.queryByRole('group', { name: ui.answers.en })).not.toBeInTheDocument();
    for (const kind of ['pin', 'man', 'winds', 'dragons'] as const) {
      await userEvent.click(choice(tileKindNames[kind].en));
    }
    expect(choice('Pin')).toBeDisabled();
    await start();
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    for (const name of answers()) expect(name).toMatch(/ Pin$/);

    await openDrill('reading');
    expect(choice('Pin')).toBeChecked();
    expect(choice('Man')).not.toBeChecked();
    await start();
    for (const name of answers()) expect(name).toMatch(/ Pin$/);
  });
});

it('says before sorting that one of the five blocks stays unfinished', async () => {
  await openDrill('blocks');
  expect(screen.getByText(wording(ui.oneBlockUnfinished))).toBeVisible();
});

it('names the kinds of tiles in German', async () => {
  localStorage.setItem('fourteen', JSON.stringify({ version: 1, settings: { language: 'de' } }));
  await openDrill('reading');
  for (const name of [tileKindNames.winds.de, tileKindNames.dragons.de]) {
    expect(screen.getByRole('checkbox', { name })).toBeVisible();
  }
});

describe('a round', () => {
  beforeEach(() => openDrill('tiles'));

  async function answer(isRight: boolean): Promise<string> {
    const shown = screen.getAllByRole('img').at(0)!.getAttribute('aria-label')!;
    const answers = within(screen.getByRole('group', { name: ui.answers.en })).getAllByRole(
      'button',
    );
    await userEvent.click(
      answers.find((option) => (option.textContent.trim() === shown) === isRight)!,
    );
    expect(screen.getByText(isRight ? ui.right.en : ui.wrong.en)).toBeVisible();
    expect(screen.getByText(new RegExp(`= ${shown}`))).toBeVisible();
    expect(screen.queryAllByText(wording(ui.comesBack))).toHaveLength(isRight ? 0 : 1);
    await userEvent.click(screen.getByRole('button', { name: ui.continue.en }));
    expect(document.body).not.toHaveFocus();
    return shown;
  }

  it('starts every card at the top of the page', async () => {
    const scrolledTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    await answer(true);
    expect(scrolledTo).toHaveBeenLastCalledWith(0, 0);
    scrolledTo.mockRestore();
  });

  it('brings a missed card back at the end and keeps the best score', async () => {
    const missed = await answer(false);
    for (let card = 1; card < 10; card++) await answer(true);
    expect(screen.getByText(wording(ui.onceMore))).toBeVisible();
    expect(await answer(true)).toBe(missed);
    expect(screen.getByRole('status')).toHaveTextContent(
      fill(ui.drillResult, { score: 9, total: 10 }).en,
    );
    await userEvent.click(screen.getByRole('link', { name: ui.allDrills.en }));
    expect(
      await screen.findByRole('link', {
        name: new RegExp(`${drillById('tiles')!.title.en}.*${ui.best.en}\\s*9/10`),
      }),
    ).toBeVisible();
  });
});
