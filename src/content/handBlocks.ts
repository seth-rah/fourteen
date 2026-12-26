import type { BlockShape } from '../engine/shape';
import type { Text } from './types';
import { kindNames, ui } from './ui';

/** What a practice hand says about its blocks and the way to tenpai. */
export interface HandBlockTexts {
  show: Text;
  hide: Text;
  count: Text;
  kinds: Record<BlockShape, Text>;
  unfinished: Text;
  looseTile: Text;
  looseTiles: Text;
  /** Why only one of several pairs is finished. */
  sparePair: Text;
  /** More blocks than the hand has room for. */
  tooMany: Text;
  /** What to build next, for hands that need one or more finished blocks. */
  aim: Record<'single' | GoalKind, Text>;
  /** The right discard leads to tenpai now. */
  ready: Record<GoalKind, Text>;
  /** The same when all groups are finished and nothing but the pair is missing. */
  readyForPair: Text;
  /** The hand already is in tenpai. */
  oneWin: Text;
  manyWins: Text;
  /** Leads to winning tiles that the blocks on screen do not suggest. */
  otherSplit: Text;
  /** After a win with such a tile. */
  wonByOtherSplit: Text;
}

/** Mini hands are too small for Riichi. Only `riichi` hands have the button, so there the word is no link. */
export type GoalKind = 'mini' | 'full' | 'riichi';

export const tileBlocks: HandBlockTexts = {
  show: { en: 'Show finished blocks', de: 'Fertige Blöcke zeigen' },
  hide: { en: 'Hide finished blocks', de: 'Fertige Blöcke ausblenden' },
  count: {
    en: '[[blocks|Finished blocks]]: {n} of {total}',
    de: '[[blocks|Fertige Blöcke]]: {n} von {total}',
  },
  kinds: kindNames,
  unfinished: { en: 'Unfinished', de: 'Unfertig' },
  looseTile: { en: 'Loose tile', de: 'Einzelstein' },
  looseTiles: { en: 'Loose tiles', de: 'Einzelsteine' },
  sparePair: {
    en: 'Your hand only needs one pair, so one pair counts as finished. Any other pair still has to grow into a triplet.',
    de: 'Eine Hand braucht nur ein Paar, deshalb zählt ein Paar als fertig. Jedes weitere Paar müsste erst zum Drilling werden.',
  },
  tooMany: {
    en: 'You have {n} blocks, but this hand only has room for {total}. One of the unfinished blocks has to go.',
    de: 'Du hast {n} Blöcke, in diese Hand passen aber nur {total}. Einen der unfertigen Blöcke musst du wieder auflösen.',
  },
  aim: {
    single: {
      en: 'Try to get one finished block, plus a block that’s only missing one tile. Then you’re in [[tenpai]].',
      de: 'Dein Ziel ist zunächst ein fertiger Block und ein Block, dem nur noch ein Stein fehlt. Dann bist du in [[tenpai]].',
    },
    mini: {
      en: 'Try to get {n} finished blocks, plus a block that’s only missing one tile. Then you’re in [[tenpai]].',
      de: 'Dein Ziel sind zunächst {n} fertige Blöcke und ein Block, dem nur noch ein Stein fehlt. Dann bist du in [[tenpai]].',
    },
    full: {
      en: 'Try to get {n} finished blocks, plus a block that’s only missing one tile. Then you’re in [[tenpai]], and in a real game you could declare [[riichi]].',
      de: 'Dein Ziel sind zunächst {n} fertige Blöcke und ein Block, dem nur noch ein Stein fehlt. Dann bist du in [[tenpai]] und könntest in einer echten Partie [[riichi]] ansagen.',
    },
    riichi: {
      en: 'Try to get {n} finished blocks, plus a block that’s only missing one tile. Then you’re in [[tenpai]] and can declare Riichi.',
      de: 'Dein Ziel sind zunächst {n} fertige Blöcke und ein Block, dem nur noch ein Stein fehlt. Dann bist du in [[tenpai]] und kannst Riichi ansagen.',
    },
  },
  ready: {
    mini: {
      en: 'The last block is only missing one tile. Discard the right tile and you’re in [[tenpai]].',
      de: 'Dem letzten Block fehlt nur noch ein Stein. Mit dem richtigen Abwurf bist du in [[tenpai]].',
    },
    full: {
      en: 'The last block is only missing one tile. Discard the right tile and you’re in [[tenpai]]. In a real game, you could declare [[riichi]] with that discard.',
      de: 'Dem letzten Block fehlt nur noch ein Stein. Mit dem richtigen Abwurf bist du in [[tenpai]] und könntest in einer echten Partie [[riichi]] ansagen.',
    },
    riichi: {
      en: 'The last block is only missing one tile. That’s enough for [[tenpai]], and that’s when you’re allowed to declare Riichi.',
      de: 'Dem letzten Block fehlt nur noch ein Stein. Das genügt für [[tenpai]], und in Tenpai darfst du Riichi ansagen.',
    },
  },
  oneWin: {
    en: 'You’re in [[tenpai]]. Only {tiles} finishes your hand.',
    de: 'Du bist in [[tenpai]]. Nur {tiles} vollendet deine Hand.',
  },
  manyWins: {
    en: 'You’re in [[tenpai]]. Any of these tiles finishes your hand: {tiles}',
    de: 'Du bist in [[tenpai]]. Jeder dieser Steine vollendet deine Hand: {tiles}',
  },
  otherSplit: {
    en: 'Some tiles fit once you split the blocks another way:',
    de: 'Manche Steine passen erst, wenn du die Blöcke anders aufteilst:',
  },
  wonByOtherSplit: {
    en: '{tile} didn’t fit any unfinished block, but it still finished your hand. Your tiles now split into {blocks}.',
    de: '{tile} hat in keinen unfertigen Block gepasst, deine Hand aber trotzdem vollendet. Die Steine ergeben jetzt {blocks}.',
  },
  readyForPair: {
    en: 'Now only your pair is missing. If you keep one loose tile and wait for a second copy of it, you’re in [[tenpai]].',
    de: 'Jetzt fehlt nur noch das Paar. Wenn du einen Einzelstein behältst und auf einen gleichen Stein wartest, bist du in [[tenpai]].',
  },
};

