import { craftTrack } from './craft';
import { standardTrack } from './standard';
import type { Lesson, Track } from './types';

export const tracks: Track[] = [standardTrack, craftTrack];

export const trackById = (id: string | undefined): Track | undefined =>
  tracks.find((track) => track.id === id);

export const lessonsOf = (track: Track): Lesson[] => track.stages.flatMap(({ lessons }) => lessons);

/** The name under which a finished lesson is saved. */
export const lessonKey = (track: Track, lesson: Lesson): string => `${track.id}/${lesson.id}`;

export const isFinished = (track: Track, lesson: Lesson, finished: readonly string[]): boolean =>
  finished.includes(lessonKey(track, lesson));

export const nextLesson = (track: Track, finished: readonly string[]): Lesson | undefined =>
  lessonsOf(track).find((lesson) => !isFinished(track, lesson, finished));

/** What a themed track says once all its lessons are finished, unless the main tutorial is too. */
export const endingOf = (track: Track, finished: readonly string[]): Track['ending'] =>
  !nextLesson(track, finished) && nextLesson(standardTrack, finished) ? track.ending : undefined;
