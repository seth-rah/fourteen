import { render, screen, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { parseTiles } from '../engine/tiles';
import BlockExercise from './BlockExercise.svelte';

const onsolved = vi.fn<(isRight: boolean) => void>();

const press = (name: string) => userEvent.click(screen.getByRole('button', { name }));
const loose = () => screen.getByRole('list', { name: 'Your tiles' });
const choices = () => screen.getByRole('list', { name: 'Which tile finishes this block?' });

async function makeBlock(...names: string[]) {
  for (const name of names) {
    const tile = within(loose())
      .getAllByRole('button', { name })
      .find((button) => button.getAttribute('aria-pressed') === 'false')!;
    await userEvent.click(tile);
  }
  await press('Make a block');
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
  expect(feedback()).toHaveTextContent(/well spotted.*nothing goes with.*edge/);
  expect(namesIn(feedback())).toEqual(['3 Pin', '4 Pin', '5 Pin', '2 Pin', '6 Pin']);

  await press('Look again');
  expect(within(loose()).getAllByRole('button')).toHaveLength(13);
});

it.each([
  {
    blocks: [
      ['2 Pin', '3 Pin', '4 Pin'],
      ['5 Pin', '6 Pin'],
    ],
    wrong: '3 Pin',
    right: '7 Pin',
  },
  {
    blocks: [
      ['4 Pin', '5 Pin', '6 Pin'],
      ['2 Pin', '3 Pin'],
    ],
    wrong: '5 Pin',
    right: '1 Pin',
  },
])('accepts $blocks.0 and lets the player finish the rest', async ({ blocks, wrong, right }) => {
  start();
  await makeTheOtherBlocks();
  for (const block of blocks) await makeBlock(...block);
  expect(feedback()).toHaveTextContent('best way to split');

  await finishWith(wrong);
  expect(feedback()).toHaveTextContent(/doesn’t finish/);
  expect(onsolved).not.toHaveBeenCalled();

  await finishWith(right);
  expect(feedback()).toHaveTextContent(/finishes/);
  expect(feedback()).toHaveTextContent('Four groups and one pair. You did it!');
  expect(onsolved).toHaveBeenCalledExactlyOnceWith(false);
});

it('counts a split finished without a wrong tile as right', async () => {
  start();
  await makeTheOtherBlocks();
  await makeBlock('2 Pin', '3 Pin', '4 Pin');
  await makeBlock('5 Pin', '6 Pin');
  expect(screen.getAllByRole('img', { name: 'Missing tile' })).toHaveLength(2);
  await finishWith('7 Pin');
  expect(feedback()).toHaveTextContent(/hand is waiting for/);
  expect(onsolved).toHaveBeenCalledExactlyOnceWith(true);
});

it('points out loose tiles that still fit together', async () => {
  start();
  await makeTheOtherBlocks();
  await makeBlock('2 Pin', '3 Pin', '4 Pin');
  await press('That’s all');
  expect(feedback()).toHaveTextContent(/can still put/);
  expect(namesIn(feedback())).toEqual(['5 Pin', '6 Pin']);
});

it('shows a good split on request and reports that it did', async () => {
  start();
  await makeBlock('3 Pin', '4 Pin', '5 Pin');
  await press('Show me');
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
  await press('That’s all');
  await finishWith('9 Man');
  await finishWith('3 Pin');
  expect(feedback()).toHaveTextContent(/Four groups and one pair. You did it!/);
  expect(feedback()).toHaveTextContent(/Well done, that works!.*even better/);
  expect(feedback()).toHaveTextContent(
    /In your split, this is unfinished.*One of the pairs .* 4 left/,
  );
  expect(feedback()).toHaveTextContent(/better to have this unfinished.*both sides.*left: 8/);
});

it('shows the whole stronger split and which of its blocks is unfinished', async () => {
  solveWith('444m99p56677888s');
  await makeBlock('4 Man', '4 Man', '4 Man');
  await makeBlock('9 Pin', '9 Pin');
  await makeBlock('5 Sou', '6 Sou', '7 Sou');
  await makeBlock('6 Sou', '7 Sou', '8 Sou');
  await makeBlock('8 Sou', '8 Sou');
  expect(feedback()).toHaveTextContent(/^Well done, that works!$/);
  await finishWith('9 Pin');
  const stronger = within(feedback()).getByRole('list', { name: 'The better split' });
  const blocks = within(stronger).getAllByRole('listitem');
  expect(blocks).toHaveLength(5);
  const unfinished = blocks.filter((block) => /unfinished/.test(block.textContent!));
  expect(unfinished.map(namesIn)).toEqual([['6 Sou', '7 Sou']]);
  expect(feedback()).toHaveTextContent(/One of the pairs .* 3 left/);
  expect(feedback()).toHaveTextContent(/both sides.*left: 4/);
});

