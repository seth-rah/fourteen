import { readFileSync } from 'node:fs';
import { fireEvent, screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { scoreWin } from '../../engine/score';
import { explainWin } from '../../explain/explainWin';
import { kitHand } from './nightKit';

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

const take = (item: string) => press(new RegExp(`^${item} ×`));

const place = async (item: string, cells: [row: number, column: number][]) => {
  await take(item);
  for (const [row, column] of cells) await press(new RegExp(`^Row ${row}, column ${column}`));
};

const acrossRow = (row: number): [number, number][] => [
  [row, 1],
  [row, 2],
  [row, 3],
];

async function craftKit() {
  await place('Wheat', acrossRow(2));
  await press('Craft');
  await place('Wool', acrossRow(1));
  await place('Oak planks', acrossRow(2));
  await press('Craft');
  await press('Open the chest');
  await place('Bamboo planks', [
    [1, 2],
    [2, 2],
  ]);
  await press('Craft');
  await place('Cobblestone', acrossRow(1));
  await place('Stick', [
    [2, 2],
    [3, 2],
  ]);
  await press('Craft');
}

beforeEach(() => localStorage.clear());

describe('the first night', () => {
  it('explains every gathered item by its tile and leads on to the lessons', async () => {
    await openPage();
    await craftKit();
    expect(screen.getByText(/exactly 14 items/)).toBeVisible();

    await press('Go to sleep');
    expect(screen.getByRole('heading', { name: 'That was mahjong.' })).toBeVisible();
    await press('Skip');

    const rows = within(screen.getByRole('list', { name: 'What you gathered' }));
    const meanings = rows.getAllByRole('listitem').map((row) => ({
      tile: within(row).getByRole('img').getAttribute('aria-label'),
      text: row.textContent,
    }));
    expect(meanings).toEqual([
      { tile: 'Green Dragon', text: expect.stringContaining('a plant') },
      { tile: 'White Dragon', text: expect.stringContaining('white wool') },
      { tile: '3 Man', text: expect.stringContaining('black strokes') },
      { tile: '3 Pin', text: expect.stringContaining('circles') },
      { tile: '2 Sou', text: expect.stringContaining('two pieces of bamboo') },
    ]);
    expect(screen.getByText(/four groups and one pair/)).toBeVisible();
    expect(screen.getByRole('link', { name: 'Show me how it works' })).toHaveAttribute(
      'href',
      expect.stringContaining('#/learn/craft'),
    );

    expect(screen.getByRole('heading', { name: /Suuankou Tanki/, hidden: true })).not.toBeVisible();
    await userEvent.click(screen.getByText('How many points is that?'));
    expect(screen.getByRole('heading', { name: /Suuankou Tanki/ })).toBeVisible();
  }, 15_000);

  it('plays through all groups and the pair without a tap', async () => {
    await openPage();
    await craftKit();
    vi.useFakeTimers();
    try {
      fireEvent.click(screen.getByRole('button', { name: 'Go to sleep' }));
      await vi.advanceTimersByTimeAsync(0);
      const told: (string | null)[] = [];
      while (!screen.queryByRole('link', { name: 'Show me how it works' })) {
        const caption = screen.getByRole('status').textContent;
        if (told.at(-1) !== caption) told.push(caption);
        await vi.advanceTimersByTimeAsync(500);
        expect(told.length).toBeLessThan(10);
      }
      expect(told).toEqual([
        expect.stringMatching(/Three wheat.*a group/),
        expect.stringMatching(/white wool.*second group/),
        expect.stringMatching(/Three planks.*third group/),
        expect.stringMatching(/Three stones.*fourth group/),
        expect.stringMatching(/Two bamboo planks.*the pair/),
        expect.stringMatching(/four groups and one pair/),
      ]);
    } finally {
      vi.useRealTimers();
    }
  }, 15_000);

  it('explains a wrong recipe and keeps all items', async () => {
    await openPage();
    await place('Wheat', [
      [1, 1],
      [2, 2],
      [3, 3],
    ]);
    await press('Craft');
    expect(screen.getByText(/three wheat side by side/)).toBeVisible();

    for (const cell of ['Row 1, column 1', 'Row 2, column 2', 'Row 3, column 3']) {
      await press(new RegExp(`^${cell}`));
    }
    expect(screen.getByRole('button', { name: 'Wheat × 3' })).toBeVisible();
  });

  it('says that oak is the wrong wood for sticks and keeps it for the bed', async () => {
    await openPage();
    await place('Oak planks', [
      [1, 1],
      [2, 1],
    ]);
    await press('Craft');
    expect(screen.getByText(/the wrong wood/)).toBeVisible();
    expect(screen.queryByText(/doesn’t make anything/)).not.toBeInTheDocument();

    await press(/^Row 1, column 1/);
    await press(/^Row 2, column 1/);
    expect(screen.getByRole('button', { name: 'Oak planks × 3' })).toBeVisible();
  });

  it('is one bamboo plank short until the chest is opened', async () => {
    await openPage();
    expect(screen.getByRole('button', { name: 'Bamboo planks × 1' })).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Open the chest' })).not.toBeInTheDocument();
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

  await place('Cobblestone', [[1, 3], [2, 2], [2, 3], ...acrossRow(3)]);
  await press('Craft');
  expect(screen.getByRole('img', { name: '3 × Cobblestone' })).toBeVisible();
  expect(await screen.findByRole('img', { name: '3 Pin' }, { timeout: 3000 })).toBeVisible();
  expect(screen.getByText(/Each tile shows just as many circles/)).toBeVisible();
  expect(within(document.body).getByRole('button', { name: 'Continue' })).toBeEnabled();
});
