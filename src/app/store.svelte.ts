import { loadState, saveState, toCode, type SavedState } from './storage';

const saved = $state(loadState());

export const settings = saved.settings;
export const progress = saved.progress;

$effect.root(() => {
  $effect(() => saveState($state.snapshot(saved)));
});

const addMissing = (known: string[], added: string[]) =>
  known.push(...added.filter((id) => !known.includes(id)));

/** Asks the browser not to clear the progress when space runs low. */
function keepFirstProgress(): void {
  const isFirst = progress.lessons.length === 0 && Object.keys(progress.drillBest).length === 0;
  if (isFirst) void navigator.storage?.persist?.();
}

export function completeLesson(lessonId: string, skills: string[]): void {
  keepFirstProgress();
  addMissing(progress.lessons, [lessonId]);
  addMissing(progress.skills, skills);
}

export function recordDrillScore(drillId: string, score: number): void {
  keepFirstProgress();
  progress.drillBest[drillId] = Math.max(score, progress.drillBest[drillId] ?? 0);
}

export const exportCode = (): string => toCode($state.snapshot(saved));

export function replaceState(state: SavedState): void {
  Object.assign(settings, state.settings);
  Object.assign(progress, state.progress);
}
