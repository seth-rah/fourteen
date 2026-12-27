import { screen, within } from '@testing-library/dom';
import { render } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { settings } from '../../app/store.svelte';
import { coachTexts } from '../../content/coach';
import { fill } from '../../content/fill';
import { positionNames } from '../../content/positions';
import { tileName } from '../../content/tileNames';
import { ui } from '../../content/ui';
import { inFu, inHan } from '../../content/units';
import { wording } from '../../content/wording.testkit';
import { rulesFor } from '../../engine/rules';
import type { Action } from '../../engine/state';
import type { PlayerCount } from '../../engine/tiles';
import type { PlayerView } from '../../engine/view';
import { Game } from './game.svelte';
import Table from './Table.svelte';

const east = tileName('1z').en;
const north = tileName('4z').en;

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
  within(screen.getByRole('list', { name: ui.yourHand.en }))
    .getAllByRole('button', { name })
    .at(-1)!;

async function discard(name: string) {
  await user.click(ownTile(name));
  await user.click(ownTile(name));
}

const ownRiver = () =>
  screen.getByRole('list', { name: fill(ui.discardsOf, { name: positionNames.bottom }).en });

beforeEach(() => {
  vi.useFakeTimers();
  document.body.innerHTML = '';
});

afterEach(() => vi.useRealTimers());

it.each([
  { offer: 'Kita', drawn: north, players: 3, hand: '234p345s678s55z66z', draws: '9p1p1p4z' },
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
    .filter((name) => name !== ui.faceDownTile.en);

const deadWall = () => screen.getByRole('group', { name: ui.deadWall.en });

it('opens another dora indicator in the dead wall after a Kan', async () => {
  sitDown(4, '234p345p999s55z66z', '9s');
  expect(faceUpIn(deadWall())).toHaveLength(1);

  await user.click(screen.getByRole('button', { name: /^Kan/ }));
  await vi.advanceTimersByTimeAsync(1000);
  expect(faceUpIn(deadWall())).toHaveLength(2);
});

const waits = () => screen.getByRole('region', { name: ui.waitingFor.en });

it('shows what a Riichi would wait for and how many copies are left', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  await user.click(screen.getByRole('button', { name: 'Riichi' }));
  expect(screen.getByText(wording(ui.riichiPick))).toBeVisible();

  await user.click(ownTile(east));
  expect(screen.getByText(wording(ui.riichiThrow))).toBeVisible();
  expect(faceUpIn(waits())).toEqual(expect.arrayContaining(['4 Sou', '7 Sou']));
  expect(within(waits()).getByText('× 4')).toBeVisible();
  expect(within(waits()).getByText('× 3')).toBeVisible();
  expect(within(waits()).getByText(`(${fill(ui.tilesLeft, { n: 7 }).en})`)).toBeVisible();
});

const choices = () => screen.queryByRole('region', { name: ui.readyChoices.en });

it('says which discard leaves one tile missing, then what it would wait for', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  expect(choices()).toHaveTextContent(fill(ui.waitingTiles, { n: 7 }).en);

  await user.click(within(choices()!).getByRole('button', { name: east }));
  expect(ownTile(east)).toHaveAttribute('aria-pressed', 'true');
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
  await user.click(ownTile(east));
  expect(waits()).toHaveTextContent(wording(ui.yakuNeedsRiichi));
});

it('shows an open hand which yaku it can still reach', async () => {
  sitDown(4, '13p345p68s23s55m19m', '1z9m9m2p');
  await discard(east);
  await vi.advanceTimersByTimeAsync(10_000);
  await user.click(
    screen.getByRole('button', {
      name: new RegExp(`^Chi ${fill(ui.callUses, { tiles: '1 Pin, 3 Pin' }).en.split('{')[0]}`),
    }),
  );
  await vi.advanceTimersByTimeAsync(2000);
  const outlook = screen.getByRole('region', { name: 'Yaku' });
  expect(outlook).toHaveTextContent(wording(ui.yakuMissing));
  expect(outlook).not.toHaveTextContent(/Riichi|Tanyao/);
});

it('warns when the wait was already discarded', async () => {
  sitDown(4, '234p345p678s56s99m', '4s1p1p1p1z');
  await discard('4 Sou');
  expect(within(waits()).getByRole('button', { name: 'Furiten' })).toBeVisible();
});

it('names the own tiles of an offered call and the tile it takes', async () => {
  sitDown(4, '55p234s678s99m123z', '1z5p');
  await discard(east);
  await vi.advanceTimersByTimeAsync(10_000);
  expect(
    screen.getByRole('button', {
      name: new RegExp(`Pon ${fill(ui.callUses, { tiles: '5 Pin, 5 Pin', tile: '5 Pin' }).en}`),
    }),
  ).toBeVisible();
});

it('enlarges the discards of a player', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p2p3p');
  await discard(east);
  await vi.advanceTimersByTimeAsync(10_000);
  await user.click(
    screen.getByRole('button', { name: fill(ui.enlarge, { name: positionNames.right }).en }),
  );

  const closeUp = screen.getByRole('dialog', { name: positionNames.right.en });
  expect(faceUpIn(closeUp)).toEqual(['1 Pin']);
  await user.click(within(closeUp).getByRole('button', { name: ui.close.en }));
  expect(closeUp).not.toBeInTheDocument();
});

