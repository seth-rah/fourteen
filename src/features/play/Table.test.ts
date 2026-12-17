import { screen, within } from '@testing-library/dom';
import { render } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { settings } from '../../app/store.svelte';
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

function sitDown(players: PlayerCount, hand: string, draws: string, coach = false) {
  const game = new Game({
    rules: rulesFor(players, 'east'),
    seed: 1,
    script: { hands: [hand], draws },
    viewer: 0,
    decide: passOrDiscardDrawn,
  });
  render(Table, { game, coach });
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

const faceUpIn = (container: HTMLElement) =>
  within(container)
    .queryAllByRole('img')
    .map((tile) => tile.getAttribute('aria-label'))
    .filter((name) => name !== 'Face-down tile');

const deadWall = () => screen.getByRole('group', { name: 'Dead wall' });

it('opens another dora indicator in the dead wall after a Kan', async () => {
  sitDown(4, '234p345p999s55z66z', '9s');
  expect(faceUpIn(deadWall())).toHaveLength(1);

  await user.click(screen.getByRole('button', { name: /^Kan/ }));
  await vi.advanceTimersByTimeAsync(1000);
  expect(faceUpIn(deadWall())).toHaveLength(2);
});

const waits = () => screen.getByRole('region', { name: 'You wait for' });

it('shows what a Riichi would wait for and how many copies are left', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  await user.click(screen.getByRole('button', { name: 'Riichi' }));
  expect(screen.getByText(/Tap a bright tile/)).toBeVisible();

  await user.click(ownTile('East'));
  expect(faceUpIn(waits())).toEqual(expect.arrayContaining(['4 Sou', '7 Sou']));
  expect(within(waits()).getByText('× 4')).toBeVisible();
  expect(within(waits()).getByText('× 3')).toBeVisible();
  expect(within(waits()).getByText('(7 left)')).toBeVisible();
});

const choices = () => screen.queryByRole('region', { name: 'You can be in Tenpai' });

it('says which discard leaves one tile missing, then what it would wait for', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  expect(choices()).toHaveTextContent('Waiting tiles: 7');

  await user.click(within(choices()!).getByRole('button', { name: 'East' }));
  expect(ownTile('East')).toHaveAttribute('aria-pressed', 'true');
  expect(faceUpIn(waits())).toEqual(expect.arrayContaining(['4 Sou', '7 Sou']));
  expect(waits()).toHaveTextContent(/Yaku: Pinfu/);
});

it('leaves the ready notice out when the settings say so', () => {
  settings.readyNotice = false;
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  expect(choices()).not.toBeInTheDocument();
  settings.readyNotice = true;
});

it('says when a closed hand could only win with Riichi or Tsumo', async () => {
  sitDown(4, '123p345p678s46s99m', '1z1p1p1p');
  await user.click(ownTile('East'));
  expect(waits()).toHaveTextContent(
    /no yaku yet, so you can’t Ron. Declare Riichi or win by Tsumo/,
  );
});

it('shows an open hand which yaku it can still reach', async () => {
  sitDown(4, '13p345p68s23s55m19m', '1z9m9m2p');
  await discard('East');
  await vi.advanceTimersByTimeAsync(10_000);
  await user.click(screen.getByRole('button', { name: /^Chi with your 1 Pin, 3 Pin/ }));
  await vi.advanceTimersByTimeAsync(2000);
  const outlook = screen.getByRole('region', { name: 'Yaku' });
  expect(outlook).toHaveTextContent(/no yaku yet/);
  expect(outlook).not.toHaveTextContent(/Riichi|Tanyao/);
});

it('warns when the wait was already discarded', async () => {
  sitDown(4, '234p345p678s56s99m', '4s1p1p1p1z');
  await discard('4 Sou');
  expect(within(waits()).getByRole('button', { name: 'Furiten' })).toBeVisible();
});

it('names the own tiles of an offered call and the tile it takes', async () => {
  sitDown(4, '55p234s678s99m123z', '1z5p');
  await discard('East');
  await vi.advanceTimersByTimeAsync(10_000);
  expect(
    screen.getByRole('button', { name: /Pon with your 5 Pin, 5 Pin, taking 5 Pin/ }),
  ).toBeVisible();
});

it('enlarges the discards of a player', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p2p3p');
  await discard('East');
  await vi.advanceTimersByTimeAsync(10_000);
  await user.click(screen.getByRole('button', { name: 'Show larger: Right' }));

  const closeUp = screen.getByRole('dialog', { name: 'Right' });
  expect(faceUpIn(closeUp)).toEqual(['1 Pin']);
  await user.click(within(closeUp).getByRole('button', { name: 'Close' }));
  expect(closeUp).not.toBeInTheDocument();
});

