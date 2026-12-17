import { expect, test, type Page } from '@playwright/test';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });

async function place(page: Page, item: string, cells: [row: number, column: number][]) {
  await button(page, new RegExp(`^${item} ×`)).click();
  for (const [row, column] of cells) {
    await button(page, new RegExp(`^Row ${row}, column ${column}`)).click();
  }
}

const acrossRow = (row: number): [number, number][] => [
  [row, 1],
  [row, 2],
  [row, 3],
];

test('the prank link leads from crafting to the lessons', async ({ page }) => {
  await page.goto('craft/');
  await expect(page).toHaveTitle('Can you survive the first night?');
  await expect(page.locator('link[rel="manifest"]')).toHaveCount(0);
  for (const description of await page.locator('meta[content]').all()) {
    await expect(description).not.toHaveAttribute('content', /mahjong/i);
  }

  await place(page, 'Wheat', acrossRow(2));
  await button(page, 'Craft').click();
  await place(page, 'Wool', acrossRow(1));
  await place(page, 'Oak planks', acrossRow(2));
  await button(page, 'Craft').click();
  await button(page, 'Open the chest').click();
  await place(page, 'Bamboo planks', [
    [1, 2],
    [2, 2],
  ]);
  await button(page, 'Craft').click();
  await place(page, 'Cobblestone', acrossRow(1));
  await place(page, 'Stick', [
    [2, 2],
    [3, 2],
  ]);
  await button(page, 'Craft').click();
  await button(page, 'Go to sleep').click();

  await expect(page.getByRole('heading', { name: 'That was mahjong.' })).toBeVisible();
  await button(page, 'Skip').click();
  await page.getByRole('link', { name: 'Show me how it works' }).click();
  await expect(page).toHaveURL(/#\/learn\/craft/);
});

test('a lesson can be finished and is remembered', async ({ page }) => {
  await page.goto('#/learn/standard/meet-pin');
  const next = button(page, 'Continue');
  await next.click();
  await button(page, '7 Pin').click();
  await next.click();
  await next.click();
  await button(page, 'Two').click();
  await next.click();
  await page.getByRole('link', { name: 'All lessons' }).click();
  await page.reload();
  await expect(page.getByRole('link', { name: /The Pin tiles.*known/ })).toBeVisible();
});

test('a drill round ends with a score', async ({ page }) => {
  await page.goto('#/drills/tiles');
  const answers = page.getByRole('group', { name: 'Answers' }).getByRole('button');
  for (let card = 0; card < 10; card++) {
    const shown = await page.getByRole('img').first().getAttribute('aria-label');
    await answers.filter({ hasText: new RegExp(`^\\s*${shown}\\s*$`) }).click();
    await button(page, 'Continue').click();
  }
  await expect(page.getByText('You got 10 of 10 right on the first try.')).toBeVisible();
});

test('the dictionary finds a term in another spelling', async ({ page }) => {
  await page.goto('#/dictionary');
  await page.getByRole('searchbox').fill('ryukyoku');
  await page
    .getByRole('list', { name: 'Terms' })
    .getByRole('link', { name: /Ryuukyoku/ })
    .first()
    .click();
  await expect(page.getByRole('heading', { name: /Ryuukyoku/ })).toBeVisible();
});

test('an East game can be played to the end', async ({ page }) => {
  test.setTimeout(240_000);
  await page.clock.install();
  await page.goto('#/play');
  await button(page, 'Start').click();

  const result = page.getByRole('heading', { name: 'Match result' });
  const nextHand = button(page, 'Next hand');
  const skip = button(page, 'Skip');
  const ownTiles = page
    .getByRole('list', { name: 'Your hand' })
    .locator('button:not([aria-disabled="true"])');

  while (!(await result.isVisible())) {
    await page.clock.runFor(10_000);
    if (await nextHand.isVisible()) await nextHand.click();
    else if (await skip.isVisible()) await skip.click();
    else if ((await ownTiles.count()) > 0) await ownTiles.last().dblclick();
  }
  await expect(page.getByRole('row')).not.toHaveCount(0);
  await button(page, 'Return to menu').click();
  await expect(page.getByRole('link', { name: /^Tutorial/ })).toBeVisible();
});

test('the app opens offline after one visit', async ({ page, context }) => {
  await page.goto('');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.goto('?lang=de#/dictionary/furiten');
  await expect(page.getByRole('heading', { name: /Furiten/ })).toBeVisible();
  const tile = page.getByRole('img').first();
  await page.goto('#/');
  await expect(tile).toBeVisible();
  await page.goto('craft/');
  await expect(page).toHaveTitle('Überlebst du die erste Nacht?');
});