/** Wins on the second draw with Menzen Tsumo, Pinfu and Tanyao. */
const win = async () => {
  sitDown(4, '234p345p678s56s22m', '1z9p9p9p7s');
  await discard(east);
  await vi.advanceTimersByTimeAsync(10_000);
  await user.click(screen.getByRole('button', { name: 'Tsumo' }));
};

const winShow = () => screen.queryByRole('region', { name: ui.win.en });

it('shows who won, then each yaku in turn, then the points', async () => {
  await win();
  expect(within(winShow()!).getByText('Tsumo')).toBeVisible();
  expect(within(winShow()!).getByText(positionNames.bottom.en)).toBeVisible();
  expect(within(winShow()!).queryByText('Tanyao')).not.toBeInTheDocument();

  await vi.advanceTimersByTimeAsync(1600);
  const yaku = () => within(winShow()!).getAllByRole('listitem');
  expect(yaku()).toHaveLength(1);
  await vi.advanceTimersByTimeAsync(2700);
  expect(yaku().length).toBeGreaterThanOrEqual(3);

  await vi.advanceTimersByTimeAsync(3500);
  expect(
    within(winShow()!).getByText(new RegExp(`${inHan('').en} \\+ ${inFu(20).en}`)),
  ).toBeVisible();
  expect(within(winShow()!).getByText(wording(ui.points))).toBeVisible();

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
  await user.click(within(winShow()!).getByRole('button', { name: ui.skip.en }));
  expect(winShow()).not.toBeInTheDocument();
});

const hint = () => screen.getByRole('region', { name: ui.hint.en });

it('compares the selected tile with the advised one and closes after the move', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  await user.click(screen.getByRole('button', { name: ui.hint.en }));
  expect(hint()).toHaveTextContent(ui.oneTileAway.en);
  await user.click(ownTile('9 Man'));
  expect(hint()).not.toHaveTextContent(wording(coachTexts.compare.slower));

  await user.click(screen.getByRole('button', { name: ui.showMove.en }));
  expect(hint()).toHaveTextContent(wording(coachTexts.compare.slower));
  const helpful = within(hint()).getByRole('list', { name: ui.helpsNext.en });
  expect(faceUpIn(helpful)).toEqual(expect.arrayContaining(['4 Sou', '7 Sou']));

  await discard(east);
  expect(screen.queryByRole('region', { name: ui.hint.en })).not.toBeInTheDocument();
});

it('deselects a tile when the player taps an empty place, but not when they use a button', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  await user.click(ownTile(east));
  await user.click(screen.getByRole('button', { name: ui.hint.en }));
  expect(ownTile(east)).toHaveAttribute('aria-pressed', 'true');

  await user.click(document.body);
  expect(ownTile(east)).toHaveAttribute('aria-pressed', 'false');
});

it('lets the coach name every move and explain more on request', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p', true);
  expect(screen.getByRole('status', { name: ui.coach.en })).toHaveTextContent(/Riichi/);
  await user.click(screen.getByRole('button', { name: ui.more.en }));
  expect(within(hint()).getByRole('list', { name: ui.helpsNext.en })).toBeVisible();
});

it('keeps the keyboard focus with the hint and gives it back afterwards', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  await user.click(screen.getByRole('button', { name: ui.hint.en }));
  expect(hint()).toHaveFocus();
  await user.click(screen.getByRole('button', { name: ui.showMove.en }));
  expect(hint()).toHaveFocus();
  await user.click(within(hint()).getByRole('button', { name: ui.close.en }));
  expect(screen.getByRole('button', { name: ui.hint.en })).toHaveFocus();
});

it('returns the keyboard focus after an enlarged view is closed', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  const enlarge = screen.getByRole('button', { name: fill(ui.enlarge, { name: ui.deadWall }).en });
  await user.click(enlarge);
  await user.keyboard('{Escape}');
  expect(enlarge).toHaveFocus();
});

it('names the dora only where the dead wall is enlarged', async () => {
  sitDown(4, '234p345p678s56s99m', '1z1p1p1p');
  expect(screen.queryByRole('group', { name: 'Dora' })).not.toBeInTheDocument();

  await user.click(
    screen.getByRole('button', { name: fill(ui.enlarge, { name: ui.deadWall }).en }),
  );
  const closeUp = screen.getByRole('dialog', { name: ui.deadWall.en });
  expect(within(closeUp).getByRole('group', { name: 'Dora' })).toHaveTextContent(ui.pointsAt.en);
});

it('marks red fives in the own hand as dora', () => {
  sitDown(4, '234p340p678s56s99m', '1z1p1p1p');
  expect(ownTile(tileName('0p').en)).toHaveAccessibleDescription('Dora');
  expect(ownTile('6 Sou')).not.toHaveAccessibleDescription();
});

it('tells where the other copies of a selected tile are', async () => {
  sitDown(4, '234p345p678s56s99m', '1z2p9p9p1s');
  await discard(east);
  await vi.advanceTimersByTimeAsync(10_000);
  await user.click(ownTile('2 Pin'));
  expect(
    screen.getByRole('status', { name: fill(ui.whereIs, { tile: tileName('2p') }).en }),
  ).toHaveTextContent(fill(ui.copiesSeen, { n: 1, left: 2 }).en);
});
