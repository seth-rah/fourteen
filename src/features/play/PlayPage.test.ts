import { screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { coachTexts } from '../../content/coach';
import { fill } from '../../content/fill';
import { learningAids, learningNotice } from '../../content/learningNotice';
import { positionNames } from '../../content/positions';
import { leadingName, terms } from '../../content/terms';
import { windNames } from '../../content/tileNames';
import { ui, yakuTabs } from '../../content/ui';
import { oneOf, startingWith, wording } from '../../content/wording.testkit';

const namesTheMove = new RegExp(`${wording(ui.discardTile).source}|Riichi`);

/** Lets the bots and all pauses run without waiting for them. */
const settle = () => vi.advanceTimersByTimeAsync(60_000);

const user = userEvent.setup({ advanceTimers: (ms) => vi.advanceTimersByTimeAsync(ms) });

const press = (name: string | RegExp) => user.click(screen.getByRole('button', { name }));

const hand = () => screen.getByRole('list', { name: ui.yourHand.en });

const handTiles = () => within(hand()).getAllByRole('button');

const tappable = () => handTiles().filter((tile) => tile.getAttribute('aria-disabled') !== 'true');

const kitaButton = () => screen.queryByRole('button', { name: 'Kita' });

/** Skips every offer until it is the player's own turn, or the hand is over. */
async function reachOwnTurn() {
  await settle();
  for (let skip = screen.queryByRole('button', { name: ui.pass.en }); skip;) {
    await user.click(skip);
    await settle();
    skip = screen.queryByRole('button', { name: ui.pass.en });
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

async function returnToGame() {
  await press(ui.backToGame.en);
  await vi.advanceTimersByTimeAsync(100);
}

const notice = () => screen.queryByRole('region', { name: wording(learningNotice.title) });

it('says before and during a game which help is only there for learning', async () => {
  expect(notice()).toHaveTextContent(wording(learningAids[0]!));
  await press(ui.startGame.en);
  expect(notice()).not.toBeInTheDocument();

  await press(learningNotice.tableTag.en);
  expect(notice()).toHaveTextContent(wording(learningAids[3]!));
  await press(ui.close.en);
  expect(notice()).not.toBeInTheDocument();
});

it('lets the player look things up and return to the same game', async () => {
  await press(ui.startGame.en);
  await reachOwnTurn();
  const tiles = () => handTiles().map((tile) => tile.getAttribute('aria-label'));
  const before = tiles();
  const lookUp = () => screen.queryByRole('dialog', { name: ui.lookUp.en });
  const follow = (name: string | RegExp) =>
    user.click(within(lookUp()!).getByRole('link', { name }));
  const heading = (name: RegExp) => within(lookUp()!).getByRole('heading', { level: 1, name });

  await press(startingWith(ui.lookUp));
  expect(heading(wording(ui.dictionary))).toBeVisible();
  await follow(/^Furiten/);
  expect(heading(/Furiten/)).toBeVisible();
  await follow(ui.yaku.en);
  await follow(yakuTabs['2'].en);
  expect(within(lookUp()!).getByRole('heading', { name: /Chiitoitsu/ })).toBeVisible();
  await follow(ui.scoring.en);
  await follow(ui.scoreTable.en);
  expect(within(lookUp()!).getByRole('table', { name: ui.scoreTable.en })).toBeVisible();

  await returnToGame();
  expect(lookUp()).not.toBeInTheDocument();
  expect(tiles()).toEqual(before);
  expect(location.hash).toBe('#/play');

  await press(startingWith(ui.lookUp));
  expect(within(lookUp()!).getByRole('table', { name: ui.scoreTable.en })).toBeVisible();
  await user.keyboard('{Escape}');
  await vi.advanceTimersByTimeAsync(100);
  expect(lookUp()).not.toBeInTheDocument();
  await user.click(tappable()[0]!);
  expect(screen.getByText(wording(ui.copiesSeen))).toBeVisible();
});

it('makes the others wait while the player looks something up', async () => {
  await press(ui.startGame.en);
  await reachOwnTurn();
  const discarded = () => within(screen.getByRole('main')).queryAllByRole('img', { hidden: true });
  const [tile] = tappable();
  await user.click(tile!);
  await user.click(tile!);
  await press(startingWith(ui.lookUp));
  const shown = discarded().length;
  await settle();
  expect(discarded()).toHaveLength(shown);

  await returnToGame();
  await reachOwnTurn();
  expect(handTiles()).toHaveLength(14);
});

it('opens a term from the table on top of the game', async () => {
  await press(ui.startGame.en);
  await reachOwnTurn();
  await press(ui.deadWall.en);
  HTMLElement.prototype.hidePopover ??= () => {};
  await user.click(
    screen
      .getAllByRole('link', { hidden: true })
      .find((link) => link.getAttribute('href') === '#/dictionary/dead-wall')!,
  );
  const lookUp = screen.getByRole('dialog', { name: ui.lookUp.en });
  expect(
    within(lookUp).getByRole('heading', {
      level: 1,
      name: wording(leadingName(terms['dead-wall'])),
    }),
  ).toBeVisible();
  await returnToGame();
  expect(hand()).toBeVisible();
  expect(location.hash).toBe('#/play');
});

it('labels a hint as a learning aid', async () => {
  await press(ui.startGame.en);
  await reachOwnTurn();
  await press(ui.hint.en);
  expect(screen.getByRole('region', { name: ui.hint.en })).toHaveTextContent(
    learningNotice.aidTag.en,
  );
});

it('discards a tile on the second tap and lets the others play', async () => {
  await press(ui.startGame.en);
  await reachOwnTurn();
  const [tile] = tappable();
  const name = tile!.getAttribute('aria-label')!;

  await user.click(tile!);
  const river = screen.getByRole('list', {
    name: fill(ui.discardsOf, { name: positionNames.bottom }).en,
  });
  expect(within(river).queryByRole('img', { name })).not.toBeInTheDocument();
  await user.click(tile!);
  expect(within(river).getByRole('img', { name })).toBeInTheDocument();

  await reachOwnTurn();
  expect(handTiles()).toHaveLength(14);
});

it('answers a hint with a question first and names the move on request', async () => {
  await press(ui.startGame.en);
  await reachOwnTurn();
  expect(screen.queryByRole('region', { name: ui.hint.en })).not.toBeInTheDocument();

  await press(ui.hint.en);
  const hint = screen.getByRole('region', { name: ui.hint.en });
  expect(hint).toHaveTextContent(wording(ui.yourBlocks));
  expect(hint).toHaveTextContent(/\?/);
  expect(hint).not.toHaveTextContent(namesTheMove);

  await press(ui.showMove.en);
  expect(hint).toHaveTextContent(namesTheMove);
  const copies = within(within(hint).getByRole('list', { name: ui.helpsNext.en }))
    .getAllByText(/^× /)
    .map((count) => Number(count.textContent!.slice(2)));
  const total = copies.reduce((sum, count) => sum + count, 0);
  const { most, tied, close } = coachTexts.speed;
  const counted = [most, tied, close].map((text) => fill(text, { n: total }));
  expect(hint).toHaveTextContent(oneOf(...counted));

  await press(ui.close.en);
  expect(hint).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: ui.hint.en })).toBeVisible();
});

