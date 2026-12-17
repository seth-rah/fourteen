interface Page {
  /** Whether a reload would interrupt something, such as a game. */
  isBusy: () => boolean;
  reload: () => void;
}

/** Moving between pages never loads the app anew, so an open tab would keep its old version. */
export function keepUpToDate(
  workers: ServiceWorkerContainer,
  url: string,
  { isBusy, reload }: Page,
): void {
  const registered = workers.register(url).catch(() => undefined);
  let hasVersion = Boolean(workers.controller);
  void registered.then((registration) => (hasVersion ||= Boolean(registration?.active)));

  async function lookForUpdate() {
    const registration = await registered;
    await registration?.update().catch(() => undefined);
  }

  function showNewVersion() {
    if (isBusy()) window.addEventListener('hashchange', reload, { once: true });
    else reload();
  }

  window.addEventListener('hashchange', lookForUpdate);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void lookForUpdate();
  });
  workers.addEventListener('controllerchange', () => {
    if (hasVersion) showNewVersion();
    hasVersion = true;
  });
}
