import type { Text } from './types';

/** Says which rules the first full game leaves out. */
export const simplifiedRules = {
  tableTag: { en: 'Simplified rules', de: 'Vereinfachte Regeln' },
  title: {
    en: 'Some rules are switched off in this game',
    de: 'In dieser Partie gelten einige Regeln noch nicht',
  },
  reason: {
    en: 'This game leaves out a few rules so you can get a feel for a whole game first.',
    de: 'Mit weniger Regeln lernst du zuerst den Ablauf einer ganzen Partie kennen.',
  },
  calls: {
    en: 'There’s no [[pon]], [[chi]] or [[kan]] for anyone, so everyone’s hand stays closed.',
    de: '[[pon]], [[chi]] und [[kan]] sind für alle Spieler gesperrt. Dadurch bleiben alle Hände geschlossen.',
  },
  furiten: {
    en: 'You can still Ron while you’re [[furiten]]. The coach tells you when a normal game wouldn’t let you win.',
    de: 'Ron ist auch dann erlaubt, wenn du [[furiten]] bist. Der Coach weist dich darauf hin, wenn Ron in einer normalen Partie gesperrt wäre.',
  },
} satisfies Record<string, Text>;
