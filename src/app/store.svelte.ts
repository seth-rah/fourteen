import { loadState, saveState } from './storage';

const saved = $state(loadState());

export const settings = saved.settings;
export const progress = saved.progress;

$effect.root(() => {
  $effect(() => saveState($state.snapshot(saved)));
});

const addMissing = (known: string[], added: string[]) =>
  known.push(...added.filter((id) => !known.includes(id)));

export function completeLesson(lessonId: string, skills: string[]): void {
  addMissing(progress.lessons, [lessonId]);
  addMissing(progress.skills, skills);
}

export function recordDrillScore(drillId: string, score: number): void {
  progress.drillBest[drillId] = Math.max(score, progress.drillBest[drillId] ?? 0);
}
