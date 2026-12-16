import { render, screen, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { yakuEntry } from '../content/yaku';
import { scoreWin } from '../engine/score';
import WinBreakdown from './WinBreakdown.svelte';

const next = () => userEvent.click(screen.getByRole('button', { name: 'Next' }));
const crossedOut = () => screen.getByRole('group', { name: 'Not in this hand' });

it('walks through a Riichi and Tanyao win, from each yaku to the points', async () => {
  const result = scoreWin({ ...yakuEntry('tanyao')!.example!, riichi: 'riichi' })!;
  render(WinBreakdown, { result });

  expect(screen.getByRole('heading', { name: /Riichi.*\+1 han/ })).toBeVisible();
  expect(within(crossedOut()).getByText('Chi')).toBeVisible();

  await next();
  expect(screen.getByRole('heading', { name: /Tanyao.*All Simples.*\+1 han/ })).toBeVisible();
  expect(within(crossedOut()).getByRole('img', { name: '1 Man' })).toBeVisible();
  expect(within(crossedOut()).getByRole('img', { name: 'Red Dragon' })).toBeVisible();

  await next();
  expect(screen.getByRole('heading', { name: /Fu.*40 fu/ })).toBeVisible();
  expect(screen.getByText('32 fu, rounded up to 40')).toBeVisible();

  await next();
  expect(screen.getByRole('heading', { name: /2 han \+ 40 fu.*2,600 points/ })).toBeVisible();
  expect(screen.getByRole('cell', { current: true })).toHaveTextContent('2,600');
  expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();

  await userEvent.click(screen.getByRole('button', { name: 'Replay' }));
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
  expect(indicatorsIn('Dora')).toEqual(['East', 'South']);
  expect(indicatorsIn('Ura dora')).toEqual(['West', 'North']);
});

it('lists each yaku with its English name and value', () => {
  const result = scoreWin({ ...yakuEntry('tanyao')!.example!, riichi: 'riichi' })!;
  render(WinBreakdown, { result });
  const list = screen.getByRole('list', { name: 'What counted' });
  expect(within(list).getByRole('button', { name: /Tanyao.*All Simples.*\+1 han/ })).toBeVisible();
});
