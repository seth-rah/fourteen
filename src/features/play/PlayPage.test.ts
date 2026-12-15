import { screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

/** Lets the bots and all pauses run without waiting for them. */
const settle = () => vi.advanceTimersByTimeAsync(60_000);

const user = userEvent.setup({ advanceTimers: (ms) => vi.advanceTimersByTimeAsync(ms) });

const press = (name: string | RegExp) => user.click(screen.getByRole('button', { name }));

const hand = () => screen.getByRole('list', { name: 'Your hand' });

const handTiles = () => within(hand()).getAllByRole('button');

const tappable = () => handTiles().filter((tile) => tile.getAttribute('aria-disabled') !== 'true');

/** Skips every offer until it is the player's own turn, or the hand is over. */
async function reachOwnTurn() {
  await settle();
  for (let skip = screen.queryByRole('button', { name: 'Skip' }); skip;) {
    await user.click(skip);
    await settle();
    skip = screen.queryByRole('button', { name: 'Skip' });
  }
}

beforeEach(async () => {
  vi.useFakeTimers();
  vi.spyOn(Math, 'random').mockReturnValue(0.42);
  vi.resetModules();
  document.body.innerHTML = '';
  history.replaceState(null, '', '/#/play');
  const { default: App } = await import('../../App.svelte');
  const { render } = await import('@testing-library/svelte');
  render(App);
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it('discards a tile on the second tap and lets the others play', async () => {
  await press('Start');
  await reachOwnTurn();
  const [tile] = tappable();
  const name = tile!.getAttribute('aria-label')!;

  await user.click(tile!);
  const river = screen.getByRole('list', { name: 'Discards: You' });
  expect(within(river).queryByRole('img', { name })).not.toBeInTheDocument();
  await user.click(tile!);
  expect(within(river).getByRole('img', { name })).toBeInTheDocument();

  await reachOwnTurn();
  expect(handTiles()).toHaveLength(14);
});

it('gives a hint with a reason on request', async () => {
  await press('Start');
  await reachOwnTurn();
  expect(screen.queryByRole('status', { name: 'Coach' })).not.toBeInTheDocument();
  await press('Hint');
  expect(screen.getByRole('status', { name: 'Coach' })).toHaveTextContent(/Discard|Riichi/);
});

it('plays a whole match through to the final result', async () => {
  await press('Start');
  for (let move = 0; move < 400 && !screen.queryByText('Match result'); move++) {
    await reachOwnTurn();
    const next = screen.queryByRole('button', { name: 'Next hand' });
    if (next) {
      await user.click(next);
      continue;
    }
    if (!screen.queryByRole('list', { name: 'Your hand' })) continue;
    const drawn = tappable().at(-1)!;
    await user.click(drawn);
    await user.click(drawn);
  }
  expect(screen.getByRole('heading', { name: 'Match result' })).toBeInTheDocument();
  expect(screen.getAllByRole('row').length).toBeGreaterThanOrEqual(4);
}, 120_000);
