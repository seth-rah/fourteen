import type { Shortcut } from './types';

export const playWithThree: Shortcut = {
  label: { en: 'Play with three', de: 'Zu dritt spielen' },
  path: ['play', '3'],
};

export const readWithoutMarks: Shortcut = {
  label: { en: 'Practise reading', de: 'Lesen üben' },
  path: ['drills', 'reading'],
};
