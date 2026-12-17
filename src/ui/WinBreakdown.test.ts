import { render, screen, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { fill } from '../content/fill';
import { terms } from '../content/terms';
import { tileName } from '../content/tileNames';
import { ui } from '../content/ui';
import { inFu, inHan } from '../content/units';
import { yakuEntry } from '../content/yaku';
import { scoreWin } from '../engine/score';
import type { TileCode } from '../engine/tiles';
import WinBreakdown from './WinBreakdown.svelte';

const oneHan = `\\+${inHan(1).en}`;
const nameOf = (tile: string) => tileName(tile as TileCode).en;

const next = () => userEvent.click(screen.getByRole('button', { name: ui.next.en }));
const crossedOut = () => screen.getByRole('group', { name: ui.crossedOut.en });

it('walks through a Riichi and Tanyao win, from each yaku to the points', async () => {
  const result = scoreWin({ ...yakuEntry('tanyao')!.example!, riichi: 'riichi' })!;
  render(WinBreakdown, { result });

  expect(screen.getByRole('heading', { name: new RegExp(`Riichi.*${oneHan}`) })).toBeVisible();
  expect(within(crossedOut()).getByText('Chi')).toBeVisible();

  await next();
  expect(
    screen.getByRole('heading', { name: new RegExp(`Tanyao.*${terms.tanyao.en}.*${oneHan}`) }),
  ).toBeVisible();
  expect(within(crossedOut()).getByRole('img', { name: '1 Man' })).toBeVisible();
  expect(within(crossedOut()).getByRole('img', { name: tileName('7z').en })).toBeVisible();

  await next();
  expect(screen.getByRole('heading', { name: new RegExp(`Fu.*${inFu(40).en}`) })).toBeVisible();
  expect(screen.getByText(fill(ui.fuRounded, { raw: 32, fu: 40 }).en)).toBeVisible();

  await next();
  expect(
    screen.getByRole('heading', {
      name: new RegExp(
        `${inHan(2).en} \\+ ${inFu(40).en}.*${fill(ui.points, { points: '2,600' }).en}`,
      ),
    }),
  ).toBeVisible();
  expect(screen.getByRole('cell', { current: true })).toHaveTextContent('2,600');
  expect(screen.getByRole('button', { name: ui.next.en })).toBeDisabled();

  await userEvent.click(screen.getByRole('button', { name: ui.replay.en }));
  expect(screen.getByRole('heading', { name: /Riichi/ })).toBeVisible();
});

it('lists every dora indicator of a Riichi win, also those that bring nothing', () => {
  const result = scoreWin({
    ...yakuEntry('tanyao')!.example!,
    riichi: 'riichi',
    doraIndicators: ['1z'],
    uraIndicators: ['3z'],
  })!;
  render(WinBreakdown, { result });

  const indicatorsIn = (name: string) =>
    within(screen.getByRole('group', { name }))
      .getAllByRole('img')
      .map((tile) => tile.getAttribute('aria-label'));
  expect(indicatorsIn('Dora')).toEqual(['1z', '2z'].map(nameOf));
  expect(indicatorsIn(ui.uraDora.en)).toEqual(['3z', '4z'].map(nameOf));
});

it('lists each yaku with its English name and value', () => {
  const result = scoreWin({ ...yakuEntry('tanyao')!.example!, riichi: 'riichi' })!;
  render(WinBreakdown, { result });
  const list = screen.getByRole('list', { name: ui.winSteps.en });
  expect(
    within(list).getByRole('button', { name: new RegExp(`Tanyao.*${terms.tanyao.en}.*${oneHan}`) }),
  ).toBeVisible();
});
