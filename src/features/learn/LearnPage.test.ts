import { screen, waitFor, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import { fill } from '../../content/fill';
import { houseParts, tileBlocks } from '../../content/handBlocks';
import { learningNotice } from '../../content/learningNotice';
import { positionNames } from '../../content/positions';
import { terms } from '../../content/terms';
import { tileName } from '../../content/tileNames';
import { ui } from '../../content/ui';
import { simplifiedRules } from '../../content/simplifiedRules';
import type { Text } from '../../content/types';
import { inThisOrder, startingWith, wording } from '../../content/wording.testkit';
import { lessonsOf } from '../../tracks';
import { craftTrack } from '../../tracks/craft';
import { standardTrack } from '../../tracks/standard';
import type { PickScreen, Track } from '../../tracks/types';

const lesson = (id: string) => lessonsOf(standardTrack).find((known) => known.id === id)!;
const sequenceQuestion = lesson('sequences').screens[1] as PickScreen;

async function openApp(hash: string) {
  history.replaceState(null, '', `/${hash}`);
  vi.resetModules();
  document.body.innerHTML = '';
  const { default: App } = await import('../../App.svelte');
  const { render } = await import('@testing-library/svelte');
  render(App);
}

const press = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }));

beforeEach(() => localStorage.clear());

it('plays a lesson from start to end and suggests the next one', async () => {
  await openApp('#/learn/standard/sequences');
  await press(ui.continue.en);

  const answers = screen.getByRole('group', { name: ui.answers.en });
  const right = within(answers)
    .getAllByRole('button')
    .find((option) =>
      ['2 Pin', '3 Pin', '4 Pin'].every((name) => within(option).queryByRole('img', { name })),
    )!;
  await userEvent.click(right);
  expect(screen.getByText(ui.right.en)).toBeVisible();
  await press(ui.continue.en);

  expect(screen.getByRole('button', { name: ui.continue.en })).toBeDisabled();
  for (const tile of ['1 Pin', '2 Pin', '4 Pin']) await press(tile);
  expect(screen.getByText(ui.tryAgain.en)).toBeVisible();
  expect(screen.getByText(ui.notInARow.en)).toBeVisible();
  for (const tile of ['4 Pin', '5 Pin', '6 Pin']) await press(tile);
  await press(ui.continue.en);
  await press(ui.continue.en);

  await userEvent.click(screen.getAllByRole('group', { name: ui.answers.en })[0]!.children[0]!);
  await press(ui.continue.en);
  expect(screen.getByText(ui.lessonDone.en)).toBeVisible();
  expect(
    screen.getByRole('link', { name: inThisOrder(ui.nextLesson, lesson('meet-pin').title) }),
  ).toBeVisible();
});

it('brings the way onward onto the screen after an answer', async () => {
  const scrolledTo = vi.fn<(element: Element) => void>();
  Element.prototype.scrollIntoView = function () {
    scrolledTo(this);
  };
  await openApp('#/learn/standard/sequences');
  await press(ui.continue.en);
  scrolledTo.mockClear();
  await userEvent.click(screen.getByRole('group', { name: ui.answers.en }).children[0]!);
  await waitFor(() =>
    expect(scrolledTo).toHaveBeenCalledWith(screen.getByRole('button', { name: ui.continue.en })),
  );
});

it('starts every screen of a lesson at the top of the page', async () => {
  await openApp('#/learn/standard/sequences');
  const scrolledTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  await press(ui.continue.en);
  await waitFor(() => expect(scrolledTo).toHaveBeenLastCalledWith(0, 0));
  scrolledTo.mockRestore();
});

