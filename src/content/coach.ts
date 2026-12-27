import type { KeepReason, OpenPlan } from '../ai/bots';
import type { Safety } from '../ai/analysis';
import type { Text } from './types';

export const coachTexts = {
  nudge: {
    win: {
      en: 'Look closely: your hand is complete.',
      de: 'Sieh genau hin: Deine Hand ist vollständig.',
    },
    riichi: {
      en: 'Only one tile is missing and your hand is closed. What can you announce?',
      de: 'Dir fehlt nur noch ein Stein, und deine Hand ist geschlossen. Was kannst du ansagen?',
    },
    fold: {
      en: '{who} may be about to win. Which of your tiles is the safest to discard?',
      de: '{who} könnte gleich gewinnen. Welchen deiner Steine kannst du am sichersten abwerfen?',
    },
    loose: {
      en: '{tiles} don’t belong to any block. Which of these tiles helps you least?',
      de: '{tiles} gehören zu keinem Block. Welcher dieser Steine hilft dir am wenigsten?',
    },
    looseOne: {
      en: '{tiles} doesn’t belong to any block. Do you still need this tile?',
      de: '{tiles} gehört zu keinem Block. Brauchst du diesen Stein noch?',
    },
    extra: {
      en: 'You have {n} blocks but only need {wanted}. Which block is the weakest?',
      de: 'Du hast {n} Blöcke, brauchst aber nur {wanted}. Welcher Block ist am schwächsten?',
    },
    fourAlike: {
      en: 'You hold all four {tile}. What can you do with them?',
      de: 'Du hast alle vier {tile}. Welche Möglichkeit hast du damit?',
    },
    fitsPon: {
      en: '{tile} is the fourth tile for your Pon. What can you do with it?',
      de: '{tile} ist der vierte Stein zu deinem Pon. Welche Möglichkeit hast du damit?',
    },
    noYaku: {
      en: 'Your hand is complete, but you can’t win without a yaku. Which tile could bring you a yaku?',
      de: 'Deine Hand ist vollständig, aber ohne Yaku kannst du nicht gewinnen. Welcher Stein könnte dir einen Yaku bringen?',
    },
    pairs: {
      en: 'You’re closer to [[chiitoitsu]] than to four groups. Which tile has no partner?',
      de: 'Zu sieben Paaren ([[chiitoitsu]]) fehlt dir weniger als zu vier Gruppen. Welcher Stein hat keinen Partner?',
    },
    orphans: {
      en: 'You’re close to [[kokushi]]. Which tile is neither a terminal nor an honor?',
      de: '[[kokushi]] ist in Reichweite. Welcher Stein ist weder Endstein noch Ehrenstein?',
    },
    offer: {
      en: 'Would {tile} finish a block? And could you still get a yaku after calling this tile?',
      de: 'Vervollständigt {tile} einen Block? Und könntest du nach dem Ruf noch einen Yaku erreichen?',
    },
  },
  compare: {
    slower: {
      en: 'If you discard {tile}, you’re one step further away from winning.',
      de: 'Wirfst du {tile} ab, entfernst du dich einen Schritt vom Sieg.',
    },
    loses: {
      en: 'If you discard {tile}, you can’t use {lost} any more. Tiles that still help you, counting every copy: {n} instead of {best}.',
      de: 'Wirfst du {tile} ab, nützt dir {lost} nichts mehr. Steine, die dir noch helfen, jedes Exemplar mitgezählt: {n} statt {best}.',
    },
    fewer: {
      en: 'If you discard {tile}, fewer tiles bring you closer to winning. Counting every copy, it’s {n} instead of {best}.',
      de: 'Wirfst du {tile} ab, bringen dich weniger Steine dem Sieg näher. Jedes Exemplar mitgezählt sind es {n} statt {best}.',
    },
    equal: {
      en: 'Discarding {tile} would be just as good.',
      de: '{tile} abzuwerfen wäre ebenso gut.',
    },
    riskier: {
      en: 'Discarding {tile} is riskier right now.',
      de: '{tile} abzuwerfen ist im Moment riskanter.',
    },
  },
  keep: {
    dora: {
      en: '{tile} is a dora and gives you extra han',
      de: '{tile} ist eine Dora und bringt zusätzliche Han',
    },
    red: {
      en: '{tile} is a red five and gives you extra han',
      de: '{tile} ist eine rote Fünf und bringt zusätzliche Han',
    },
    yaku: {
      en: '{tile} could still give you a yaku',
      de: '{tile} könnte dir noch einen Yaku bringen',
    },
    connects: {
      en: '{tile} can form a block with more tiles',
      de: '{tile} lässt sich mit mehr Steinen zu einem Block verbinden',
    },
  } satisfies Record<KeepReason, Text>,
  win: {
    en: 'This tile finishes your hand, so win with it.',
    de: 'Dieser Stein vollendet deine Hand, also gewinne damit.',
  },
  winFuriten: {
    en: 'This tile finishes your hand, so win with it. In a normal game you couldn’t Ron here, because you’re [[furiten]].',
    de: 'Dieser Stein vollendet deine Hand, also gewinne damit. In einer normalen Partie wäre Ron hier gesperrt, weil du [[furiten]] bist.',
  },
  riichi: {
    en: 'You only need one more tile. Tiles still in the game that finish your hand, counting every copy: {n}. Declare Riichi.',
    de: 'Dir fehlt nur noch ein Stein. Passende Steine noch im Spiel, jedes Exemplar mitgezählt: {n}. Sage Riichi an.',
  },
  locked: {
    en: 'After Riichi you have to discard whatever you draw, unless you win with it.',
    de: 'Nach Riichi musst du jeden gezogenen Stein abwerfen, mit dem du nicht gewinnst.',
  },
  tenpai: {
    en: 'You only need one more tile. Tiles still in the game that finish your hand, counting every copy: {n}.',
    de: 'Dir fehlt nur noch ein Stein. Passende Steine noch im Spiel, jedes Exemplar mitgezählt: {n}.',
  },
  furitenAfter: {
    en: 'After this discard you’ll be [[furiten]], because one of your own discards would finish your hand. By the normal rules you can only win by Tsumo then.',
    de: 'Du bist dann [[furiten]], weil du einen deiner Wartesteine selbst abgeworfen hast. Nach den normalen Regeln kannst du dann nur noch mit Tsumo gewinnen.',
  },
  noYaku: {
    en: 'Your hand is complete, but it has no yaku, so you can’t win yet. Change the hand until it has a yaku.',
    de: 'Deine Hand ist vollständig, enthält aber keinen Yaku. Gewinnen kannst du erst, wenn du deine Hand so umbaust, dass sie einen Yaku enthält.',
  },
  why: {
    weakestBlock: {
      en: 'You need {wanted} blocks and have {n}. {block} is the weakest, because only {tiles} can finish it. Copies of {tiles} you can still get: {left}.',
      de: 'Du hast {n} Blöcke, brauchst aber nur {wanted}. {block} ist der schwächste, weil nur {tiles} ihn vervollständigt. So oft kannst du {tiles} noch bekommen: {left}.',
    },
    spareBlock: {
      en: 'You need {wanted} blocks and have {n}, so you can discard {block}.',
      de: 'Du hast {n} Blöcke, brauchst aber nur {wanted}. Auf {block} kannst du verzichten.',
    },
    loneHonor: {
      en: 'You only have a single copy of this honor, and honors can’t go into a sequence.',
      de: 'Diesen Ehrenstein hast du nur einmal, und Sequenzen lassen sich damit nicht bilden.',
    },
    isolated: {
      en: '{tile} doesn’t fit with anything in your hand.',
      de: '{tile} passt zu keinem anderen Stein in deiner Hand.',
    },
    tooManyCopies: {
      en: 'You have more copies of {tile} than you need.',
      de: 'Du hast mehr {tile}, als du brauchst.',
    },
    neighboursBusy: {
      en: 'The tiles next to {tile} are more useful in other blocks.',
      de: 'Die Nachbarn von {tile} sind in anderen Blöcken nützlicher.',
    },
  },
  speed: {
    most: {
      en: 'Tiles that help you after this discard, counting every copy: {n}. After any other discard that keeps you this close to winning, fewer tiles would help you.',
      de: 'Steine, die dir nach diesem Abwurf helfen, jedes Exemplar mitgezählt: {n}. Nach jedem anderen sinnvollen Abwurf wären es weniger.',
    },
    tied: {
      en: 'Tiles that help you after this discard, counting every copy: {n}. After any other discard that keeps you this close to winning, no more tiles than that would help you.',
      de: 'Steine, die dir nach diesem Abwurf helfen, jedes Exemplar mitgezählt: {n}. Nach keinem anderen sinnvollen Abwurf wären es mehr.',
    },
    close: {
      en: 'Tiles that help you after this discard, counting every copy: {n}. If you discarded {other}, {best} tiles would help you.',
      de: 'Steine, die dir nach diesem Abwurf helfen, jedes Exemplar mitgezählt: {n}. Würdest du {other} abwerfen, wären es {best}.',
    },
    safer: {
      en: '{who} may be about to win. Discarding {other} would be faster, but {tile} is safer against this player.',
      de: '{who} könnte gleich gewinnen. Mit dem Abwurf von {other} wärst du schneller, aber {tile} ist gegen diesen Gegner sicherer.',
    },
    worthIt: {
      en: 'If you discarded {other}, {best} tiles would help you instead of {n}, counting every copy. But {why}.',
      de: 'Würdest du {other} abwerfen, würden dir, jedes Exemplar mitgezählt, {best} Steine helfen statt {n}. Aber {why}.',
    },
  },
  callValue: {
    en: 'Three copies of this tile are already a yaku.',
    de: 'Drei dieser Steine sind bereits ein Yaku.',
  },
  callPlan: {
    yakuhai: {
      en: 'You already have a yaku, so you can call this tile.',
      de: 'Einen Yaku hast du bereits, du kannst also rufen.',
    },
    tanyao: {
      en: 'This call gets you closer to winning, and Tanyao still works with an open hand.',
      de: 'Dieser Ruf bringt dich dem Sieg näher, und Tanyao zählt auch mit offener Hand.',
    },
    honitsu: {
      en: 'This call gets you closer to a hand in one suit.',
      de: 'Dieser Ruf bringt dich einer Hand aus nur einer Farbe näher.',
    },
    toitoi: {
      en: 'You’re collecting triplets, and Toitoi works with an open hand.',
      de: 'Du sammelst Drillinge, und Toitoi zählt auch mit offener Hand.',
    },
  } satisfies Record<OpenPlan, Text>,
  skipNoHelp: {
    en: 'Calling this tile wouldn’t get you any closer to winning.',
    de: 'Dieser Ruf bringt dich dem Sieg nicht näher.',
  },
  skipNoYaku: {
    en: 'If you call this tile, you may not get a yaku any more.',
    de: 'Nach diesem Ruf erreichst du vielleicht keinen Yaku mehr.',
  },
  skipStayClosed: {
    en: 'Keep your hand closed, so you can still declare Riichi.',
    de: 'Halte deine Hand geschlossen, damit du noch Riichi ansagen kannst.',
  },
  skipFewLeft: {
    en: 'If you call this tile, there aren’t enough tiles left that could help you afterwards.',
    de: 'Nach diesem Ruf sind zu wenige Steine übrig, die dir noch helfen.',
  },
  skipDanger: {
    en: 'Someone may be about to win. If you call now, you have fewer tiles left to pick a safe discard from.',
    de: 'Jemand könnte gleich gewinnen. Mit jedem Ruf bleiben dir weniger Steine, aus denen du einen sicheren Abwurf wählen kannst.',
  },
  kan: {
    en: 'The four tiles count as one block. You draw an extra tile, and there’s a new dora.',
    de: 'Die vier Steine zählen als ein Block. Du ziehst einen Ersatzstein, und eine neue Dora wird aufgedeckt.',
  },
  kanRisky: {
    en: '{who} may be about to win. So don’t declare Kan with {tile} now, because the new dora could help this player too.',
    de: '{who} könnte gleich gewinnen. Sage mit {tile} jetzt kein Kan an, denn die neue Dora könnte auch diesem Gegner helfen.',
  },
  kanNeeded: {
    en: 'You could declare Kan with {tile}, but you need {tile} in another block.',
    de: 'Mit {tile} könntest du Kan ansagen, brauchst den Stein aber in einem anderen Block.',
  },
  kita: {
    en: 'Put the North aside. You get 1 han for it and draw a new tile.',
    de: 'Lege den Nordwind beiseite. Dafür bekommst du 1 Han und ziehst einen neuen Stein.',
  },
  kyuushu: {
    en: 'This is a bad hand to start with. Ask for a new deal.',
    de: 'Diese Starthand ist sehr schwach. Lass die Steine neu austeilen.',
  },
  fold: {
    genbutsu: {
      en: 'Fold. Nobody can Ron this tile.',
      de: 'Steige aus. Mit diesem Stein kann niemand durch Ron gewinnen.',
    },
    'no-chance': {
      en: 'Fold. The tiles next to this tile are all gone, so this tile is fairly safe.',
      de: 'Steige aus. Weil Nachbarsteine verbraucht sind, wartet kaum noch jemand auf diesen Stein. Er ist daher recht sicher.',
    },
    'used-up-honor': {
      en: 'Fold. Almost all copies of this honor are gone, so hardly anyone can be waiting for this tile.',
      de: 'Steige aus. Fast alle Exemplare dieses Ehrensteins sind verbraucht, daher wartet kaum noch jemand auf diesen Stein.',
    },
    nakasuji: {
      en: 'Fold. Both suji tiles that belong to this tile have been discarded, so this tile is fairly safe.',
      de: 'Steige aus. Beide Suji-Steine, die zu diesem Stein gehören, wurden schon abgeworfen. Er ist daher recht sicher.',
    },
    suji: {
      en: 'Fold. This is a suji tile, so it’s safer than most other tiles.',
      de: 'Steige aus. Dieser Stein ist Suji und damit sicherer als die meisten anderen.',
    },
    'one-chance': {
      en: 'Fold. A tile next to this tile has only a single copy left, so few hands can be waiting for this tile.',
      de: 'Steige aus. Ein Nachbar dieses Steins ist nur noch einmal vorhanden, daher wartet kaum jemand auf diesen Stein.',
    },
    'live-honor': {
      en: 'Fold. You have no safe tile, but players wait for honors less often than for numbers.',
      de: 'Steige aus. Du hast keinen sicheren Stein, aber auf Ehrensteine wird seltener gewartet als auf Zahlen.',
    },
    unknown: {
      en: 'Fold. You have no safe tile, and this tile is the smallest risk.',
      de: 'Steige aus. Du hast keinen sicheren Stein, bei diesem Stein ist das Risiko am geringsten.',
    },
  } satisfies Record<Safety, Text>,
};
