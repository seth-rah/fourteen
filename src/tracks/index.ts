import { craftTrack } from './craft';
import { standardTrack } from './standard';
import type { Lesson, SkillId, Track } from './types';

export const tracks: Track[] = [standardTrack, craftTrack];

export const trackById = (id: string | undefined): Track | undefined =>
  tracks.find((track) => track.id === id);

export const lessonsOf = (track: Track): Lesson[] => track.stages.flatMap(({ lessons }) => lessons);

/** A lesson counts as known when its skills were learned in any track. */
export const isKnown = (lesson: Lesson, skills: readonly string[]): boolean =>
  lesson.teaches.every((skill: SkillId) => skills.includes(skill));

export const nextLesson = (track: Track, skills: readonly string[]): Lesson | undefined =>
  lessonsOf(track).find((lesson) => !isKnown(lesson, skills));

/** The next lesson here, or the first open one in the standard track when this track is done. */
export function suggestNext(
  track: Track,
  skills: readonly string[],
): { track: Track; lesson: Lesson } | undefined {
  for (const candidate of [track, standardTrack]) {
    const lesson = nextLesson(candidate, skills);
    if (lesson) return { track: candidate, lesson };
  }
  return undefined;
}