it('explains why the chosen answer is wrong and why the right one is right', async () => {
  await openApp('#/learn/standard/sequences');
  await press(ui.continue.en);
  const wrong = screen
    .getAllByRole('button')
    .find((option) => within(option).queryByRole('img', { name: '6 Pin' }))!;
  await userEvent.click(wrong);
  expect(screen.getByText(ui.wrong.en)).toBeVisible();
  const [, sameTwice, withGaps] = sequenceQuestion.options;
  const reasons = screen
    .getAllByRole('status')
    .map((status) => status.textContent)
    .join(' ');
  expect(reasons).toMatch(wording(withGaps.whyNot));
  expect(reasons).toMatch(wording(sequenceQuestion.why));
  expect(reasons).not.toMatch(wording(sameTwice.whyNot));
  expect(screen.getByRole('button', { name: ui.continue.en })).toBeEnabled();
});

const finishedIn = (track: Track) => lessonsOf(track).map(({ id }) => `${track.id}/${id}`);

const saveWith = (lessons: string[]) =>
  localStorage.setItem('fourteen', JSON.stringify({ version: 1, progress: { lessons } }));

const listed = (track: Track, id: string, mark?: Text) => {
  const { title } = lessonsOf(track).find((known) => known.id === id)!;
  return screen.queryByRole('link', { name: mark ? inThisOrder(title, mark) : title.en });
};

it('keeps the progress of the block lessons and of the main tutorial apart', async () => {
  saveWith(['craft/stairs', 'standard/triplets']);
  await openApp('#/learn/standard');
  expect(listed(standardTrack, 'triplets', ui.finished)).toBeVisible();
  expect(listed(standardTrack, 'sequences')).toBeVisible();

  window.location.hash = '#/learn/craft';
  await waitFor(() => expect(listed(craftTrack, 'stairs', ui.finished)).toBeVisible());
  expect(listed(craftTrack, 'slabs-walls', ui.nextUp)).toBeVisible();
});

it('highlights the topmost lesson that is not finished', async () => {
  saveWith(['standard/meet-pin', 'standard/triplets']);
  await openApp('#/learn/standard');
  expect(listed(standardTrack, 'sequences', ui.nextUp)).toBeVisible();
  expect(screen.getAllByRole('link', { name: wording(ui.nextUp) })).toHaveLength(1);
});

it('highlights no lesson once all are finished', async () => {
  saveWith(finishedIn(standardTrack));
  await openApp('#/learn/standard');
  expect(listed(standardTrack, 'meet-pin', ui.finished)).toBeVisible();
  expect(screen.queryByRole('link', { name: wording(ui.nextUp) })).not.toBeInTheDocument();
});

async function finishMaterials() {
  await openApp('#/learn/craft/materials');
  const { screens } = lessonsOf(craftTrack).find(({ id }) => id === 'materials')!;
  for (const { type } of screens) {
    if (type === 'pick') {
      await userEvent.click(screen.getByRole('group', { name: ui.answers.en }).children[0]!);
    }
    await press(ui.continue.en);
  }
}

const allBlockLessonsButOne = finishedIn(craftTrack).filter((id) => id !== 'craft/materials');
const linkNamed = ({ en }: Text) => screen.queryByRole('link', { name: en });

it('recommends the main tutorial after the last block lesson instead of jumping into it', async () => {
  saveWith(allBlockLessonsButOne);
  await finishMaterials();
  expect(screen.getByRole('heading', { name: craftTrack.ending!.title.en })).toHaveFocus();
  expect(linkNamed(ui.toHome)).toHaveAttribute('href', '#/');
  expect(screen.queryByRole('link', { name: startingWith(ui.nextLesson) })).toBeNull();

  await userEvent.click(linkNamed(ui.toMainTutorial)!);
  expect(await screen.findByRole('heading', { name: standardTrack.title.en })).toBeVisible();
  expect(listed(standardTrack, 'meet-pin', ui.nextUp)).toBeVisible();
});

it('goes on with the next block lesson while some are not finished', async () => {
  await finishMaterials();
  expect(
    screen.getByRole('link', {
      name: inThisOrder(ui.nextLesson, craftTrack.stages[0]!.lessons[0]!.title),
    }),
  ).toBeVisible();
  expect(linkNamed(ui.toMainTutorial)).toBeNull();
});

