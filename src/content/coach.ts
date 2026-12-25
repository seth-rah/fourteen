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
      en: '{who} may be about to win. Which of your tiles is safest?',
      de: '{who} könnte gleich gewinnen. Welcher deiner Steine ist am sichersten?',
    },
    loose: {
      en: '{tiles} don’t belong to any block. Which one helps you least?',
      de: '{tiles} gehören zu keinem Block. Welcher hilft dir am wenigsten?',
    },
    looseOne: {
      en: '{tiles} doesn’t belong to any block. Do you still need it?',
      de: '{tiles} gehört zu keinem Block. Brauchst du ihn noch?',
    },
    extra: {
      en: 'You have {n} blocks but only need {wanted}. Which one is the weakest?',
      de: 'Du hast {n} Blöcke, brauchst aber nur {wanted}. Welcher ist am schwächsten?',
    },
    fourAlike: {
      en: 'You hold all four {tile}. What can you do with them?',
      de: 'Du hast alle vier {tile}. Welche Möglichkeit hast du damit?',
    },
    fitsPon: {
      en: '{tile} fits your Pon. What can you do with it?',
      de: '{tile} ist der vierte Stein zu deinem Pon. Welche Möglichkeit hast du damit?',
    },
    noYaku: {
      en: 'Your hand is complete, but you can’t win without a yaku. Which tile could get you one?',
      de: 'Deine Hand ist vollständig, aber ohne Yaku kannst du nicht gewinnen. Welcher Stein könnte dir einen verschaffen?',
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
      en: 'Would {tile} finish a block? And would you still have a yaku?',
      de: 'Vervollständigt {tile} einen Block? Und hättest du danach noch einen Yaku?',
    },
  },
  compare: {
    slower: {
      en: '{tile} would take you one step further away from winning.',
      de: 'Wirfst du {tile} ab, entfernst du dich einen Schritt vom Sieg.',
    },
    loses: {
      en: 'If you throw {tile}, you can’t use {lost} any more. Useful tiles left: {n} instead of {best}.',
      de: 'Ohne {tile} ist {lost} für dich nutzlos. Nützliche Steine: noch {n} statt {best}.',
    },
    fewer: {
      en: 'If you throw {tile}, fewer tiles help you: {n} instead of {best}.',
      de: 'Nach {tile} helfen dir weniger Steine: {n} statt {best}.',
    },
    equal: { en: '{tile} is just as good here.', de: '{tile} ist hier ebenso gut.' },
    riskier: { en: '{tile} is riskier right now.', de: '{tile} ist im Moment riskanter.' },
  },
  keep: {
    dora: { en: '{tile} is a dora', de: '{tile} ist eine Dora' },
    red: { en: '{tile} is a red five', de: '{tile} ist eine rote Fünf' },
    yaku: {
      en: '{tile} could still become a yaku',
      de: '{tile} könnte dir noch einen Yaku bringen',
    },
    connects: {
      en: '{tile} fits with more tiles',
      de: '{tile} lässt sich mit mehr Steinen verbinden',
    },
  } satisfies Record<KeepReason, Text>,
  win: {
    en: 'You can win with this, so take it.',
    de: 'Mit diesem Stein kannst du gewinnen, also nimm ihn.',
  },
  riichi: {
    en: 'You only need one more tile. Copies left: {n}. Declare Riichi.',
    de: 'Dir fehlt nur noch ein Stein, und {n} passende sind noch im Spiel. Sage Riichi an.',
  },
  locked: {
    en: 'After Riichi you have to discard whatever you draw, unless you win with it.',
    de: 'Nach Riichi musst du jeden gezogenen Stein abwerfen, mit dem du nicht gewinnst.',
  },
  tenpai: {
    en: 'You only need one more tile. Copies left: {n}.',
    de: 'Dir fehlt nur noch ein Stein, und {n} passende sind noch im Spiel.',
  },
  noYaku: {
    en: 'Your hand is complete, but it has no yaku, so you can’t win yet. Change it until it has one.',
    de: 'Deine Hand ist vollständig, enthält aber keinen Yaku. Gewinnen kannst du erst, wenn du sie entsprechend umbaust.',
  },
  why: {
    weakestBlock: {
      en: 'You need {wanted} blocks and have {n}. {block} is the weakest, because only {tiles} can finish it. Number left: {left}.',
      de: 'Du hast {n} Blöcke, brauchst aber nur {wanted}. {block} ist der schwächste, weil nur {tiles} ihn vervollständigt. Davon noch im Spiel: {left}.',
    },
    spareBlock: {
      en: 'You need {wanted} blocks and have {n}, so {block} can go.',
      de: 'Du hast {n} Blöcke, brauchst aber nur {wanted}. Auf {block} kannst du verzichten.',
    },
    loneHonor: {
      en: 'You only have one of this honor, and it can’t go into a sequence.',
      de: 'Diesen Ehrenstein hast du nur einmal, und Sequenzen lassen sich damit nicht bilden.',
    },
    isolated: {
      en: '{tile} doesn’t fit with anything in your hand.',
      de: '{tile} ist ein Einzelstein.',
    },
    tooManyCopies: {
      en: 'You don’t need every {tile}.',
      de: 'Du brauchst nicht jeden {tile}.',
    },
    neighboursBusy: {
      en: 'The tiles next to {tile} are more useful in other blocks.',
      de: 'Die Nachbarn von {tile} sind in anderen Blöcken nützlicher.',
    },
  },
  speed: {
    most: {
      en: 'Useful tiles left after this: {n}. Every other discard that keeps you this close leaves fewer.',
      de: 'Danach helfen dir noch {n} Steine. Nach jedem anderen sinnvollen Abwurf wären es weniger.',
    },
    tied: {
      en: 'Useful tiles left after this: {n}. No other discard that keeps you this close leaves more.',
      de: 'Danach helfen dir noch {n} Steine. Kein anderer sinnvoller Abwurf lässt dir mehr.',
    },
    close: {
      en: 'Useful tiles left after this: {n}. If you threw {other}, it would be {best}.',
      de: 'Danach helfen dir noch {n} Steine. Nach {other} wären es {best}.',
    },
    safer: {
      en: '{other} would be faster, but {tile} is safer against {who}.',
      de: 'Mit {other} wärst du schneller, aber {tile} ist gegen {who} sicherer.',
    },
    worthIt: {
      en: 'If you threw {other}, you’d have {best} useful tiles instead of {n}, but {why}.',
      de: 'Nach {other} hättest du zwar {best} nützliche Steine statt {n}, aber {why}.',
    },
  },
  callValue: {
    en: 'Three of these are already a yaku.',
    de: 'Drei davon sind bereits ein Yaku.',
  },
  callPlan: {
    yakuhai: {
      en: 'You already have a yaku, so you can call this.',
      de: 'Einen Yaku hast du bereits, du kannst also rufen.',
    },
    tanyao: {
      en: 'This gets you closer, and Tanyao still works with an open hand.',
      de: 'Das bringt dich dem Sieg näher, und Tanyao zählt auch mit offener Hand.',
    },
    honitsu: {
      en: 'This gets you closer to a hand in one suit.',
      de: 'Das bringt dich einer Hand aus nur einer Farbe näher.',
    },
    toitoi: {
      en: 'You’re collecting triplets, and Toitoi works with an open hand.',
      de: 'Du sammelst Drillinge, und Toitoi zählt auch mit offener Hand.',
    },
  } satisfies Record<OpenPlan, Text>,
  skipNoHelp: {
    en: 'Calling this wouldn’t get you any closer.',
    de: 'Dieser Ruf bringt dich dem Sieg nicht näher.',
  },
  skipNoYaku: {
    en: 'If you call this, you may not get a yaku any more.',
    de: 'Nach diesem Ruf erreichst du vielleicht keinen Yaku mehr.',
  },
  skipStayClosed: {
    en: 'Keep your hand closed, so you can still declare Riichi.',
    de: 'Halte deine Hand geschlossen, damit du noch Riichi ansagen kannst.',
  },
  skipFewLeft: {
    en: 'If you call this, there aren’t enough tiles left that could help you afterwards.',
    de: 'Nach diesem Ruf sind zu wenige Steine übrig, die dir noch helfen.',
  },
  skipDanger: {
    en: 'Someone may be about to win. If you call now, you have fewer tiles left to pick a safe discard from.',
    de: 'Jemand könnte gleich gewinnen. Mit jedem Ruf bleiben dir weniger Steine, aus denen du einen sicheren Abwurf wählen kannst.',
  },
  kan: {
    en: 'The four count as one block. You draw an extra tile, and there’s a new dora.',
    de: 'Die vier Steine zählen als ein Block. Du ziehst einen Ersatzstein, und eine neue Dora wird aufgedeckt.',
  },
  kanRisky: {
    en: 'You could declare Kan with {tile}, but the new dora might help {who} too.',
    de: 'Mit {tile} könntest du Kan ansagen, aber die neue Dora hilft vielleicht auch {who}.',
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
      en: 'Fold. The tiles next to it are all gone, so it’s fairly safe.',
      de: 'Steige aus. Weil Nachbarsteine verbraucht sind, wartet kaum noch jemand auf diesen Stein. Er ist daher recht sicher.',
    },
    'used-up-honor': {
      en: 'Fold. Almost all copies of this honor are gone.',
      de: 'Steige aus. Dieser Ehrenstein ist fast vollständig verbraucht.',
    },
    nakasuji: {
      en: 'Fold. Both of its suji partners have been thrown, so it’s fairly safe.',
      de: 'Steige aus. Beide Suji-Partner wurden schon abgeworfen, daher ist dieser Stein recht sicher.',
    },
    suji: {
      en: 'Fold. This is a suji tile, so it’s safer than most.',
      de: 'Steige aus. Als Suji-Stein ist dieser sicherer als die meisten anderen.',
    },
    'one-chance': {
      en: 'Fold. There’s only one copy left of a tile next to it.',
      de: 'Steige aus. Ein Nachbar dieses Steins ist nur noch einmal vorhanden.',
    },
    'live-honor': {
      en: 'Fold. You have no safe tile, but honors are hit less often.',
      de: 'Steige aus. Du hast keinen sicheren Stein, aber auf Ehrensteine wird seltener gewartet.',
    },
    unknown: {
      en: 'Fold. You have no safe tile, and this one is the smallest risk.',
      de: 'Steige aus. Du hast keinen sicheren Stein, bei diesem ist das Risiko am geringsten.',
    },
  } satisfies Record<Safety, Text>,
};
