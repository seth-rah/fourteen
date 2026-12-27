import type { SkillId } from '../tracks/types';
import type { TermId } from './terms';
import type { Text } from './types';

/** What a player can learn from a hand: the story, and where the player can read and practise more. */
interface MishapText {
  /** `{tile}` is the winning tile, `{own}` the player’s own discards that they waited for. */
  story: Text;
  entries: TermId[];
  skills: SkillId[];
}

export const mishapTexts = {
  furiten: {
    story: {
      en: '{tile} would have finished your hand, but you couldn’t Ron, because you were Furiten. You had discarded {own} earlier, and that blocks Ron on every tile you’re waiting for.',
      de: '{tile} hätte deine Hand vollendet, aber Ron war nicht erlaubt, weil du Furiten warst. Du hattest {own} früher selbst abgeworfen, und das sperrt Ron mit allen deinen Wartesteinen.',
    },
    entries: ['furiten'],
    skills: ['furiten'],
  },
  wonWhileFuriten: {
    story: {
      en: 'You won by Ron with {tile} while you were Furiten. This game lets you do that, but in a normal game you couldn’t have won with this tile.',
      de: 'Du hast mit {tile} durch Ron gewonnen, obwohl du Furiten warst. In dieser Partie ist das erlaubt, in einer normalen Partie wäre Ron gesperrt gewesen.',
    },
    entries: ['furiten'],
    skills: ['furiten'],
  },
  furitenAfterPass: {
    story: {
      en: '{tile} would have finished your hand, but you couldn’t Ron, because you were Furiten. Earlier, someone had discarded a tile you were waiting for, and you didn’t win with that tile.',
      de: '{tile} hätte deine Hand vollendet, aber Ron war nicht erlaubt, weil du Furiten warst. Zuvor hatte jemand einen deiner Wartesteine abgeworfen, und du hast nicht damit gewonnen.',
    },
    entries: ['furiten', 'minogashi'],
    skills: ['furiten'],
  },
  noYakuClosed: {
    story: {
      en: '{tile} would have finished your hand, but you couldn’t Ron, because your hand had no yaku. If your hand is closed and one tile is missing, declare Riichi. Riichi is a yaku.',
      de: '{tile} hätte deine Hand vollendet, aber Ron war nicht erlaubt, weil deine Hand keinen Yaku hatte. Ist deine Hand geschlossen und fehlt nur noch ein Stein, dann sage Riichi an. Riichi ist ein Yaku.',
    },
    entries: ['no-yaku', 'riichi'],
    skills: ['needs-yaku', 'riichi'],
  },
  noYakuOpen: {
    story: {
      en: '{tile} would have finished your hand, but you couldn’t win, because your hand had no yaku. You had called a tile, and after that you can’t declare Riichi. Choose a yaku before you call.',
      de: '{tile} hätte deine Hand vollendet, aber du konntest nicht gewinnen, weil deine Hand keinen Yaku hatte. Du hattest einen Stein gerufen, und danach ist Riichi nicht mehr möglich. Entscheide dich vor dem Rufen für einen Yaku.',
    },
    entries: ['no-yaku', 'open-hand'],
    skills: ['no-yaku-trap'],
  },
  dealtIntoRiichi: {
    story: {
      en: '{who} had declared Riichi and won with your {tile}. When someone is in Riichi, discard tiles that this player has already discarded. They can’t Ron with those tiles.',
      de: '{who} hatte Riichi angesagt und mit deinem {tile} gewonnen. Wirf nach dem Riichi eines Gegners am besten Steine ab, die er selbst schon abgeworfen hat. Mit diesen Steinen ist ihm kein Ron erlaubt.',
    },
    entries: ['genbutsu', 'defense'],
    skills: ['defense'],
  },
} satisfies Record<string, MishapText>;

export type MishapId = keyof typeof mishapTexts;
