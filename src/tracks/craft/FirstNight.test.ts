import { readFileSync } from 'node:fs';
import { fireEvent, screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fill } from '../../content/fill';
import { tileName } from '../../content/tileNames';
import { ui } from '../../content/ui';
import { inThisOrder, startingWith, wording } from '../../content/wording.testkit';
import { scoreWin } from '../../engine/score';
import { explainWin } from '../../explain/explainWin';
import { craftTrack } from '.';
import { itemNames, type ItemId } from './items';
import { kitGroups, kitHand } from './nightKit';
import { recipes } from './recipes';
import { craftTexts } from './texts';
import type { CraftScreen } from '../types';

const stairs = craftTrack.stages[0]!.lessons[0]!.screens[0] as CraftScreen;

const GIVEAWAYS = /mahjong|riichi|tile/i;

async function openPage(language: 'en' | 'de' = 'en') {
  vi.resetModules();
  document.body.innerHTML = '';
  localStorage.setItem('fourteen', JSON.stringify({ version: 1, settings: { language } }));
  const { default: FirstNight } = await import('./FirstNight.svelte');
  const { render } = await import('@testing-library/svelte');
  render(FirstNight);
}

const press = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }));

const take = (item: ItemId) => press(new RegExp(`^${itemNames[item].en} ×`));

const cell = (row: number, column: number) => startingWith(fill(craftTexts.cell, { row, column }));

const place = async (item: ItemId, cells: [row: number, column: number][]) => {
  await take(item);
  for (const [row, column] of cells) await press(cell(row, column));
};

const acrossRow = (row: number): [number, number][] => [
  [row, 1],
  [row, 2],
  [row, 3],
];

async function craftKit() {
  await place('wheat', acrossRow(2));
  await press(craftTexts.craft.en);
  await place('wool', acrossRow(1));
  await place('planks', acrossRow(2));
  await press(craftTexts.craft.en);
  await press(craftTexts.openChest.en);
  await place('bamboo-planks', [
    [1, 2],
    [2, 2],
  ]);
  await press(craftTexts.craft.en);
  await place('cobblestone', acrossRow(1));
  await place('stick', [
    [2, 2],
    [3, 2],
  ]);
  await press(craftTexts.craft.en);
}

beforeEach(() => localStorage.clear());

