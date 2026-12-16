import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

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

describe('the purpose of the app', () => {
  it('is stated on the front page and on every other one', async () => {
    await openApp('/#/');
    const notice = screen.getByRole('region', { name: /tool for learning/ });
    expect(notice).toHaveTextContent(/not for professional play/);
    expect(notice).toHaveTextContent(/Don't expect this help in other apps/);

    document.body.innerHTML = '';
    await openApp('/#/yaku');
    expect(screen.getByText('Learning tool')).toBeVisible();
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

describe('permission to keep the progress', () => {
  const persist = vi.fn(async () => true);
  const notice = () => screen.queryByRole('region', { name: 'Keep your progress?' });

  beforeEach(() => {
    persist.mockClear();
    vi.stubGlobal('navigator', {
      ...window.navigator,
      storage: { persist, persisted: async () => false },
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  async function finishDrill() {
    await openApp('/#/drills/tiles');
    for (let card = 0; card < 10; card++) {
      const name = screen.getAllByRole('img')[0]!.getAttribute('aria-label')!;
      await userEvent.click(screen.getByRole('button', { name }));
      await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    }
  }

  it('is explained before the browser asks', async () => {
    await finishDrill();
    await vi.waitFor(() => expect(notice()).toBeVisible());
    expect(notice()).toHaveTextContent(/used only for that/);
    expect(notice()).toHaveTextContent(/If you say no, everything still works/);
    expect(persist).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Keep it' }));
    expect(persist).toHaveBeenCalledOnce();
    expect(notice()).not.toBeInTheDocument();
  });

  it('is never asked for again after "Not now"', async () => {
    await finishDrill();
    await vi.waitFor(() => expect(notice()).toBeVisible());
    await userEvent.click(screen.getByRole('button', { name: 'Not now' }));
    expect(notice()).not.toBeInTheDocument();

    document.body.innerHTML = '';
    await finishDrill();
    expect(screen.getByText(/right at the first try/)).toBeVisible();
    expect(notice()).not.toBeInTheDocument();
    expect(persist).not.toHaveBeenCalled();
  });

  it('can still be given in the settings', async () => {
    await openApp('/#/settings');
    expect(await screen.findByText(/may delete this progress/)).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: 'Keep it' }));
    expect(await screen.findByText(/Your browser keeps this progress/)).toBeVisible();
  });
});

describe('credits', () => {
  const creditsLink = () => screen.queryByRole('link', { name: 'Credits' });

  it('are linked on the front page only', async () => {
    await openApp('/#/');
    expect(creditsLink()).toBeVisible();

    document.body.innerHTML = '';
    await openApp('/#/drills');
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