/** The same for the tutorial in which a hand is a house made of columns. */
export const houseParts: HandBlockTexts = {
  show: { en: 'Show finished parts', de: 'Fertige Teile zeigen' },
  hide: { en: 'Hide finished parts', de: 'Fertige Teile ausblenden' },
  count: {
    en: '[[blocks|Finished parts]] of the house: {n} of {total}',
    de: '[[blocks|Fertige Teile]] des Hauses: {n} von {total}',
  },
  kinds: {
    sequence: { en: 'Stairs', de: 'Treppe' },
    triplet: { en: 'Wall', de: 'Mauer' },
    pair: { en: 'Door', de: 'Tür' },
  },
  unfinished: { en: 'Unfinished', de: 'Unfertig' },
  looseTile: { en: 'Loose column', de: 'Lose Säule' },
  looseTiles: { en: 'Loose columns', de: 'Lose Säulen' },
  sparePair: {
    en: 'A house only needs one door, so one door counts as finished. Any other door still has to grow into a wall.',
    de: 'Ein Haus braucht nur eine Tür, deshalb zählt eine Tür als fertig. Jede weitere Tür müsste erst zur Mauer werden.',
  },
  tooMany: {
    en: 'You have {n} parts, but this house only has room for {total}. One of the unfinished parts has to go.',
    de: 'Du hast {n} Teile, in dieses Haus passen aber nur {total}. Eines der unfertigen Teile musst du wieder auflösen.',
  },
  aim: {
    single: {
      en: 'Try to finish one part, plus a part that’s only missing one column. Then you’re in [[tenpai]].',
      de: 'Dein Ziel ist zunächst ein fertiges Teil und ein Teil, dem nur noch eine Säule fehlt. Dann bist du in [[tenpai]].',
    },
    mini: {
      en: 'Try to get {n} finished parts, plus a part that’s only missing one column. Then you’re in [[tenpai]].',
      de: 'Dein Ziel sind zunächst {n} fertige Teile und ein Teil, dem nur noch eine Säule fehlt. Dann bist du in [[tenpai]].',
    },
    full: {
      en: 'Try to get {n} finished parts, plus a part that’s only missing one column. Then you’re in [[tenpai]], and in a real game you could declare [[riichi]].',
      de: 'Dein Ziel sind zunächst {n} fertige Teile und ein Teil, dem nur noch eine Säule fehlt. Dann bist du in [[tenpai]] und könntest in einer echten Partie [[riichi]] ansagen.',
    },
    riichi: {
      en: 'Try to get {n} finished parts, plus a part that’s only missing one column. Then you’re in [[tenpai]] and can declare Riichi.',
      de: 'Dein Ziel sind zunächst {n} fertige Teile und ein Teil, dem nur noch eine Säule fehlt. Dann bist du in [[tenpai]] und kannst Riichi ansagen.',
    },
  },
  ready: {
    mini: {
      en: 'The last part is only missing one column. Discard the right column and you’re in [[tenpai]].',
      de: 'Dem letzten Teil fehlt nur noch eine Säule. Mit dem richtigen Abwurf bist du in [[tenpai]].',
    },
    full: {
      en: 'The last part is only missing one column. Discard the right column and you’re in [[tenpai]]. In a real game, you could declare [[riichi]] with that discard.',
      de: 'Dem letzten Teil fehlt nur noch eine Säule. Mit dem richtigen Abwurf bist du in [[tenpai]] und könntest in einer echten Partie [[riichi]] ansagen.',
    },
    riichi: {
      en: 'The last part is only missing one column. That’s enough for [[tenpai]], and that’s when you’re allowed to declare Riichi.',
      de: 'Dem letzten Teil fehlt nur noch eine Säule. Das genügt für [[tenpai]], und in Tenpai darfst du Riichi ansagen.',
    },
  },
  oneWin: {
    en: 'You’re in [[tenpai]]. Only {tiles} finishes your house.',
    de: 'Du bist in [[tenpai]]. Nur {tiles} vollendet dein Haus.',
  },
  manyWins: {
    en: 'You’re in [[tenpai]]. Any of these columns finishes your house: {tiles}',
    de: 'Du bist in [[tenpai]]. Jede dieser Säulen vollendet dein Haus: {tiles}',
  },
  otherSplit: {
    en: 'Some columns fit once you split the house another way:',
    de: 'Manche Säulen passen erst, wenn du das Haus anders aufteilst:',
  },
  wonByOtherSplit: {
    en: '{tile} didn’t fit any unfinished part, but it still finished your house. Your columns now make {blocks}.',
    de: '{tile} hat in kein unfertiges Teil gepasst, dein Haus aber trotzdem vollendet. Die Säulen ergeben jetzt {blocks}.',
  },
  readyForPair: {
    en: 'Now only the door is missing. If you keep one loose column and wait for a second column just like it, you’re in [[tenpai]].',
    de: 'Jetzt fehlt nur noch die Tür. Wenn du eine lose Säule behältst und auf eine gleiche Säule wartest, bist du in [[tenpai]].',
  },
};

