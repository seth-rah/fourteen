import { screen, within } from '@testing-library/dom';
import { render } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { rulesFor } from '../../engine/rules';
import type { Action } from '../../engine/state';
import type { PlayerCount } from '../../engine/tiles';
import type { PlayerView } from '../../engine/view';
import { Game } from './game.svelte';
import Table from './Table.svelte';

const user = userEvent.setup({ advanceTimers: (ms) => vi.advanceTimersByTimeAsync(ms) });

const passOrDiscardDrawn = ({ legal, drawnId }: PlayerView): Action =>
  legal.find((action) => action.type === 'discard' && action.tileId === drawnId) ?? {
    type: 'pass',
  };

function sitDown(players: PlayerCount, hand: string, draws: string) {
  const game = new Game({
    rules: rulesFor(players, 'east'),
    seed: 1,
    script: { hands: [hand], draws },
    viewer: 0,
    decide: passOrDiscardDrawn,
  });
  render(Table, { game });
}

const ownTile = (name: string) =>
  within(screen.getByRole('list', { name: 'Your hand' }))
    .getAllByRole('button', { name })
    .at(-1)!;

async function discard(name: string) {
  await user.click(ownTile(name));
  await user.click(ownTile(name));
}

const ownRiver = () => screen.getByRole('list', { name: 'Discards: You' });

beforeEach(() => {
  vi.useFakeTimers();
  document.body.innerHTML = '';
});

afterEach(() => vi.useRealTimers());

it.each([
  { offer: 'Kita', drawn: 'North', players: 3, hand: '234p345s678s55z66z', draws: '9p1p1p4z' },
  { offer: /^Kan/, drawn: '9 Sou', players: 4, hand: '234p345p999s55z66z', draws: '9p1p1p1p9s' },
] as const)(
  'lets a player in Riichi discard instead of taking $offer',
  async ({ offer, drawn, players, hand, draws }) => {
    sitDown(players, hand, draws);
    await user.click(screen.getByRole('button', { name: 'Riichi' }));
    await discard('9 Pin');
    await vi.advanceTimersByTimeAsync(10_000);

    expect(screen.getByRole('button', { name: offer })).toBeVisible();
    await discard(drawn);
    expect(within(ownRiver()).getByRole('img', { name: drawn })).toBeInTheDocument();
  },
);
