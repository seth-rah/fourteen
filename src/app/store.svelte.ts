import { loadState, saveState, toCode, type SavedState } from './storage';

const saved = $state(loadState());

export const settings = saved.settings;
export const progress = saved.progress;

$effect.root(() => {
  $effect(() => saveState($state.snapshot(saved)));
});

const addMissing = (known: string[], added: string[]) =>
  known.push(...added.filter((id) => !known.includes(id)));

/** Whether the player is being asked to let the browser keep the progress for good. */
export const keepOffer = $state({ isOpen: false });

export const canBeKept = (): boolean => navigator.storage?.persist !== undefined;

export const isKept = async (): Promise<boolean> =>
  (await navigator.storage?.persisted?.()) ?? false;

/** Asks the browser not to clear the progress when space runs low. It may ask the player itself. */
export async function keepProgress(): Promise<boolean> {
  declineToKeep();
  return navigator.storage.persist();
}

export function declineToKeep(): void {
  settings.askedToKeep = true;
  keepOffer.isOpen = false;
}

async function offerToKeep(): Promise<void> {
  if (settings.askedToKeep || !canBeKept() || (await isKept())) return;
  keepOffer.isOpen = true;
}

export function completeLesson(lessonId: string, skills: string[]): void {
  void offerToKeep();
  addMissing(progress.lessons, [lessonId]);
  addMissing(progress.skills, skills);
}

export function recordDrillScore(drillId: string, score: number): void {
  void offerToKeep();
  progress.drillBest[drillId] = Math.max(score, progress.drillBest[drillId] ?? 0);
}

export const exportCode = (): string => toCode($state.snapshot(saved));

export function replaceState(state: SavedState): void {
  const { askedToKeep } = settings;
  Object.assign(settings, state.settings, { askedToKeep });
  Object.assign(progress, state.progress);
}
