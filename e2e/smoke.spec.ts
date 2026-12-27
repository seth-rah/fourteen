import { expect, test, type Page } from '@playwright/test';
import { fill } from '../src/content/fill';
import type { Text } from '../src/content/types';
import { ui } from '../src/content/ui';
import { inThisOrder, startingWith } from '../src/content/wording.testkit';
import { itemNames, type ItemId } from '../src/tracks/craft/items';
import { craftTexts } from '../src/tracks/craft/texts';
import { stageA } from '../src/tracks/standard/stageA';
import type { PickScreen } from '../src/tracks/types';

const meetPin = stageA.lessons[0]!;
const countQuestion = meetPin.screens[3] as PickScreen;
const rightAnswer = countQuestion.options[0] as { label: Text };

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });

async function place(page: Page, item: ItemId, cells: [row: number, column: number][]) {
  await button(page, new RegExp(`^${itemNames[item].en} ×`)).click();
  for (const [row, column] of cells) {
    await button(page, startingWith(fill(craftTexts.cell, { row, column }))).click();
  }
}

const acrossRow = (row: number): [number, number][] => [
  [row, 1],
  [row, 2],
  [row, 3],
];

test('the prank link leads from crafting to the lessons', async ({ page }) => {
  await page.goto('craft/');
  await expect(page).toHaveTitle(craftTexts.title.en);
  await expect(page.locator('link[rel="manifest"]')).toHaveCount(0);
  for (const description of await page.locator('meta[content]').all()) {
    await expect(description).not.toHaveAttribute('content', /mahjong/i);
  }

  await place(page, 'wheat', acrossRow(2));
  await button(page, craftTexts.craft.en).click();
  await place(page, 'wool', acrossRow(1));
  await place(page, 'planks', acrossRow(2));
  await button(page, craftTexts.craft.en).click();
  await button(page, craftTexts.openChest.en).click();
  await place(page, 'bamboo-planks', [
    [1, 2],
    [2, 2],
  ]);
  await button(page, craftTexts.craft.en).click();
  await place(page, 'cobblestone', acrossRow(1));
  await place(page, 'stick', [
    [2, 2],
    [3, 2],
  ]);
  await button(page, craftTexts.craft.en).click();
  await button(page, craftTexts.sleep.en).click();

  await expect(page.getByRole('heading', { name: craftTexts.revealTitle.en })).toBeVisible();
  await button(page, craftTexts.skip.en).click();
  await page.getByRole('link', { name: craftTexts.showMe.en }).click();
  await expect(page).toHaveURL(/#\/learn\/craft/);
});

test('a lesson can be finished and is remembered', async ({ page }) => {
  await page.goto('#/learn/standard/meet-pin');
  const next = button(page, ui.continue.en);
  await next.click();
  await button(page, '7 Pin').click();
  await next.click();
  await next.click();
  await button(page, rightAnswer.label.en).click();
  await next.click();
  await page.getByRole('link', { name: ui.allLessons.en }).click();
  await page.reload();
  await expect(
    page.getByRole('link', { name: inThisOrder(meetPin.title, ui.finished) }),
  ).toBeVisible();
});

test('a drill round ends with a score', async ({ page }) => {
  await page.goto('#/drills/tiles');
  const answers = page.getByRole('group', { name: ui.answers.en }).getByRole('button');
  for (let card = 0; card < 10; card++) {
    const shown = await page.getByRole('img').first().getAttribute('aria-label');
    await answers.filter({ hasText: new RegExp(`^\\s*${shown}\\s*$`) }).click();
    await button(page, ui.continue.en).click();
  }
  await expect(page.getByText(fill(ui.drillResult, { score: 10, total: 10 }).en)).toBeVisible();
});

test('the dictionary finds a term and keeps its list where there is room', async ({ page }, {
  project,
}) => {
  await page.goto('#/dictionary');
  await page.getByRole('searchbox').fill('ryukyoku');
  const list = page.getByRole('list', { name: ui.results.en });
  await list
    .getByRole('link', { name: /Ryuukyoku/ })
    .first()
    .click();
  await expect(page.getByRole('heading', { name: /Ryuukyoku/ })).toBeVisible();
  await expect(list).toBeVisible({ visible: project.name === 'desktop' });
});

test('an East game can be played to the end', async ({ page }) => {
  test.setTimeout(240_000);
  await page.clock.install();
  await page.goto('#/play');
  await button(page, ui.startGame.en).click();

  const result = page.getByRole('heading', { name: ui.matchResult.en });
  const nextHand = button(page, ui.nextHand.en);
  const skip = button(page, ui.pass.en);
  const ownTiles = page
    .getByRole('list', { name: ui.yourHand.en })
    .locator('button:not([aria-disabled="true"])');

  /** The table moves on by itself, so a button may be gone before it is reached. */
  const unlessGone = (action: Promise<void>) => action.catch(() => undefined);
  const timeout = 2_000;

  while (!(await result.isVisible())) {
    await page.clock.runFor(10_000);
    if (await nextHand.isVisible()) await unlessGone(nextHand.click({ timeout }));
    else if (await skip.isVisible()) await unlessGone(skip.click({ timeout }));
    else if ((await ownTiles.count()) > 0) await unlessGone(ownTiles.last().dblclick({ timeout }));
  }
  await expect(page.getByRole('row')).not.toHaveCount(0);
  await button(page, ui.returnToMenu.en).click();
  await expect(page.getByRole('link', { name: startingWith(ui.tutorial) })).toBeVisible();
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
  await expect(page).toHaveTitle(craftTexts.title.de);
});
