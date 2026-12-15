import { readFileSync } from 'node:fs';
import { screen, within } from '@testing-library/dom';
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
  await place('Cobblestone', acrossRow(1));
  await place('Stick', [
    [2, 2],
    [3, 2],
  ]);
  await press('Craft');
}

beforeEach(() => localStorage.clear());

describe('the first night', () => {
  it('turns a finished kit into a winning hand and leads on to the lessons', async () => {
    await openPage();
    await craftKit();
    expect(screen.getByText(/exactly 14 items/)).toBeVisible();

    await press('Go to sleep');
    expect(screen.getByRole('heading', { name: 'That was mahjong.' })).toBeVisible();
    expect(screen.getAllByRole('img', { name: 'Green Dragon' }).length).toBeGreaterThanOrEqual(3);
    const onward = await screen.findByRole(
      'link',
      { name: 'Show me how it works' },
      { timeout: 4000 },
    );
    expect(onward).toHaveAttribute('href', expect.stringContaining('#/learn/craft'));
    expect(screen.getByRole('heading', { name: /Suuankou Tanki/ })).toBeVisible();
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

  it('is one stick short until the chest is opened', async () => {
    await openPage();
    expect(screen.getByRole('button', { name: 'Stick × 1' })).toBeVisible();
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
  expect(within(document.body).getByRole('button', { name: 'Continue' })).toBeEnabled();
});
