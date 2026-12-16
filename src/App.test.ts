import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

async function openApp(url = '/') {
  history.replaceState(null, '', url);
  vi.resetModules();
  const { adoptLanguageFromLink } = await import('./app/language.svelte');
  adoptLanguageFromLink();
  const { default: App } = await import('./App.svelte');
  const { render } = await import('@testing-library/svelte');
  render(App);
}

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
});

describe('language', () => {
  it('starts in English', async () => {
    await openApp();
    expect(screen.getByRole('link', { name: 'Settings' })).toBeVisible();
  });

  it('switches menus to German and remembers it', async () => {
    await openApp();
    await userEvent.click(screen.getByRole('radio', { name: 'DE' }));
    expect(screen.getByRole('link', { name: 'Einstellungen' })).toBeVisible();

    document.body.innerHTML = '';
    await openApp();
    expect(screen.getByRole('link', { name: 'Einstellungen' })).toBeVisible();
  });

  it('opens in German from a shared German link', async () => {
    await openApp('/?lang=de');
    expect(screen.getByRole('link', { name: 'Einstellungen' })).toBeVisible();
  });
});

describe('corner marks', () => {
  it('can be switched off', async () => {
    await openApp('/#/settings');
    expect(screen.getAllByText('Wh').length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Corner marks on tiles' }));
    expect(screen.queryByText('Wh')).not.toBeInTheDocument();
  });
});

describe('saved data', () => {
  it('survives unreadable data and keeps a copy of it', async () => {
    localStorage.setItem('fourteen', '{broken');
    await openApp();
    expect(screen.getByRole('link', { name: 'Settings' })).toBeVisible();
    expect(localStorage.getItem('fourteen.broken')).toBe('{broken');
  });
});

describe('credits', () => {
  const creditsLink = () => screen.queryByRole('link', { name: 'Credits' });

  it('are linked everywhere but on their own page', async () => {
    await openApp('/#/');
    expect(creditsLink()).toBeVisible();

    document.body.innerHTML = '';
    await openApp('/#/credits');
    expect(screen.getByRole('heading', { level: 1 })).toBeVisible();
    expect(creditsLink()).not.toBeInTheDocument();
  });
});

describe('dictionary', () => {
  it('draws the dead wall where it explains it', async () => {
    await openApp('/#/dictionary/dead-wall');
    expect(screen.getByRole('group', { name: 'Dead wall' })).toBeVisible();
    expect(screen.getByText('Replacement tiles')).toBeVisible();
  });
});
