import { expect, it, vi } from 'vitest';
import { keepUpToDate } from './updates';

function browserWith(controller: object | null, active: object | null = controller) {
  const checkForUpdate = vi.fn(async () => {});
  const workers = Object.assign(new EventTarget(), {
    controller,
    register: vi.fn(async () => ({ active, update: checkForUpdate })),
  });
  return {
    workers: workers as unknown as ServiceWorkerContainer,
    checkForUpdate,
    activateNewVersion: () => workers.dispatchEvent(new Event('controllerchange')),
  };
}

const changePage = () => window.dispatchEvent(new HashChangeEvent('hashchange'));
const comeBackToTheApp = () => document.dispatchEvent(new Event('visibilitychange'));

const inGame = () => true;
const onFrontPage = () => false;

it('does not mistake the first visit for a new version', () => {
  const { workers, activateNewVersion } = browserWith(null);
  const reload = vi.fn();
  keepUpToDate(workers, 'sw.js', { isBusy: onFrontPage, reload });
  activateNewVersion();
  changePage();
  expect(reload).not.toHaveBeenCalled();

  activateNewVersion();
  expect(reload).toHaveBeenCalledOnce();
});

it('notices a new version also in a tab that was loaded past the saved one', async () => {
  const { workers, activateNewVersion } = browserWith(null, {});
  const reload = vi.fn();
  keepUpToDate(workers, 'sw.js', { isBusy: onFrontPage, reload });
  await vi.waitFor(() => expect(workers.register).toHaveBeenCalled());
  await Promise.resolve();
  activateNewVersion();
  expect(reload).toHaveBeenCalledOnce();
});

it('shows a new version at once while nothing is running', () => {
  const { workers, activateNewVersion } = browserWith({});
  const reload = vi.fn();
  keepUpToDate(workers, 'sw.js', { isBusy: onFrontPage, reload });
  expect(reload).not.toHaveBeenCalled();
  activateNewVersion();
  expect(reload).toHaveBeenCalledOnce();
});

it('waits for the next change of page during a game, lesson or drill', () => {
  const { workers, activateNewVersion } = browserWith({});
  const reload = vi.fn();
  keepUpToDate(workers, 'sw.js', { isBusy: inGame, reload });
  changePage();
  activateNewVersion();
  expect(reload).not.toHaveBeenCalled();
  changePage();
  changePage();
  expect(reload).toHaveBeenCalledOnce();
});

it('looks for a new version when the player comes back or changes the page', async () => {
  const { workers, checkForUpdate } = browserWith({});
  keepUpToDate(workers, 'sw.js', { isBusy: onFrontPage, reload: vi.fn() });
  await Promise.resolve();
  expect(checkForUpdate).not.toHaveBeenCalled();
  comeBackToTheApp();
  await vi.waitFor(() => expect(checkForUpdate).toHaveBeenCalledTimes(1));
  changePage();
  await vi.waitFor(() => expect(checkForUpdate).toHaveBeenCalledTimes(2));
});