/** Discards every drawn tile until the match is over, calling `onMove` before each move. */
async function playToTheEnd(onMove?: () => Promise<void>) {
  for (let move = 0; move < 400 && !screen.queryByText(ui.matchResult.en); move++) {
    await reachOwnTurn();
    await onMove?.();
    const next = screen.queryByRole('button', { name: ui.nextHand.en });
    if (next) {
      await user.click(next);
      continue;
    }
    if (!screen.queryByRole('list', { name: ui.yourHand.en })) continue;
    const drawn = tappable().at(-1)!;
    await user.click(drawn);
    await user.click(drawn);
  }
}

it('plays a whole match through to the final result', async () => {
  await press(ui.startGame.en);
  await playToTheEnd();
  expect(screen.getByRole('heading', { name: ui.matchResult.en })).toBeInTheDocument();
  expect(screen.getByText(wording(learningNotice.afterGame))).toBeInTheDocument();
  expect(screen.getAllByRole('row').length).toBeGreaterThanOrEqual(4);

  await press(ui.returnToMenu.en);
  expect(await screen.findByRole('navigation', { name: ui.sections.en })).toBeInTheDocument();
});

it('plays a whole match of three with Kita and without Chi', async () => {
  let kitaCount = 0;
  await user.click(screen.getByRole('radio', { name: /Sanma/ }));
  await press(ui.startGame.en);
  expect(screen.queryByRole('region', { name: positionNames.top.en })).not.toBeInTheDocument();
  await playToTheEnd(async () => {
    expect(screen.queryByRole('button', { name: /^Chi/ })).not.toBeInTheDocument();
    for (let kita = kitaButton(); kita; kita = kitaButton()) {
      kitaCount++;
      await user.click(kita);
      await reachOwnTurn();
    }
  });
  expect(screen.getByRole('heading', { name: ui.matchResult.en })).toBeInTheDocument();
  expect(kitaCount).toBeGreaterThan(0);
});

it('is in German once German is chosen', async () => {
  await user.click(screen.getByRole('radio', { name: 'DE' }));
  await press(ui.startGame.de);
  await settle();

  expect(screen.getAllByText(new RegExp(`^${windNames[0]!.de} 1`)).length).toBeGreaterThan(0);
  const names = within(screen.getByRole('list', { name: ui.yourHand.de }))
    .getAllByRole('button')
    .map((tile) => tile.getAttribute('aria-label')!);
  const shown = names.join(' ') + document.body.textContent;
  expect(shown).not.toMatch(/\b(East|South|North|Dragon|Skip|Discard|Wait|Dealer)\b/);
});