it('does not recommend the main tutorial to someone who has finished it', async () => {
  saveWith([...allBlockLessonsButOne, ...finishedIn(standardTrack)]);
  await finishMaterials();
  expect(screen.getByText(ui.lessonDone.en)).toBeVisible();
  expect(linkNamed(ui.toMainTutorial)).toBeNull();
});

const riichiHand = lesson('riichi').screens.findIndex(({ type }) => type === 'solo');

async function openRiichiHand() {
  await openApp('#/learn/standard/riichi');
  for (let screenIndex = 0; screenIndex < riichiHand; screenIndex++) await press(ui.continue.en);
  await untilDrawn('1 Pin');
}

const hand = () => screen.getByRole('list', { name: ui.yourHand.en });
const inHand = (tile: string) => within(hand()).getByRole('button', { name: tile });

/** Waits until the drawn tile is in its place, so that the player can go on. */
const untilDrawn = (tile: string) =>
  waitFor(() => expect(inHand(tile)).toHaveAttribute('aria-disabled', 'false'), { timeout: 3000 });

async function discard(tile: string) {
  await userEvent.click(inHand(tile));
  await userEvent.click(inHand(tile));
}

async function buildUntilOneTileIsMissing() {
  await openRiichiHand();
  await discard('9 Man');
  await untilDrawn('5 Pin');
  await discard('1 Pin');
  await screen.findByRole('button', { name: 'Riichi' }, { timeout: 3000 });
}

it('warns before breaking a finished block, and shows the win from the top of the page', async () => {
  await buildUntilOneTileIsMissing();

  const instruction = lesson('riichi').screens[riichiHand]!.text.en;
  expect(screen.getByText(instruction)).toBeVisible();
  await discard('2 Man');
  expect(screen.getByRole('alert')).toHaveTextContent(ui.breaksBlock.en);
  expect(screen.getByRole('alert')).toHaveTextContent(wording(ui.betterDiscard));
  expect(tilesIn(screen.getByRole('alert'))).toEqual(['9 Pin']);
  await press(ui.takeBack.en);
  expect(inHand('2 Man')).toBeVisible();

  const scrolledTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  await press('Riichi');
  await discard('9 Pin');
  expect(await screen.findByText(ui.handComplete.en, {}, { timeout: 10_000 })).toBeVisible();
  expect(
    screen.getByRole('heading', { level: 3, name: new RegExp(`Riichi.*${terms.riichi.en}`) }),
  ).toBeVisible();
  await waitFor(() => expect(scrolledTo).toHaveBeenLastCalledWith(0, 0));
  scrolledTo.mockRestore();
  expect(screen.queryByText('Chi')).not.toBeInTheDocument();
  expect(screen.queryByText(instruction)).not.toBeInTheDocument();
}, 15_000);

it('insists on the Riichi declaration before the discard that leaves one tile missing', async () => {
  await buildUntilOneTileIsMissing();
  expect(screen.getByText(ui.declareRiichiNow.en)).toBeVisible();

  await discard('9 Pin');
  const reminder = screen.getByRole('alert');
  expect(reminder).toHaveTextContent(ui.forgotRiichi.en);
  expect(screen.queryByRole('button', { name: ui.discardAnyway.en })).not.toBeInTheDocument();
  expect(inHand('9 Pin')).toBeVisible();

  await userEvent.click(within(reminder).getByRole('button', { name: 'Riichi' }));
  await userEvent.click(inHand('9 Pin'));
  expect(await screen.findByText(ui.riichiWaiting.en)).toBeVisible();
  expect(screen.getByRole('main')).toHaveTextContent(wording(tileBlocks.manyWins));
}, 15_000);

