import { render, screen, waitFor, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { tileBlocks } from '../../../content/handBlocks';
import { ui } from '../../../content/ui';
import { wording } from '../../../content/wording.testkit';
import SoloScreen from './SoloScreen.svelte';

it('names all three winning tiles of five numbers in a row, and explains the one that changes the blocks', async () => {
  const onsolved = vi.fn();
  const { container } = render(SoloScreen, {
    screen: {
      type: 'solo',
      text: { en: '', de: '' },
      setup: { size: 14, hand: '123m99m23456p777s', firstDraws: '1z1p', goal: 'riichi' },
    },
    onsolved,
  });
  const east = () =>
    within(screen.getByRole('list', { name: ui.yourHand.en })).getByRole('button', {
      name: 'East',
    });
  await waitFor(() => expect(east()).toHaveAttribute('aria-disabled', 'false'), { timeout: 3000 });

  await userEvent.click(screen.getByRole('button', { name: 'Riichi' }));
  await userEvent.click(east());
  await userEvent.click(east());
  const wait = screen.getByText((_, element) =>
    Boolean(element?.matches('p') && wording(tileBlocks.manyWins).test(element.textContent ?? '')),
  );
  const winningTiles = within(wait).getAllByRole('img');
  expect(winningTiles.map((tile) => tile.getAttribute('aria-label'))).toEqual([
    '1 Pin',
    '4 Pin',
    '7 Pin',
  ]);

  expect(container).toHaveTextContent(wording(tileBlocks.otherSplit));

  const winningBlock = () =>
    within(screen.getByRole('list', { name: ui.yourHand.en }))
      .getAllByRole('list', { name: tileBlocks.kinds.sequence.en })
      .find((block) => within(block).queryByRole('button', { description: ui.drawn.en }));
  await waitFor(() => expect(winningBlock()).toBeVisible(), { timeout: 6000 });
  expect(onsolved).not.toHaveBeenCalled();
  await waitFor(() => expect(onsolved).toHaveBeenCalled(), { timeout: 10_000 });
  expect(container).toHaveTextContent(wording(tileBlocks.wonByOtherSplit));
}, 15_000);
