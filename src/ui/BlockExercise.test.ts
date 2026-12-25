import { cleanup, render, screen, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { fill } from '../content/fill';
import { tileName } from '../content/tileNames';
import { blockOutlooks, kindNames, ui } from '../content/ui';
import { inThisOrder, oneOf, wording } from '../content/wording.testkit';
import { parseTiles } from '../engine/tiles';
import BlockExercise from './BlockExercise.svelte';

const onsolved = vi.fn<(isRight: boolean) => void>();

const press = (name: string) => userEvent.click(screen.getByRole('button', { name }));
const loose = () => screen.getByRole('list', { name: ui.yourTiles.en });
const choices = () => screen.getByRole('list', { name: oneOf(ui.finishBlocks, ui.finishHand) });

async function makeBlock(...names: string[]) {
  for (const name of names) {
    const tile = within(loose())
      .getAllByRole('button', { name })
      .find((button) => button.getAttribute('aria-pressed') === 'false')!;
    await userEvent.click(tile);
  }
  await press(ui.makeBlock.en);
}

const finishWith = (name: string) =>
  userEvent.click(within(choices()).getByRole('button', { name }));

const feedback = () => screen.getByRole('status');

const namesIn = (element: HTMLElement) =>
  within(element)
    .getAllByRole('img')
    .map((tile) => tile.getAttribute('aria-label'));

const solveWith = (tiles: string) => {
  onsolved.mockClear();
  render(BlockExercise, { tiles: parseTiles(tiles), onsolved });
};

/** Five tiles in a row: 234 + 56 and 23 + 456 both work, 345 strands the two ends. */
const start = () => solveWith('23456p777s123m99m');

async function makeTheOtherBlocks() {
  await makeBlock('1 Man', '2 Man', '3 Man');
  await makeBlock('7 Sou', '7 Sou', '7 Sou');
  await makeBlock('9 Man', '9 Man');
}

it('praises a real block and shows what it leaves behind', async () => {
  start();
  await makeBlock('3 Pin', '4 Pin', '5 Pin');
  expect(feedback()).toHaveTextContent(wording(ui.nudgeEdge));
  expect(namesIn(feedback())).toEqual(['3 Pin', '4 Pin', '5 Pin', '2 Pin', '6 Pin']);

  await press(ui.lookAgain.en);
  expect(within(loose()).getAllByRole('button')).toHaveLength(13);
});

it.each([
  {
    blocks: [
      ['2 Pin', '3 Pin', '4 Pin'],
      ['5 Pin', '6 Pin'],
    ],
    wrong: '3 Pin',
  },
  {
    blocks: [
      ['4 Pin', '5 Pin', '6 Pin'],
      ['2 Pin', '3 Pin'],
    ],
    wrong: '5 Pin',
  },
])('accepts every winning tile, whether $blocks.0 or not', async ({ blocks, wrong }) => {
  for (const winner of ['1 Pin', '4 Pin', '7 Pin']) {
    start();
    await makeTheOtherBlocks();
    for (const block of blocks) await makeBlock(...block);
    expect(feedback()).toHaveTextContent(ui.goodSplit.en);

    await finishWith(wrong);
    expect(feedback()).toHaveTextContent(wording(ui.doesNotFinishHand));
    expect(onsolved).not.toHaveBeenCalled();

    await finishWith(winner);
    expect(feedback()).toHaveTextContent(ui.blocksDone.en);
    expect(onsolved).toHaveBeenCalledExactlyOnceWith(false);
    cleanup();
  }
});

it('says how many tiles finish a hand that can be split in more than one way', async () => {
  start();
  await makeTheOtherBlocks();
  await makeBlock('2 Pin', '3 Pin', '4 Pin');
  await makeBlock('5 Pin', '6 Pin');
  expect(screen.getByText(fill(ui.finishHand, { n: 3 }).en)).toBeVisible();
  const made = within(screen.getByRole('group', { name: ui.blocks.en }));
  expect(made.queryByText(wording(kindNames['two-sided']))).not.toBeInTheDocument();

  await finishWith('1 Pin');
  expect(feedback()).toHaveTextContent(ui.everyWin.en);
  expect(namesIn(feedback())).toEqual([
    ...['1 Pin', '1 Pin', '2 Pin', '3 Pin', '4 Pin', '5 Pin', '6 Pin'],
    ...['4 Pin', '2 Pin', '3 Pin', '4 Pin', '4 Pin', '5 Pin', '6 Pin'],
    ...['7 Pin', '2 Pin', '3 Pin', '4 Pin', '5 Pin', '6 Pin', '7 Pin'],
  ]);
  expect(onsolved).toHaveBeenCalledExactlyOnceWith(true);
});

/** Only 67 is unfinished, and nothing else goes with it. */
const startTwoSided = async () => {
  solveWith('234m777p34599s67p');
  await makeBlock('2 Man', '3 Man', '4 Man');
  await makeBlock('7 Pin', '7 Pin', '7 Pin');
  await makeBlock('3 Sou', '4 Sou', '5 Sou');
  await makeBlock('9 Sou', '9 Sou');
  await makeBlock('6 Pin', '7 Pin');
};

it('counts a split finished without a wrong tile as right', async () => {
  await startTwoSided();
  expect(screen.getAllByRole('img', { name: ui.missingTile.en })).toHaveLength(2);
  await finishWith('8 Pin');
  expect(feedback()).toHaveTextContent(inThisOrder(ui.bestSplit, ui.takes));
  expect(onsolved).toHaveBeenCalledExactlyOnceWith(true);
});

it('points out loose tiles that still fit together', async () => {
  start();
  await makeTheOtherBlocks();
  await makeBlock('2 Pin', '3 Pin', '4 Pin');
  await press(ui.allBlocks.en);
  expect(feedback()).toHaveTextContent(wording(ui.looseFit));
  expect(namesIn(feedback())).toEqual(['5 Pin', '6 Pin']);
});

it('shows a good split on request and reports that it did', async () => {
  start();
  await makeBlock('3 Pin', '4 Pin', '5 Pin');
  await press(ui.showMe.en);
  await finishWith('4 Pin');
  expect(onsolved).toHaveBeenCalledExactlyOnceWith(false);
});

it('praises a weaker split and explains to the end why another one is stronger', async () => {
  solveWith('12778p123m456s99m');
  await makeBlock('1 Man', '2 Man', '3 Man');
  await makeBlock('4 Sou', '5 Sou', '6 Sou');
  await makeBlock('9 Man', '9 Man');
  await makeBlock('1 Pin', '2 Pin');
  await makeBlock('7 Pin', '7 Pin');
  await press(ui.allBlocks.en);
  await finishWith('9 Man');
  await finishWith('3 Pin');
  expect(feedback()).toHaveTextContent(wording(ui.blocksDone));
  expect(feedback()).toHaveTextContent(inThisOrder(ui.goodSplit, ui.hasBetterSplit));
  expect(feedback()).toHaveTextContent(
    inThisOrder(ui.leftUnfinished, fill(blockOutlooks.pair, { n: 4 })),
  );
  expect(feedback()).toHaveTextContent(
    inThisOrder(ui.strongerUnfinished, fill(blockOutlooks['two-sided'], { n: 8 })),
  );
});

it('shows the whole stronger split and which of its blocks are unfinished', async () => {
  solveWith('12778p123m456s99m');
  await makeBlock('1 Man', '2 Man', '3 Man');
  await makeBlock('4 Sou', '5 Sou', '6 Sou');
  await makeBlock('9 Man', '9 Man');
  await makeBlock('1 Pin', '2 Pin');
  await makeBlock('7 Pin', '7 Pin');
  await press(ui.allBlocks.en);
  await finishWith('9 Man');
  await finishWith('3 Pin');
  const stronger = within(feedback()).getByRole('list', { name: ui.strongerSplit.en });
  const blocks = within(stronger).getAllByRole('listitem');
  const unfinished = blocks.filter((block) => wording(ui.unfinished).test(block.textContent!));
  expect(unfinished.map(namesIn)).toEqual([
    ['1 Pin', '2 Pin'],
    ['7 Pin', '8 Pin'],
  ]);
});

it('accepts a tile that only helps once the hand is split differently', async () => {
  solveWith('23456p123m99m46s1z');
  await makeBlock('1 Man', '2 Man', '3 Man');
  await makeBlock('9 Man', '9 Man');
  await makeBlock('2 Pin', '3 Pin', '4 Pin');
  await makeBlock('5 Pin', '6 Pin');
  await makeBlock('4 Sou', '6 Sou');
  await press(ui.allBlocks.en);
  await finishWith('1 Pin');
  expect(feedback()).toHaveTextContent(wording(ui.regrouped));
  await finishWith('5 Sou');
  expect(onsolved).toHaveBeenCalledExactlyOnceWith(true);
});

it('labels the block that is unfinished until its tile is found', async () => {
  await startTwoSided();
  const made = within(screen.getByRole('group', { name: ui.blocks.en }));
  expect(made.getByRole('button', { name: wording(ui.unfinished) })).toHaveTextContent(
    kindNames['two-sided'].en,
  );
  await finishWith('5 Pin');
  expect(made.queryByRole('button', { name: wording(ui.unfinished) })).not.toBeInTheDocument();
});

it('says when a hand has no better split than one with a gap', async () => {
  solveWith('11112234m123s66p');
  await makeBlock('1 Man', '1 Man', '1 Man');
  await makeBlock('2 Man', '3 Man', '4 Man');
  await makeBlock('1 Sou', '2 Sou', '3 Sou');
  await makeBlock('6 Pin', '6 Pin');
  await makeBlock('1 Man', '2 Man');
  await finishWith('3 Man');
  expect(feedback()).toHaveTextContent(
    inThisOrder(ui.bestSplit, ui.noBetterSplit, blockOutlooks.edge),
  );
});

it('asks for a pair instead of accepting a split that has none', async () => {
  solveWith('3455m567p678s333z');
  await makeBlock('3 Man', '4 Man', '5 Man');
  await makeBlock('5 Pin', '6 Pin', '7 Pin');
  await makeBlock('6 Sou', '7 Sou', '8 Sou');
  await makeBlock(...Array<string>(3).fill(tileName('3z').en));
  await press(ui.allBlocks.en);
  expect(feedback()).toHaveTextContent(wording(ui.needsPair));

  await press(ui.showMe.en);
  await finishWith('2 Man');
  expect(onsolved).toHaveBeenCalledExactlyOnceWith(false);
});

it('asks for another block when too many tiles are left alone', async () => {
  solveWith('123m1123789p899s');
  await makeBlock('1 Man', '2 Man', '3 Man');
  await makeBlock('1 Pin', '2 Pin', '3 Pin');
  await makeBlock('7 Pin', '8 Pin', '9 Pin');
  await makeBlock('9 Sou', '9 Sou');
  await press(ui.allBlocks.en);
  expect(feedback()).toHaveTextContent(wording(ui.needsBlock));
  expect(namesIn(feedback())).toEqual(['1 Pin', '8 Sou']);
  expect(screen.getByRole('button', { name: ui.lookAgain.en })).toBeVisible();
});

it('never accepts a block whose missing tile is already used up', async () => {
  solveWith('45566667m99s111z');
  await makeBlock('4 Man', '5 Man', '6 Man');
  await makeBlock('6 Man', '6 Man', '6 Man');
  await makeBlock('9 Sou', '9 Sou');
  await makeBlock(...Array<string>(3).fill(tileName('1z').en));
  await makeBlock('5 Man', '7 Man');
  expect(feedback()).toHaveTextContent(wording(ui.usedUp));
  await press(ui.lookAgain.en);
  expect(within(loose()).getAllByRole('button')).toHaveLength(2);
});

it('points out a loose block that looks like one already made', async () => {
  solveWith('3344455699p444z');
  await makeBlock('3 Pin', '4 Pin', '5 Pin');
  await makeBlock('4 Pin', '6 Pin');
  await makeBlock('9 Pin', '9 Pin');
  await makeBlock(...Array<string>(3).fill(tileName('4z').en));
  await press(ui.allBlocks.en);
  expect(namesIn(feedback())).toEqual(['3 Pin', '4 Pin', '5 Pin']);
});

it('names the block that is in the way, not the one made last', async () => {
  start();
  await makeBlock('1 Man', '2 Man', '3 Man');
  await makeBlock('3 Pin', '4 Pin', '5 Pin');
  const made = within(screen.getByRole('group', { name: ui.blocks.en }));
  await userEvent.click(made.getAllByRole('button')[0]!);
  expect(namesIn(feedback()).slice(0, 3)).toEqual(['3 Pin', '4 Pin', '5 Pin']);
  await press(ui.lookAgain.en);
  expect(within(loose()).getAllByRole('button')).toHaveLength(13);
});
