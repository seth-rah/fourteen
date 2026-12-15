import { render, screen } from '@testing-library/svelte';
import { beforeEach, expect, it } from 'vitest';
import { settings } from '../app/store.svelte';
import RichText from './RichText.svelte';

const text = {
  en: 'Keep {40p} and read about [[tanyao]].',
  de: 'Behalte {40p} und lies über [[tanyao]].',
};

beforeEach(() => {
  settings.language = 'en';
});

it('draws tiles and links terms inside a sentence', () => {
  render(RichText, { text });
  expect(screen.getByRole('img', { name: '4 Pin' })).toBeVisible();
  expect(screen.getByRole('img', { name: '5 Pin, red' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Tanyao' })).toBeVisible();
});

it('keeps term names unchanged in German', () => {
  settings.language = 'de';
  const { container } = render(RichText, { text });
  expect(container).toHaveTextContent('Behalte');
  expect(screen.getByRole('button', { name: 'Tanyao' })).toBeVisible();
  expect(container).toHaveTextContent('(All Simples)');
});