/** Wins on the second draw with Menzen Tsumo, Pinfu and Tanyao. */
const win = async () => {
  sitDown(4, '234p345p678s56s22m', '1z9p9p9p7s');
  await discard('East');
  await vi.advanceTimersByTimeAsync(10_000);
  await user.click(screen.getByRole('button', { name: 'Tsumo' }));
};

const winShow = () => screen.queryByRole('region', { name: 'Win' });

it('shows who won, then each yaku in turn, then the points', async () => {
  await win();
  expect(within(winShow()!).getByText('Tsumo')).toBeVisible();
  expect(within(winShow()!).getByText('You')).toBeVisible();
  expect(within(winShow()!).queryByText('Tanyao')).not.toBeInTheDocument();

  await vi.advanceTimersByTimeAsync(1600);
  const yaku = () => within(winShow()!).getAllByRole('listitem');
  expect(yaku()).toHaveLength(1);
  await vi.advanceTimersByTimeAsync(2700);
  expect(yaku().length).toBeGreaterThanOrEqual(3);

  await vi.advanceTimersByTimeAsync(3500);
  expect(within(winShow()!).getByText(/han \+ 20 fu/)).toBeVisible();
  expect(within(winShow()!).getByText(/points/)).toBeVisible();

  await vi.advanceTimersByTimeAsync(5000);
  expect(winShow()).not.toBeInTheDocument();
});

it('points out the tiles of each yaku while it is named', async () => {
  await win();
  await vi.advanceTimersByTimeAsync(1600);
  expect(within(winShow()!).getByTitle('Menzen Tsumo')).toBeVisible();
  expect(within(winShow()!).queryByTitle('Tanyao')).not.toBeInTheDocument();

  await vi.advanceTimersByTimeAsync(1300);
  expect(within(winShow()!).queryByTitle('Menzen Tsumo')).not.toBeInTheDocument();
});

it('lets the player skip the win show', async () => {
  await win();
  await user.click(within(winShow()!).getByRole('button', { name: 'Skip' }));
  expect(winShow()).not.toBeInTheDocument();
});

const hint = () => screen.getByRole('region', { name: 'Hint' });

it('compares the selected tile with the advised one and closes after the move', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  await user.click(screen.getByRole('button', { name: 'Hint' }));
  expect(hint()).toHaveTextContent('One tile is missing.');
  await user.click(ownTile('9 Man'));
  expect(hint()).not.toHaveTextContent(/one step further/);

  await user.click(screen.getByRole('button', { name: 'Show the move' }));
  expect(hint()).toHaveTextContent(/one step further away/);
  const helpful = within(hint()).getByRole('list', { name: 'These help you next' });
  expect(faceUpIn(helpful)).toEqual(expect.arrayContaining(['4 Sou', '7 Sou']));

  await discard('East');
  expect(screen.queryByRole('region', { name: 'Hint' })).not.toBeInTheDocument();
});

it('lets the coach name every move and explain more on request', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p', true);
  expect(screen.getByRole('status', { name: 'Coach' })).toHaveTextContent(/Riichi/);
  await user.click(screen.getByRole('button', { name: 'More' }));
  expect(within(hint()).getByRole('list', { name: 'These help you next' })).toBeVisible();
});

it('keeps the keyboard focus with the hint and gives it back afterwards', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  await user.click(screen.getByRole('button', { name: 'Hint' }));
  expect(hint()).toHaveFocus();
  await user.click(screen.getByRole('button', { name: 'Show the move' }));
  expect(hint()).toHaveFocus();
  await user.click(within(hint()).getByRole('button', { name: 'Close' }));
  expect(screen.getByRole('button', { name: 'Hint' })).toHaveFocus();
});

it('returns the keyboard focus after an enlarged view is closed', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  const enlarge = screen.getByRole('button', { name: 'Show larger: Dead wall' });
  await user.click(enlarge);
  await user.keyboard('{Escape}');
  expect(enlarge).toHaveFocus();
});

it('names the dora only where the dead wall is enlarged', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  expect(screen.queryByRole('group', { name: 'Dora' })).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Show larger: Dead wall' }));
  const closeUp = screen.getByRole('dialog', { name: 'Dead wall' });
  expect(within(closeUp).getByRole('group', { name: 'Dora' })).toHaveTextContent('points at');
});

it('marks red fives in the own hand as dora', () => {
  sitDown(4, '234p340p678s56s99m', '1z1p1p1p');
  expect(ownTile('5 Pin, red')).toHaveAccessibleDescription('Dora');
  expect(ownTile('6 Sou')).not.toHaveAccessibleDescription();
});

it('tells where the other copies of a selected tile are', async () => {
  sitDown(4, '234p345p678s56s99m', '1z2p9p9p1s');
  await discard('East');
  await vi.advanceTimersByTimeAsync(10_000);
  await user.click(ownTile('2 Pin'));
  expect(screen.getByRole('status', { name: 'Where is 2 Pin?' })).toHaveTextContent(
    'On the table: 1. Not seen yet: 2.',
  );
});