describe('the first night', () => {
  it('explains every gathered item by its tile and leads on to the lessons', async () => {
    await openPage();
    await craftKit();
    expect(screen.getByText(wording(craftTexts.ready))).toBeVisible();

    await press(craftTexts.sleep.en);
    expect(screen.getByRole('heading', { name: craftTexts.revealTitle.en })).toBeVisible();
    await press(craftTexts.skip.en);

    const rows = within(screen.getByRole('list', { name: craftTexts.gathered.en }));
    const meanings = rows.getAllByRole('listitem').map((row) => ({
      tile: within(row).getByRole('img').getAttribute('aria-label'),
      text: row.textContent,
    }));
    expect(meanings).toEqual(
      kitGroups.map(({ tile, match }) => ({
        tile: tileName(tile).en,
        text: expect.stringContaining(match.en),
      })),
    );
    expect(screen.getByText(wording(craftTexts.complete))).toBeVisible();
    expect(screen.getByRole('link', { name: craftTexts.showMe.en })).toHaveAttribute(
      'href',
      expect.stringContaining('#/learn/craft'),
    );

    expect(screen.getByRole('heading', { name: /Suuankou Tanki/, hidden: true })).not.toBeVisible();
    await userEvent.click(screen.getByText(craftTexts.points.en));
    expect(screen.getByRole('heading', { name: /Suuankou Tanki/ })).toBeVisible();
  }, 15_000);

  it('plays through all groups and the pair without a tap', async () => {
    await openPage();
    await craftKit();
    vi.useFakeTimers();
    try {
      fireEvent.click(screen.getByRole('button', { name: craftTexts.sleep.en }));
      await vi.advanceTimersByTimeAsync(0);
      const told: (string | null)[] = [];
      while (!screen.queryByRole('link', { name: craftTexts.showMe.en })) {
        const caption = screen.getByRole('status').textContent;
        if (told.at(-1) !== caption) told.push(caption);
        await vi.advanceTimersByTimeAsync(500);
        expect(told.length).toBeLessThan(10);
      }
      expect(told).toEqual([
        ...kitGroups.map(({ match, role }) => expect.stringMatching(inThisOrder(match, role))),
        expect.stringMatching(wording(craftTexts.complete)),
      ]);
    } finally {
      vi.useRealTimers();
    }
  }, 15_000);

  it('explains a wrong recipe and keeps all items', async () => {
    await openPage();
    await place('wheat', [
      [1, 1],
      [2, 2],
      [3, 3],
    ]);
    await press(craftTexts.craft.en);
    expect(screen.getByText(wording(recipes.bread.hint))).toBeVisible();

    for (const line of [1, 2, 3]) await press(cell(line, line));
    expect(screen.getByRole('button', { name: `${itemNames.wheat.en} × 3` })).toBeVisible();
  });

  it('says that oak is the wrong wood for sticks and keeps it for the bed', async () => {
    await openPage();
    await place('planks', [
      [1, 1],
      [2, 1],
    ]);
    await press(craftTexts.craft.en);
    expect(screen.getByText(wording(craftTexts.wrongWood))).toBeVisible();
    expect(screen.queryByText(wording(craftTexts.nothing))).not.toBeInTheDocument();

    await press(cell(1, 1));
    await press(cell(2, 1));
    expect(screen.getByRole('button', { name: `${itemNames.planks.en} × 3` })).toBeVisible();
  });

  it('is one bamboo plank short until the chest is opened', async () => {
    await openPage();
    expect(
      screen.getByRole('button', { name: `${itemNames['bamboo-planks'].en} × 1` }),
    ).toBeVisible();
    expect(screen.queryByRole('button', { name: craftTexts.openChest.en })).not.toBeInTheDocument();
  });

  it.each(['en', 'de'] as const)('gives nothing away before the reveal (%s)', async (language) => {
    await openPage(language);
    const labels = [...document.body.querySelectorAll('[aria-label], [alt], [title]')].flatMap(
      (element) => ['aria-label', 'alt', 'title'].map((name) => element.getAttribute(name) ?? ''),
    );
    expect(document.title).not.toMatch(GIVEAWAYS);
    expect(document.body.textContent).not.toMatch(GIVEAWAYS);
    expect(labels.join(' ')).not.toMatch(GIVEAWAYS);
  });

  it('gives nothing away in the link preview', () => {
    const page = new DOMParser().parseFromString(
      readFileSync('craft/index.html', 'utf8'),
      'text/html',
    );
    const previews = [...page.querySelectorAll('meta[content]')].map((meta) =>
      meta.getAttribute('content'),
    );
    expect([page.title, ...previews].join(' ')).not.toMatch(GIVEAWAYS);
  });

  it('ends in a double Yakuman', () => {
    const result = scoreWin(kitHand)!;
    expect(explainWin(result).steps.map(({ term }) => term)).toEqual(['suuankou-tanki']);
    expect(result.yakuman).toBe(2);
  });
});

it('lets a crafted recipe turn into tiles inside a lesson', async () => {
  vi.resetModules();
  document.body.innerHTML = '';
  history.replaceState(null, '', '/#/learn/craft/stairs');
  const { default: App } = await import('../../App.svelte');
  const { render } = await import('@testing-library/svelte');
  render(App);

  await place('cobblestone', [[1, 3], [2, 2], [2, 3], ...acrossRow(3)]);
  await press(craftTexts.craft.en);
  expect(screen.getByRole('img', { name: `3 × ${itemNames.cobblestone.en}` })).toBeVisible();
  expect(await screen.findByRole('img', { name: '3 Pin' }, { timeout: 3000 })).toBeVisible();
  expect(screen.getByText(wording(stairs.why))).toBeVisible();
  expect(within(document.body).getByRole('button', { name: ui.continue.en })).toBeEnabled();
});
