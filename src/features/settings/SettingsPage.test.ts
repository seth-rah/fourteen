import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';

const PROGRESS = {
  version: 1,
  settings: { language: 'en', theme: 'light' },
  progress: { lessons: ['standard/meet-pin'], skills: ['pin'], drillBest: { tiles: 9 } },
};

async function openSettings(saved?: object) {
  vi.resetModules();
  document.body.innerHTML = '';
  localStorage.clear();
  if (saved) localStorage.setItem('fourteen', JSON.stringify(saved));
  history.replaceState(null, '', '/#/settings');
  const { default: App } = await import('../../App.svelte');
  const { render } = await import('@testing-library/svelte');
  render(App);
}

const press = (name: string) => userEvent.click(screen.getByRole('button', { name }));

const savedNow = () => JSON.parse(localStorage.getItem('fourteen')!);

async function copiedCode(): Promise<string> {
  userEvent.setup();
  await press('Copy code');
  expect(await screen.findByText('Copied.')).toBeVisible();
  return navigator.clipboard.readText();
}

const enterCode = async (code: string) => {
  await userEvent.click(screen.getByRole('textbox', { name: 'Code from another device' }));
  await userEvent.paste(code);
  await press('Use this code');
};

beforeEach(() => vi.restoreAllMocks());

it('moves progress to another device with a code, after asking first', async () => {
  await openSettings(PROGRESS);
  const code = await copiedCode();

  await openSettings();
  await enterCode(code);
  expect(screen.getByText(/Finished lessons: 0 now, 1 afterwards/)).toBeVisible();
  expect(savedNow().progress.lessons).toEqual([]);

  await press('Replace');
  expect(screen.getByText(/Your progress is here/)).toBeVisible();
  await vi.waitFor(() => expect(savedNow().progress).toEqual(PROGRESS.progress));
  expect(screen.getByRole('radio', { name: 'Light' })).toBeChecked();
});

it('keeps everything when the import is cancelled', async () => {
  await openSettings({ ...PROGRESS, progress: { lessons: [], skills: [], drillBest: {} } });
  const empty = await copiedCode();
  await openSettings(PROGRESS);
  await enterCode(empty);
  await press('Cancel');
  expect(savedNow().progress).toEqual(PROGRESS.progress);
});

it.each(['not a code', btoa('{}'), btoa('{"version":99}'), btoa('[1]')])(
  'changes nothing for an invalid code: %s',
  async (code) => {
    await openSettings(PROGRESS);
    await enterCode(code);
    expect(screen.getByText('This code doesn’t work. Nothing was changed.')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Replace' })).not.toBeInTheDocument();
    expect(savedNow().progress).toEqual(PROGRESS.progress);
  },
);

it('ignores unknown values in a save instead of breaking', async () => {
  await openSettings({
    version: 1,
    settings: { language: 'fr', theme: 'light', tileMarks: 'yes' },
    progress: { lessons: [1, 'standard/meet-pin'], skills: 'pin', drillBest: { tiles: 'ten' } },
  });
  expect(screen.getByRole('heading', { name: 'Settings' })).toBeVisible();
  expect(screen.getByRole('radio', { name: 'Light' })).toBeChecked();
  await vi.waitFor(() =>
    expect(savedNow().progress).toEqual({
      lessons: ['standard/meet-pin'],
      skills: [],
      drillBest: {},
    }),
  );
});

it('switches the ready notice off and remembers it', async () => {
  await openSettings();
  const notice = screen.getByRole('checkbox', { name: 'Show when I can be in Tenpai' });
  expect(notice).toBeChecked();
  await userEvent.click(notice);
  await vi.waitFor(() => expect(savedNow().settings.readyNotice).toBe(false));
});