/** Takes the place of the lines in `ui` while a practice hand is made of columns. */
export const houseLines = {
  oneTileAway: { en: 'You only need one more column.', de: 'Dir fehlt nur noch eine Säule.' },
  tilesAway: { en: 'You still need {n} more columns.', de: 'Dir fehlen noch {n} Säulen.' },
  completeWithoutYaku: {
    en: 'Your house is finished, but it doesn’t match this recipe yet. Keep going.',
    de: 'Dein Haus ist fertig, entspricht diesem Rezept aber noch nicht. Spiele weiter.',
  },
  riichiWaiting: {
    en: 'Riichi! You keep searching until the right column turns up.',
    de: 'Riichi! Du suchst weiter, bis die richtige Säule kommt.',
  },
  declareRiichiNow: {
    en: 'You can declare Riichi now. Press Riichi first, then discard a column.',
    de: 'Jetzt kannst du Riichi ansagen. Drücke zuerst Riichi und wirf dann eine Säule ab.',
  },
  forgotRiichi: {
    en: 'If you discard this column, only one column is missing. Declare Riichi before you discard.',
    de: 'Nach diesem Abwurf fehlt dir nur noch eine Säule. Sage vor dem Abwurf Riichi an.',
  },
  breaksBlock: {
    en: 'This column belongs to a finished part of your house.',
    de: 'Diese Säule gehört zu einem fertigen Teil deines Hauses.',
  },
  losesYaku: {
    en: 'You need this for your recipe.',
    de: 'Das brauchst du für dein Rezept.',
  },
  stepBack: {
    en: 'Without this column, your house is further from being finished.',
    de: 'Ohne diese Säule entfernst du dich vom fertigen Haus.',
  },
  takeBack: { en: 'Keep it', de: 'Behalten' },
  tapToSelect: {
    en: 'Tap a column to select it.',
    de: 'Tippe eine Säule an, um sie auszuwählen.',
  },
  tapAgain: {
    en: 'Tap the same column again to discard it. Then you find a new column.',
    de: 'Tippe dieselbe Säule noch einmal an, um sie abzuwerfen. Dann findest du eine neue Säule.',
  },
  soloDrew: {
    en: 'You found {tile}. Now discard a column.',
    de: 'Du hast {tile} gefunden. Wirf jetzt eine Säule ab.',
  },
  soloDrawing: {
    en: 'You discarded {tile}. Now you look for a new column.',
    de: 'Du hast {tile} abgeworfen. Jetzt suchst du eine neue Säule.',
  },
  soloWon: {
    en: 'You found {tile}, just what you needed!',
    de: 'Du hast {tile} gefunden, genau das hat noch gefehlt!',
  },
} satisfies Partial<Record<keyof typeof ui, Text>>;