it('labels the block that is unfinished until its tile is found', async () => {
  start();
  await makeTheOtherBlocks();
  await makeBlock('2 Pin', '3 Pin', '4 Pin');
  await makeBlock('5 Pin', '6 Pin');
  const made = within(screen.getByRole('group', { name: 'Blocks' }));
  expect(made.getByRole('button', { name: /unfinished/ })).toHaveTextContent('Two-sided');
  await finishWith('7 Pin');
  expect(made.queryByRole('button', { name: /unfinished/ })).not.toBeInTheDocument();
});

it('says when a hand has no better split than one with a gap', async () => {
  solveWith('11112234m123s66p');
  await makeBlock('1 Man', '1 Man', '1 Man');
  await makeBlock('2 Man', '3 Man', '4 Man');
  await makeBlock('1 Sou', '2 Sou', '3 Sou');
  await makeBlock('6 Pin', '6 Pin');
  await makeBlock('1 Man', '2 Man');
  await finishWith('3 Man');
  expect(feedback()).toHaveTextContent(/best way to split.*hard to finish.*at the edge: only/);
});

it('asks for a pair instead of accepting a split that has none', async () => {
  solveWith('3455m567p678s333z');
  await makeBlock('3 Man', '4 Man', '5 Man');
  await makeBlock('5 Pin', '6 Pin', '7 Pin');
  await makeBlock('6 Sou', '7 Sou', '8 Sou');
  await makeBlock('West', 'West', 'West');
  await press('That’s all');
  expect(feedback()).toHaveTextContent(/also needs a pair/);

  await press('Show me');
  await finishWith('2 Man');
  expect(onsolved).toHaveBeenCalledExactlyOnceWith(false);
});

it('asks for another block when too many tiles are left alone', async () => {
  solveWith('123m1123789p899s');
  await makeBlock('1 Man', '2 Man', '3 Man');
  await makeBlock('1 Pin', '2 Pin', '3 Pin');
  await makeBlock('7 Pin', '8 Pin', '9 Pin');
  await makeBlock('9 Sou', '9 Sou');
  await press('That’s all');
  expect(feedback()).toHaveTextContent(/one more block/);
  expect(namesIn(feedback())).toEqual(['1 Pin', '8 Sou']);
  expect(screen.getByRole('button', { name: 'Look again' })).toBeVisible();
});

it('never accepts a block whose missing tile is already used up', async () => {
  solveWith('45566667m99s111z');
  await makeBlock('4 Man', '5 Man', '6 Man');
  await makeBlock('6 Man', '6 Man', '6 Man');
  await makeBlock('9 Sou', '9 Sou');
  await makeBlock('East', 'East', 'East');
  await makeBlock('5 Man', '7 Man');
  expect(feedback()).toHaveTextContent(/you already have all four/);
  await press('Look again');
  expect(within(loose()).getAllByRole('button')).toHaveLength(2);
});

it('points out a loose block that looks like one already made', async () => {
  solveWith('3344455699p444z');
  await makeBlock('3 Pin', '4 Pin', '5 Pin');
  await makeBlock('4 Pin', '6 Pin');
  await makeBlock('9 Pin', '9 Pin');
  await makeBlock('North', 'North', 'North');
  await press('That’s all');
  expect(namesIn(feedback())).toEqual(['3 Pin', '4 Pin', '5 Pin']);
});

it('names the block that is in the way, not the one made last', async () => {
  start();
  await makeBlock('1 Man', '2 Man', '3 Man');
  await makeBlock('3 Pin', '4 Pin', '5 Pin');
  const made = within(screen.getByRole('group', { name: 'Blocks' }));
  await userEvent.click(made.getAllByRole('button')[0]!);
  expect(namesIn(feedback()).slice(0, 3)).toEqual(['3 Pin', '4 Pin', '5 Pin']);
  await press('Look again');
  expect(within(loose()).getAllByRole('button')).toHaveLength(13);
});
