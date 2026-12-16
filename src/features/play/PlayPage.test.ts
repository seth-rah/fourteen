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

const kitaButton = () => screen.queryByRole('button', { name: 'Kita' });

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

const notice = () => screen.queryByRole('region', { name: /tool for learning, not for pro/ });

it('says before and during a game which help is only there for learning', async () => {
  expect(notice()).toHaveTextContent(/Hints and a coach/);
  await press('Start');
  expect(notice()).not.toBeInTheDocument();

  await press('Learning table');
  expect(notice()).toHaveTextContent(/Where else a tile lies/);
  await press('Close');
  expect(notice()).not.toBeInTheDocument();
});

it('labels a hint as a learning aid', async () => {
  await press('Start');
  await reachOwnTurn();
  await press('Hint');
  expect(screen.getByRole('region', { name: 'Hint' })).toHaveTextContent('Learning aid');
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

it('answers a hint with a question first and names the move on request', async () => {
  await press('Start');
  await reachOwnTurn();
  expect(screen.queryByRole('region', { name: 'Hint' })).not.toBeInTheDocument();

  await press('Hint');
  const hint = screen.getByRole('region', { name: 'Hint' });
  expect(hint).toHaveTextContent(/Your blocks/);
  expect(hint).toHaveTextContent(/\?/);
  expect(hint).not.toHaveTextContent(/Discard|Riichi/);

  await press('Show the move');
  expect(hint).toHaveTextContent(/Discard|Riichi/);
  const copies = within(within(hint).getByRole('list', { name: 'These help you next' }))
    .getAllByText(/^× /)
    .map((count) => Number(count.textContent!.slice(2)));
  const total = copies.reduce((sum, count) => sum + count, 0);
  expect(hint).toHaveTextContent(new RegExp(`Helpful tiles left: ${total}\\b`));

  await press('Close');
  expect(hint).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Hint' })).toBeVisible();
});

/** Discards every drawn tile until the match is over, calling `onMove` before each move. */
async function playToTheEnd(onMove?: () => Promise<void>) {
  for (let move = 0; move < 400 && !screen.queryByText('Match result'); move++) {
    await reachOwnTurn();
    await onMove?.();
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
}

it('plays a whole match through to the final result', async () => {
  await press('Start');
  await playToTheEnd();
  expect(screen.getByRole('heading', { name: 'Match result' })).toBeInTheDocument();
  expect(screen.getByText(/You played with learning aids/)).toBeInTheDocument();
  expect(screen.getAllByRole('row').length).toBeGreaterThanOrEqual(4);

  await press('Return to menu');
  expect(await screen.findByRole('navigation', { name: 'Sections' })).toBeInTheDocument();
});

it('plays a whole match of three with Kita and without Chi', async () => {
  let kitaCount = 0;
  await user.click(screen.getByRole('radio', { name: /Sanma/ }));
  await press('Start');
  expect(screen.queryByRole('region', { name: 'Across' })).not.toBeInTheDocument();
  await playToTheEnd(async () => {
    expect(screen.queryByRole('button', { name: /^Chi/ })).not.toBeInTheDocument();
    for (let kita = kitaButton(); kita; kita = kitaButton()) {
      kitaCount++;
      await user.click(kita);
      await reachOwnTurn();
    }
  });
  expect(screen.getByRole('heading', { name: 'Match result' })).toBeInTheDocument();
  expect(kitaCount).toBeGreaterThan(0);
});
