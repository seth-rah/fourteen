import { screen, waitFor, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';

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
  await press('Continue');

  const answers = screen.getByRole('group', { name: 'Answers' });
  const right = within(answers)
    .getAllByRole('button')
    .find((option) =>
      ['2 Pin', '3 Pin', '4 Pin'].every((name) => within(option).queryByRole('img', { name })),
    )!;
  await userEvent.click(right);
  expect(screen.getByText('Right.')).toBeVisible();
  await press('Continue');

  expect(screen.getByRole('button', { name: 'Continue' })).toBeDisabled();
  for (const tile of ['1 Pin', '2 Pin', '4 Pin']) await press(tile);
  expect(screen.getByText('Not quite. Try again.')).toBeVisible();
  for (const tile of ['4 Pin', '5 Pin', '6 Pin']) await press(tile);
  await press('Continue');
  await press('Continue');

  await userEvent.click(screen.getAllByRole('group', { name: 'Answers' })[0]!.children[0]!);
  await press('Continue');
  expect(screen.getByText('Lesson complete.')).toBeVisible();
  expect(screen.getByRole('link', { name: /Next: The Pin tiles/ })).toBeVisible();
});

it('explains a wrong answer too', async () => {
  await openApp('#/learn/standard/sequences');
  await press('Continue');
  const wrong = screen
    .getAllByRole('button')
    .find((option) => within(option).queryByRole('img', { name: '6 Pin' }))!;
  await userEvent.click(wrong);
  expect(screen.getByText('Not quite.')).toBeVisible();
  expect(screen.getByText(/no gap in between/)).toBeVisible();
  expect(screen.getByRole('button', { name: 'Continue' })).toBeEnabled();
});

it('marks a lesson as known when its skill was learned anywhere', async () => {
  localStorage.setItem(
    'fourteen',
    JSON.stringify({ version: 1, progress: { lessons: ['craft/stairs'], skills: ['sequence'] } }),
  );
  await openApp('#/learn');
  expect(screen.getByRole('link', { name: /^Sequences.*known/ })).toBeVisible();
  expect(screen.getByRole('link', { name: /^Triplets$/ })).toBeVisible();
});

it('warns before breaking a finished block and lets the player keep the tile', async () => {
  await openApp('#/learn/standard/riichi');
  for (let screenIndex = 0; screenIndex < 3; screenIndex++) await press('Continue');

  const hand = () => screen.getByRole('list', { name: 'Your hand' });
  const twoMan = () => within(hand()).getByRole('button', { name: '2 Man' });
  await userEvent.click(twoMan());
  await userEvent.click(twoMan());
  expect(screen.getByRole('alert')).toHaveTextContent('part of a finished block');
  await press('Keep it');
  expect(twoMan()).toBeVisible();

  await press('Riichi');
  const ninePin = () => within(hand()).getByRole('button', { name: '9 Pin' });
  await userEvent.click(ninePin());
  await userEvent.click(ninePin());
  expect(await screen.findByText('Your hand is complete!', {}, { timeout: 8000 })).toBeVisible();
  expect(screen.getByRole('heading', { name: /Riichi.*Ready Declaration/ })).toBeVisible();
  expect(screen.queryByText('Chi')).not.toBeInTheDocument();
}, 15_000);

/** The sentence above the hand that tells what just happened, tiles included. */
const story = () => screen.getByRole('status', { name: 'What just happened' });

const tilesIn = (element: HTMLElement) =>
  within(element)
    .getAllByRole('img')
    .map((tile) => tile.getAttribute('aria-label'));

it('shows every discard and the draw that follows it', async () => {
  await openApp('#/learn/standard/riichi');
  for (let screenIndex = 0; screenIndex < 3; screenIndex++) await press('Continue');
  expect(story()).toHaveTextContent(/You drew.*Now discard one/);

  await press('Riichi');
  const hand = () => screen.getByRole('list', { name: 'Your hand' });
  const ninePin = () => within(hand()).getByRole('button', { name: '9 Pin' });
  await userEvent.click(ninePin());
  await userEvent.click(ninePin());
  expect(story()).toHaveTextContent(/You discarded.*Now you draw a new one/);
  expect(tilesIn(story())).toEqual(['9 Pin']);
  expect(within(hand()).getAllByRole('button')).toHaveLength(13);

  await waitFor(() => expect(story()).toHaveTextContent(/the one you needed/), {
    timeout: 3000,
  });
  expect(tilesIn(story())).toEqual([expect.stringMatching(/^[25] Sou$/)]);
  expect(within(hand()).getAllByRole('button')).toHaveLength(14);
}, 15_000);

it('refuses a wrong move at the table and goes on after the right one', async () => {
  await openApp('#/learn/standard/ron-tsumo');
  await press('Continue');
  await press('To the table');
  const hand = () => screen.getByRole('list', { name: 'Your hand' });
  const twice = async (name: string) => {
    for (let tap = 0; tap < 2; tap++) {
      await userEvent.click(within(hand()).getAllByRole('button', { name })[0]!);
    }
  };

  await twice('2 Man');
  expect(screen.getByText('Not this time.')).toBeVisible();
  expect(within(hand()).getByRole('button', { name: '2 Man' })).toBeVisible();

  await twice('East');
  await userEvent.click(await screen.findByRole('button', { name: 'Ron' }, { timeout: 8000 }));
  await press('Skip');
  expect(screen.getByRole('heading', { name: 'You: Ron on Across' })).toBeVisible();
  await press('Continue');
  expect(screen.getByText('You win by Ron. Who pays?')).toBeVisible();
}, 15_000);

it('shows what a hand loses when it is opened', async () => {
  await openApp('#/learn/standard/open-closed');
  await press('Continue');
  await press('Continue');
  expect(screen.getByRole('heading', { name: 'Open, after one Chi' })).toBeVisible();
  expect(screen.getByText(/Can’t win without a yaku/)).toBeVisible();
});
