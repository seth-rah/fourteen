import type { KeepReason, OpenPlan } from '../ai/bots';
import type { Safety } from '../ai/analysis';
import type { Text } from './types';

export const coachTexts = {
  nudge: {
    win: {
      en: 'Look closely: your hand is complete.',
      de: 'Schau genau hin: Deine Hand ist fertig.',
    },
    riichi: {
      en: 'Only one tile is missing and your hand is closed. What can you announce?',
      de: 'Nur ein Stein fehlt, und deine Hand ist geschlossen. Was kannst du ansagen?',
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
      de: 'Du hast alle vier {tile}. Was kannst du damit machen?',
    },
    fitsPon: {
      en: '{tile} fits your Pon. What can you do with it?',
      de: '{tile} passt zu deinem Pon. Was kannst du damit machen?',
    },
    noYaku: {
      en: 'Your hand is complete, but you can’t win without a yaku. Which tile could get you one?',
      de: 'Deine Hand ist fertig, aber ohne Yaku kannst du nicht gewinnen. Mit welchem Stein könntest du einen bekommen?',
    },
    pairs: {
      en: 'You’re closer to [[chiitoitsu]] than to four groups. Which tile has no partner?',
      de: 'Du bist näher an [[chiitoitsu]] als an vier Gruppen. Welcher Stein hat keinen Partner?',
    },
    orphans: {
      en: 'You’re close to [[kokushi]]. Which tile is neither a terminal nor an honor?',
      de: 'Du bist nah an [[kokushi]]. Welcher Stein ist weder Endstein noch Ehrenstein?',
    },
    offer: {
      en: 'Would {tile} finish a block? And would you still have a yaku?',
      de: 'Macht {tile} einen Block fertig? Und hättest du dann noch einen Yaku?',
    },
  },
  compare: {
    slower: {
      en: '{tile} would take you one step further away from winning.',
      de: 'Mit {tile} wärst du einen Schritt weiter vom Sieg weg.',
    },
    loses: {
      en: 'If you throw {tile}, you can’t use {lost} any more. Useful tiles left: {n} instead of {best}.',
      de: 'Wirfst du {tile} ab, kannst du {lost} nicht mehr gebrauchen. Nützliche Steine: noch {n} statt {best}.',
    },
    fewer: {
      en: 'If you throw {tile}, fewer tiles help you: {n} instead of {best}.',
      de: 'Wirfst du {tile} ab, helfen dir weniger Steine: {n} statt {best}.',
    },
    equal: { en: '{tile} is just as good here.', de: '{tile} ist hier genauso gut.' },
    riskier: { en: '{tile} is riskier right now.', de: '{tile} ist gerade riskanter.' },
  },
  keep: {
    dora: { en: '{tile} is a dora', de: '{tile} ist eine Dora' },
    red: { en: '{tile} is a red five', de: '{tile} ist eine rote Fünf' },
    yaku: { en: '{tile} could still become a yaku', de: '{tile} könnte noch ein Yaku werden' },
    connects: {
      en: '{tile} fits with more tiles',
      de: '{tile} passt zu mehr Steinen',
    },
  } satisfies Record<KeepReason, Text>,
  win: { en: 'You can win with this, so take it.', de: 'Damit kannst du gewinnen, also nimm es.' },
  riichi: {
    en: 'You only need one more tile. Copies left: {n}. Declare Riichi.',
    de: 'Dir fehlt nur noch ein Stein, und davon gibt es noch {n}. Erkläre Riichi.',
  },
  locked: {
    en: 'After Riichi you have to discard whatever you draw.',
    de: 'Nach Riichi musst du alles abwerfen, was du ziehst.',
  },
  tenpai: {
    en: 'You only need one more tile. Copies left: {n}.',
    de: 'Dir fehlt nur noch ein Stein, und davon gibt es noch {n}.',
  },
  noYaku: {
    en: 'Your hand is complete, but it has no yaku, so you can’t win yet. Change it until it has one.',
    de: 'Deine Hand ist fertig, hat aber keinen Yaku, also kannst du noch nicht gewinnen. Bau sie um, bis sie einen hat.',
  },
  why: {
    weakestBlock: {
      en: 'You need {wanted} blocks and have {n}. {block} is the weakest, because only {tiles} can finish it. Number left: {left}.',
      de: 'Du brauchst {wanted} Blöcke und hast {n}. {block} ist am schwächsten, weil du dafür nur {tiles} gebrauchen kannst. Davon noch da: {left}.',
    },
    spareBlock: {
      en: 'You need {wanted} blocks and have {n}, so {block} can go.',
      de: 'Du brauchst {wanted} Blöcke und hast {n}, also kann {block} weg.',
    },
    loneHonor: {
      en: 'You only have one of this honor, and it can’t go into a sequence.',
      de: 'Von diesem Ehrenstein hast du nur einen, und in eine Sequenz passt er nicht.',
    },
    isolated: {
      en: '{tile} doesn’t fit with anything in your hand.',
      de: '{tile} passt zu nichts in deiner Hand.',
    },
    tooManyCopies: {
      en: 'You don’t need every {tile}.',
      de: 'Du brauchst nicht jeden {tile}.',
    },
    neighboursBusy: {
      en: 'The tiles next to {tile} are more useful in other blocks.',
      de: 'Die Steine neben {tile} sind in anderen Blöcken nützlicher.',
    },
  },
  speed: {
    most: {
      en: 'Useful tiles left after this: {n}. Every other discard that keeps you this close leaves fewer.',
      de: 'Nützliche Steine danach: noch {n}. Bei jedem anderen Abwurf, mit dem du so nah dran bleibst, sind es weniger.',
    },
    tied: {
      en: 'Useful tiles left after this: {n}. No other discard that keeps you this close leaves more.',
      de: 'Nützliche Steine danach: noch {n}. Bei keinem anderen Abwurf, mit dem du so nah dran bleibst, sind es mehr.',
    },
    close: {
      en: 'Useful tiles left after this: {n}. If you threw {other}, it would be {best}.',
      de: 'Nützliche Steine danach: noch {n}. Mit {other} als Abwurf wären es {best}.',
    },
    safer: {
      en: '{other} would be faster, but {tile} is safer against {who}.',
      de: '{other} wäre schneller, aber {tile} ist sicherer gegen {who}.',
    },
    worthIt: {
      en: 'If you threw {other}, you’d have {best} useful tiles instead of {n}, but {why}.',
      de: 'Mit {other} als Abwurf hättest du {best} nützliche Steine statt {n}, aber {why}.',
    },
  },
  callValue: {
    en: 'Three of these are already a yaku.',
    de: 'Drei davon sind schon ein Yaku.',
  },
  callPlan: {
    yakuhai: {
      en: 'You already have a yaku, so you can call this.',
      de: 'Du hast schon einen Yaku, also kannst du das rufen.',
    },
    tanyao: {
      en: 'This gets you closer, and Tanyao still works with an open hand.',
      de: 'Das bringt dich näher, und Tanyao geht auch mit offener Hand.',
    },
    honitsu: {
      en: 'This gets you closer to a hand in one suit.',
      de: 'Das bringt dich näher an eine Hand in einer Farbe.',
    },
    toitoi: {
      en: 'You’re collecting triplets, and Toitoi works with an open hand.',
      de: 'Du sammelst Drillinge, und Toitoi geht auch mit offener Hand.',
    },
  } satisfies Record<OpenPlan, Text>,
  skipNoHelp: {
    en: 'Calling this wouldn’t get you any closer.',
    de: 'Dieser Ruf würde dich nicht näher bringen.',
  },
  skipNoYaku: {
    en: 'If you call this, you may not get a yaku any more.',
    de: 'Wenn du das rufst, bekommst du vielleicht keinen Yaku mehr.',
  },
  skipStayClosed: {
    en: 'Keep your hand closed, so you can still declare Riichi.',
    de: 'Lass deine Hand geschlossen, dann kannst du noch Riichi erklären.',
  },
  skipFewLeft: {
    en: 'If you call this, there aren’t enough tiles left that could help you afterwards.',
    de: 'Wenn du das rufst, gibt es danach zu wenige Steine, die dir noch helfen.',
  },
  skipDanger: {
    en: 'Someone may be about to win. If you call now, you have fewer tiles left to pick a safe discard from.',
    de: 'Jemand könnte gleich gewinnen. Wenn du jetzt rufst, hast du weniger Steine, aus denen du einen sicheren Abwurf wählen kannst.',
  },
  kan: {
    en: 'The four count as one block. You draw an extra tile, and there’s a new dora.',
    de: 'Die vier zählen als ein Block. Du ziehst noch einen Stein, und es gibt eine neue Dora.',
  },
  kanRisky: {
    en: 'You could declare Kan with {tile}, but the new dora might help {who} too.',
    de: 'Du könntest Kan mit {tile} erklären, aber die neue Dora hilft vielleicht auch {who}.',
  },
  kanNeeded: {
    en: 'You could declare Kan with {tile}, but you need {tile} in another block.',
    de: 'Du könntest Kan mit {tile} erklären, aber du brauchst {tile} in einem anderen Block.',
  },
  kita: {
    en: 'Put the North aside. You get 1 han for it and draw a new tile.',
    de: 'Leg den Nordwind beiseite. Dafür bekommst du 1 Han und ziehst einen neuen Stein.',
  },
  kyuushu: {
    en: 'This is a bad hand to start with. Ask for a new deal.',
    de: 'Mit dieser Hand fängst du schlecht an. Lass neu austeilen.',
  },
  fold: {
    genbutsu: {
      en: 'Fold. Nobody can Ron this tile.',
      de: 'Zieh dich zurück. Auf diesen Stein kann niemand Ron machen.',
    },
    'no-chance': {
      en: 'Fold. The tiles next to it are all gone, so it’s fairly safe.',
      de: 'Zieh dich zurück. Die Steine daneben sind alle weg, also ist er recht sicher.',
    },
    'used-up-honor': {
      en: 'Fold. Almost all copies of this honor are gone.',
      de: 'Zieh dich zurück. Von diesem Ehrenstein sind fast alle weg.',
    },
    nakasuji: {
      en: 'Fold. Both of its suji partners have been thrown, so it’s fairly safe.',
      de: 'Zieh dich zurück. Beide Suji-Partner sind schon abgeworfen, also ist er recht sicher.',
    },
    suji: {
      en: 'Fold. This is a suji tile, so it’s safer than most.',
      de: 'Zieh dich zurück. Das ist ein Suji-Stein, also sicherer als die meisten.',
    },
    'one-chance': {
      en: 'Fold. There’s only one copy left of a tile next to it.',
      de: 'Zieh dich zurück. Von einem Stein daneben gibt es nur noch einen.',
    },
    'live-honor': {
      en: 'Fold. You have no safe tile, but honors are hit less often.',
      de: 'Zieh dich zurück. Du hast keinen sicheren Stein, aber auf Ehrensteine wartet seltener jemand.',
    },
    unknown: {
      en: 'Fold. You have no safe tile, and this one is the smallest risk.',
      de: 'Zieh dich zurück. Du hast keinen sicheren Stein, und bei diesem ist das Risiko am kleinsten.',
    },
  } satisfies Record<Safety, Text>,
};