it('offers only the right discard after pressing Riichi, so no hint is needed', async () => {
  await buildUntilOneTileIsMissing();
  expect(screen.getByRole('button', { name: ui.hint.en })).toBeVisible();

  await press('Riichi');
  const offered = within(hand())
    .getAllByRole('button')
    .filter((tile) => tile.getAttribute('aria-disabled') !== 'true');
  expect(offered).toEqual([inHand('9 Pin')]);
  expect(screen.queryByRole('button', { name: ui.hint.en })).not.toBeInTheDocument();
}, 15_000);

const blockCount = (finished: number) => wording(fill(tileBlocks.count, { n: finished, total: 5 }));

const blockNamed = (name: string) => within(hand()).getByRole('list', { name });

it('sorts the hand into blocks and counts the finished ones', async () => {
  await openRiichiHand();
  const page = screen.getByRole('main');
  expect(page).toHaveTextContent(blockCount(2));
  expect(tilesIn(blockNamed(tileBlocks.kinds.sequence.en))).toEqual(['1 Man', '2 Man', '3 Man']);
  expect(tilesIn(blockNamed(tileBlocks.kinds.pair.en))).toEqual(['South', 'South']);

  await discard('9 Man');
  await untilDrawn('5 Pin');
  expect(page).toHaveTextContent(blockCount(3));

  await press(tileBlocks.hide.en);
  expect(page).not.toHaveTextContent(blockCount(3));
  expect(within(hand()).queryByRole('list')).not.toBeInTheDocument();
  await press(tileBlocks.show.en);
  expect(page).toHaveTextContent(blockCount(3));
}, 15_000);

const listsWith = (tile: string) =>
  within(hand())
    .getAllByRole('list')
    .filter((list) => within(list).queryByRole('button', { name: tile }));

it('shows a drawn tile on its own before it joins a block, and marks it until the discard, with or without blocks', async () => {
  await openRiichiHand();
  await discard('9 Man');
  await waitFor(() => expect(inHand('5 Pin')).toBeVisible(), { timeout: 3000 });
  expect(listsWith('5 Pin')).toEqual([]);

  await untilDrawn('5 Pin');
  expect(listsWith('5 Pin').map(tilesIn)).toEqual([['4 Pin', '5 Pin', '6 Pin']]);
  const marked = () => within(hand()).getAllByRole('button', { description: ui.drawn.en });
  expect(marked()).toEqual([inHand('5 Pin')]);
  expect(within(hand()).getByText(ui.drawn.en)).toBeVisible();

  await press(tileBlocks.hide.en);
  expect(marked()).toEqual([inHand('5 Pin')]);
  expect(within(hand()).getByText(ui.drawn.en)).toBeVisible();
  await press(tileBlocks.show.en);
  expect(marked()).toEqual([inHand('5 Pin')]);

  await discard('1 Pin');
  expect(inHand('5 Pin')).not.toHaveAccessibleDescription();
}, 15_000);

it('puts the drawn tile in its place at once when the player taps the hand', async () => {
  await openRiichiHand();
  await discard('9 Man');
  await waitFor(() => expect(inHand('5 Pin')).toBeVisible(), { timeout: 3000 });
  await userEvent.click(inHand('2 Man'));
  expect(listsWith('5 Pin')).toHaveLength(1);
  expect(within(hand()).queryByRole('button', { pressed: true })).not.toBeInTheDocument();
}, 15_000);

it('names tenpai and Riichi as the goal, and says when the hand is good enough for both', async () => {
  await openRiichiHand();
  const page = screen.getByRole('main');
  expect(page).toHaveTextContent(wording(fill(tileBlocks.aim.riichi, { n: 4 })));

  await discard('9 Man');
  await untilDrawn('5 Pin');
  await discard('1 Pin');
  await screen.findByRole('button', { name: 'Riichi' }, { timeout: 3000 });
  expect(page).toHaveTextContent(blockCount(4));
  expect(page).toHaveTextContent(wording(tileBlocks.ready.riichi));
}, 15_000);

