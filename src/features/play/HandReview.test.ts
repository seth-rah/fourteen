import { screen, within } from '@testing-library/dom';
import { render } from '@testing-library/svelte';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { linkTo } from '../../app/router.svelte';
import { mishapTexts } from '../../content/mishaps';
import { ui } from '../../content/ui';
import { wording } from '../../content/wording.testkit';
import { firstGameRules, rulesFor } from '../../engine/rules';
import type { Action } from '../../engine/state';
import { codeOf, type TileCode } from '../../engine/tiles';
import type { WallScript } from '../../engine/wall';
import { lessonsOf } from '../../tracks';
import { standardTrack } from '../../tracks/standard';
import { scriptedRival } from '../../tracks/tableScript';
import type { TableScreen } from '../../tracks/types';
import { Game } from './game.svelte';
import HandReview from './HandReview.svelte';
import LessonsToRepeat from './LessonsToRepeat.svelte';

type RivalRiichi = TableScreen['rivalRiichi'];

function sitDown(script: WallScript, rivalRiichi?: RivalRiichi, rules = rulesFor(4, 'east')): Game {
  const text = { en: '', de: '' };
  return new Game({
    rules,
    seed: 1,
    script,
    viewer: 0,
    decide: scriptedRival({ type: 'table', text, script, rivalRiichi, moves: [] }),
  });
}

const settle = () => vi.advanceTimersByTimeAsync(20_000);

const isOver = (game: Game) => ['handEnd', 'matchEnd'].includes(game.state.phase.type);

async function act(game: Game, fits: (action: Action) => boolean) {
  await settle();
  game.act(game.view.legal.find(fits)!);
  await settle();
}

const discard = (game: Game, code: TileCode) => {
  const { id } = game.view.hand.find((tile) => codeOf(tile) === code)!;
  return act(game, (action) => action.type === 'discard' && action.tileId === id);
};

const press = (game: Game, type: Action['type']) => act(game, (action) => action.type === type);

async function discardDrawnUntilOver(game: Game) {
  while (!isOver(game)) {
    const { legal, drawnId } = game.view;
    const drawn = legal.find((action) => action.type === 'discard' && action.tileId === drawnId);
    game.act(drawn ?? { type: 'pass' });
    await settle();
  }
}

const review = () => screen.queryByRole('region', { name: ui.handReview.en });

const linksIn = (container: HTMLElement) =>
  within(container)
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'));

const lessonTeaching = (skill: string) =>
  lessonsOf(standardTrack).find(({ teaches }) => teaches.some((taught) => taught === skill))!;

beforeEach(() => {
  vi.useFakeTimers();
  document.body.innerHTML = '';
});

afterEach(() => vi.useRealTimers());

async function playIntoFuriten(): Promise<Game> {
  const game = sitDown({ hands: ['234567m3458p68s1z'], draws: '8p9m9p4z7s5s1m2z5s', dora: '2z' });
  await discard(game, '8s');
  await discard(game, '1z');
  await press(game, 'tsumo');
  return game;
}

async function callWithoutYaku(): Promise<Game> {
  const game = sitDown({ hands: ['12m45789p67899s1z'], draws: '2z9m1p3m1s3p4z6p', dora: '3z' });
  await discard(game, '2z');
  await press(game, 'chi');
  await discard(game, '1z');
  await discardDrawnUntilOver(game);
  return game;
}

async function waitWithoutRiichi(): Promise<Game> {
  const game = sitDown({ hands: ['123p345p678s46s99m'], draws: '1z5s', dora: '3z' });
  await discard(game, '1z');
  await discardDrawnUntilOver(game);
  return game;
}

async function throwIntoRiichi(): Promise<Game> {
  const game = sitDown(
    { hands: ['2589m147p368s123z', '234678m56p22345s'], draws: '4z9m4z3z6z1p5z2z', dora: '1z' },
    { seat: 1, turn: 2 },
  );
  await discard(game, '4z');
  await discard(game, '6z');
  await discard(game, '4p');
  return game;
}

async function ronWhileFuriten(): Promise<Game> {
  const script = { hands: ['234567m34588p67s'], draws: '8s9m5s', dora: '2z' };
  const game = sitDown(script, undefined, firstGameRules());
  await discard(game, '8s');
  await press(game, 'ron');
  return game;
}

it.each([
  { id: 'furiten', play: playIntoFuriten, entry: 'furiten', skill: 'furiten' },
  { id: 'wonWhileFuriten', play: ronWhileFuriten, entry: 'furiten', skill: 'furiten' },
  { id: 'noYakuOpen', play: callWithoutYaku, entry: 'no-yaku', skill: 'no-yaku-trap' },
  { id: 'noYakuClosed', play: waitWithoutRiichi, entry: 'no-yaku', skill: 'needs-yaku' },
  { id: 'dealtIntoRiichi', play: throwIntoRiichi, entry: 'genbutsu', skill: 'defense' },
] as const)(
  'explains $id after the hand and leads to the dictionary and the lesson',
  async ({ id, play, entry, skill }) => {
    const { handMishaps, mishaps } = await play();
    render(HandReview, { mishaps: handMishaps });
    expect(within(review()!).getAllByText(wording(mishapTexts[id].story))).toHaveLength(1);
    expect(linksIn(review()!)).toContain(linkTo('dictionary', entry));
    expect(review()).toHaveTextContent(lessonTeaching(skill).title.en);

    render(LessonsToRepeat, { mishaps });
    const lessons = screen.getByRole('region', { name: ui.lessonsToRepeat.en });
    expect(linksIn(lessons)).toContain(linkTo('learn', 'standard', lessonTeaching(skill).id));
  },
);

it('names the own discard that blocked Ron', async () => {
  render(HandReview, { mishaps: (await playIntoFuriten()).handMishaps });
  const tiles = within(review()!).getAllByRole('img');
  expect(tiles.map((tile) => tile.getAttribute('aria-label'))).toEqual(['5 Sou', '8 Sou']);
});

it('stays silent when nothing went wrong', async () => {
  const game = sitDown({ hands: ['234567m34588p67s'], draws: '1z9m8s', dora: '2z' });
  await discard(game, '1z');
  await press(game, 'ron');
  render(HandReview, { mishaps: game.handMishaps });
  expect(review()).not.toBeInTheDocument();
});

it('starts every hand with a clean slate but remembers the lessons for the end', async () => {
  const game = await playIntoFuriten();
  game.nextHand();
  expect(game.handMishaps).toEqual([]);
  render(LessonsToRepeat, { mishaps: game.mishaps });
  expect(screen.getByRole('region', { name: ui.lessonsToRepeat.en })).toBeVisible();
});