it('deals a hand without blocks, then sorts it into blocks by itself', async () => {
  await openApp('#/learn/standard/mini-hands');
  expect(await screen.findByRole('button', { name: tileBlocks.show.en })).toBeVisible();
  expect(within(hand()).queryByRole('list')).not.toBeInTheDocument();
  expect(
    await screen.findByRole('button', { name: tileBlocks.hide.en }, { timeout: 3000 }),
  ).toBeVisible();
  expect(within(hand()).getAllByRole('list')).not.toHaveLength(0);
});

it('waits with sorting a new hand until all of it is on the screen', async () => {
  let scrollTo = (_shareOnScreen: number) => {};
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(report: (entries: { intersectionRatio: number }[]) => void) {
        scrollTo = (intersectionRatio) => report([{ intersectionRatio }]);
      }
      observe() {}
      disconnect() {}
    },
  );
  await openApp('#/learn/standard/mini-hands');
  await screen.findByRole('list', { name: ui.yourHand.en });
  scrollTo(0.5);
  await new Promise((resolve) => setTimeout(resolve, 2000));
  expect(within(hand()).queryByRole('list')).not.toBeInTheDocument();

  scrollTo(1);
  await waitFor(() => expect(within(hand()).getAllByRole('list')).not.toHaveLength(0), {
    timeout: 3000,
  });
  vi.unstubAllGlobals();
}, 10_000);

it('sorts a new hand at once when the player asks for the blocks', async () => {
  await openApp('#/learn/standard/mini-hands');
  await userEvent.click(await screen.findByRole('button', { name: tileBlocks.show.en }));
  expect(within(hand()).getAllByRole('list')).not.toHaveLength(0);
  expect(screen.getByRole('button', { name: tileBlocks.hide.en })).toBeVisible();
});

it('shows blocks in both tutorials, and keeps them hidden once the player hides them', async () => {
  const toggle = (name: string) => screen.findByRole('button', { name });
  await openApp('#/learn/craft/gather');
  await userEvent.click(await toggle(houseParts.show.en));
  await userEvent.click(await toggle(houseParts.hide.en));
  expect(await toggle(houseParts.show.en)).toBeVisible();

  window.location.hash = '#/learn/standard/mini-hands';
  await userEvent.click(await toggle(tileBlocks.show.en));
  expect(await toggle(tileBlocks.hide.en)).toBeVisible();
});

/** The sentence above the hand that tells what just happened, tiles included. */
const story = () => screen.getByRole('status', { name: ui.soloStory.en });

const tilesIn = (element: HTMLElement) =>
  within(element)
    .getAllByRole('img')
    .map((tile) => tile.getAttribute('aria-label'));

it('shows every discard and the draw that follows it', async () => {
  await buildUntilOneTileIsMissing();
  expect(story()).toHaveTextContent(wording(ui.soloDrew));

  await press('Riichi');
  await discard('9 Pin');
  expect(story()).toHaveTextContent(wording(ui.soloDrawing));
  expect(tilesIn(story())).toEqual(['9 Pin']);
  expect(within(hand()).getAllByRole('button')).toHaveLength(13);

  await waitFor(() => expect(story()).toHaveTextContent(wording(ui.soloWon)), {
    timeout: 6000,
  });
  expect(tilesIn(story())).toEqual([expect.stringMatching(/^[25] Sou$/)]);
  expect(within(hand()).getAllByRole('button')).toHaveLength(14);
}, 15_000);

it('says what is switched off in the first full game, before it starts and at the table', async () => {
  const notice = () => screen.queryByRole('region', { name: simplifiedRules.title.en });
  await openApp('#/learn/standard/closed-game');
  await press(ui.continue.en);
  await press(ui.continue.en);
  expect(notice()).toHaveTextContent(wording(simplifiedRules.calls));
  expect(notice()).toHaveTextContent(wording(simplifiedRules.furiten));

  await press(ui.toTheTable.en);
  await press(simplifiedRules.tableTag.en);
  expect(
    within(screen.getByRole('dialog')).getByRole('region', { name: simplifiedRules.title.en }),
  ).toHaveTextContent(wording(simplifiedRules.calls));
});

it('says nothing of the kind in the full game with calls', async () => {
  await openApp('#/learn/standard/full-game');
  expect(screen.queryByText(simplifiedRules.title.en)).not.toBeInTheDocument();
  await press(ui.toTheTable.en);
  expect(screen.getByRole('button', { name: learningNotice.tableTag.en })).toBeVisible();
});

it('refuses a wrong move at the table and goes on after the right one', async () => {
  await openApp('#/learn/standard/ron-tsumo');
  await press(ui.continue.en);
  await press(ui.toTheTable.en);
  const hand = () => screen.getByRole('list', { name: ui.yourHand.en });
  const twice = async (name: string) => {
    for (let tap = 0; tap < 2; tap++) {
      await userEvent.click(within(hand()).getAllByRole('button', { name })[0]!);
    }
  };

  await twice('2 Man');
  expect(screen.getByText(wording(ui.notThisTile))).toBeVisible();
  expect(within(hand()).getByRole('button', { name: '2 Man' })).toBeVisible();

  await twice(tileName('1z').en);
  await userEvent.click(await screen.findByRole('button', { name: 'Ron' }, { timeout: 8000 }));
  await press(ui.skip.en);
  expect(
    screen.getByRole('heading', {
      name: `${positionNames.bottom.en}: ${fill(ui.ronOn, { name: positionNames.top }).en}`,
    }),
  ).toBeVisible();
  await press(ui.continue.en);
  expect(screen.getByText(lesson('ron-tsumo').screens[2]!.text.en)).toBeVisible();
}, 15_000);

it('shows the win before the lesson can go on', async () => {
  await openApp('#/learn/standard/pon');
  await press(ui.continue.en);
  await press(ui.toTheTable.en);
  const discard = async (code: '9s' | '3z') => {
    const name = tileName(code).en;
    const hand = screen.getByRole('list', { name: ui.yourHand.en });
    for (let tap = 0; tap < 2; tap++) {
      await userEvent.click(within(hand).getAllByRole('button', { name })[0]!);
    }
  };
  const call = async (name: RegExp) =>
    userEvent.click(await screen.findByRole('button', { name }, { timeout: 8000 }));

  await discard('9s');
  await call(/^Pon/);
  await discard('3z');
  await call(/^Ron/);

  expect(screen.queryByRole('button', { name: ui.continue.en })).toBeNull();
  expect(await screen.findByRole('region', { name: ui.win.en })).toBeVisible();
}, 15_000);

it('reminds the player at the table to press Riichi before the discard', async () => {
  const { screens } = lesson('riichi-table');
  const table = screens.findIndex(({ type }) => type === 'table');
  await openApp('#/learn/standard/riichi-table');
  for (let screenIndex = 0; screenIndex < table; screenIndex++) await press(ui.continue.en);
  await press(ui.toTheTable.en);
  const hand = screen.getByRole('list', { name: ui.yourHand.en });
  const tile = (code: '1z' | '2z') =>
    within(hand).getAllByRole('button', { name: tileName(code).en })[0]!;
  const twice = async (code: '1z' | '2z') => {
    for (let tap = 0; tap < 2; tap++) await userEvent.click(tile(code));
  };
  await twice('1z');
  await screen.findByRole('button', { name: 'Riichi' }, { timeout: 8000 });
  await twice('2z');
  expect(screen.getByText(wording(ui.riichiBeforeTile))).toBeVisible();
  expect(tile('2z')).toBeVisible();
}, 15_000);

it('shows what a hand loses when it is opened', async () => {
  await openApp('#/learn/standard/open-closed');
  await press(ui.continue.en);
  await press(ui.continue.en);
  expect(screen.getByRole('heading', { name: ui.openWithChi.en })).toBeVisible();
  expect(screen.getByText(wording(ui.cannotWin))).toBeVisible();
});
