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
      en: '{tiles} belong to no block. Which one helps you least?',
      de: '{tiles} gehören zu keinem Block. Welcher hilft dir am wenigsten?',
    },
    looseOne: {
      en: '{tiles} belongs to no block. Do you still need it?',
      de: '{tiles} gehört zu keinem Block. Brauchst du ihn noch?',
    },
    extra: {
      en: 'You have {n} blocks but need only {wanted}. Which one is the weakest?',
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
      en: 'Your hand is complete, but without a yaku you may not win. Which tile could bring you one?',
      de: 'Deine Hand ist fertig, aber ohne Yaku darfst du nicht gewinnen. Welcher Stein könnte dir einen bringen?',
    },
    pairs: {
      en: 'You are closer to [[chiitoitsu]] than to four groups. Which tile has no partner?',
      de: 'Du bist näher an [[chiitoitsu]] als an vier Gruppen. Welcher Stein hat keinen Partner?',
    },
    orphans: {
      en: 'You are close to [[kokushi]]. Which tile is neither a terminal nor an honor?',
      de: 'Du bist nah an [[kokushi]]. Welcher Stein ist weder Terminal noch Honor?',
    },
    offer: {
      en: 'Would {tile} finish a block? And would you still have a yaku?',
      de: 'Macht {tile} einen Block fertig? Und hättest du dann noch einen Yaku?',
    },
  },
  compare: {
    slower: {
      en: '{tile} would take you one step further away.',
      de: '{tile} würde dich einen Schritt weiter wegbringen.',
    },
    loses: {
      en: 'After {tile}, {lost} no longer helps: {n} tiles instead of {best}.',
      de: 'Nach {tile} hilft {lost} nicht mehr: {n} Steine statt {best}.',
    },
    fewer: {
      en: 'After {tile}, fewer tiles help you: {n} instead of {best}.',
      de: 'Nach {tile} helfen dir weniger Steine: {n} statt {best}.',
    },
    equal: { en: '{tile} is just as good here.', de: '{tile} ist hier genauso gut.' },
    riskier: { en: '{tile} is riskier right now.', de: '{tile} ist gerade riskanter.' },
  },
  keep: {
    dora: { en: '{tile} is a dora', de: '{tile} ist eine Dora' },
    red: { en: '{tile} is a red five', de: '{tile} ist eine rote Fünf' },
    yaku: { en: '{tile} could still become a yaku', de: '{tile} könnte noch ein Yaku werden' },
    connects: {
      en: '{tile} connects with more tiles',
      de: '{tile} passt zu mehr Steinen',
    },
  } satisfies Record<KeepReason, Text>,
  win: { en: 'You can win. Take it.', de: 'Du kannst gewinnen. Nimm es.' },
  riichi: {
    en: 'One tile is missing and {n} can still come. Declare Riichi.',
    de: 'Ein Stein fehlt, {n} können noch kommen. Erkläre Riichi.',
  },
  locked: {
    en: 'After Riichi you discard what you draw.',
    de: 'Nach Riichi wirfst du ab, was du ziehst.',
  },
  tenpai: {
    en: 'Ready. Tiles left that complete your hand: {n}.',
    de: 'Bereit. Steine, die deine Hand vollenden: noch {n}.',
  },
  noYaku: {
    en: 'Complete, but without a yaku it is no win. Keep changing the hand until it has one.',
    de: 'Fertig, aber ohne Yaku ist es kein Sieg. Bau die Hand um, bis sie einen hat.',
  },
  why: {
    weakestBlock: {
      en: 'You need {wanted} blocks and have {n}. {block} is the weakest: only {tiles} can finish it, {left} left.',
      de: 'Du brauchst {wanted} Blöcke und hast {n}. {block} ist am schwächsten: Nur {tiles} hilft hier, und davon gibt es noch {left}.',
    },
    spareBlock: {
      en: 'You need {wanted} blocks and have {n}, so {block} can go.',
      de: 'Du brauchst {wanted} Blöcke und hast {n}, also kann {block} weg.',
    },
    loneHonor: {
      en: 'This honor stands alone and fits into no sequence.',
      de: 'Dieser Honor steht allein und passt in keine Sequence.',
    },
    isolated: {
      en: '{tile} connects with nothing in your hand.',
      de: '{tile} passt zu nichts in deiner Hand.',
    },
    tooManyCopies: {
      en: 'You do not need every {tile}.',
      de: 'Du brauchst nicht jeden {tile}.',
    },
    neighboursBusy: {
      en: 'The tiles around {tile} do more in other blocks.',
      de: 'Die Steine um {tile} bringen in anderen Blöcken mehr.',
    },
  },
  speed: {
    most: {
      en: 'Helpful tiles left: {n}, more than after any other discard that keeps you this close.',
      de: 'Hilfreiche Steine: noch {n}, mehr als nach jedem anderen Discard, der dich gleich nah lässt.',
    },
    tied: {
      en: 'Helpful tiles left: {n}. No other discard that keeps you this close leaves more.',
      de: 'Hilfreiche Steine: noch {n}. Kein anderer Discard, der dich gleich nah lässt, lässt mehr übrig.',
    },
    close: {
      en: 'Helpful tiles left: {n}. Without {other} it would be {best}.',
      de: 'Hilfreiche Steine: noch {n}. Ohne {other} wären es {best}.',
    },
    safer: {
      en: '{other} would be faster, but {tile} is safer against {who}.',
      de: '{other} wäre schneller, aber {tile} ist sicherer gegen {who}.',
    },
    worthIt: {
      en: 'Without {other}, {best} tiles would help instead of {n}, but {why}.',
      de: 'Ohne {other} würden {best} statt {n} Steine helfen, aber {why}.',
    },
  },
  callValue: {
    en: 'Three of these are a yaku on their own.',
    de: 'Drei davon sind allein schon ein Yaku.',
  },
  callPlan: {
    yakuhai: {
      en: 'You already have a yaku, so calling is fast and safe.',
      de: 'Du hast schon einen Yaku, also machen Calls dich schneller.',
    },
    tanyao: {
      en: 'This brings you closer and Tanyao still works open.',
      de: 'Das bringt dich näher, und Tanyao geht auch offen.',
    },
    honitsu: {
      en: 'This brings you closer to a hand in one suit.',
      de: 'Das bringt dich näher an eine Hand in einer Farbe.',
    },
    toitoi: {
      en: 'You are collecting triplets, and Toitoi works open.',
      de: 'Du sammelst Triplets, und Toitoi geht auch offen.',
    },
  } satisfies Record<OpenPlan, Text>,
  skipNoHelp: {
    en: 'Calling would not bring you closer.',
    de: 'Ein Call bringt dich nicht näher.',
  },
  skipNoYaku: {
    en: 'If you call, you may end up without a yaku.',
    de: 'Nach einem Call stehst du am Ende vielleicht ohne Yaku da.',
  },
  skipStayClosed: {
    en: 'Stay closed, so you can still declare Riichi.',
    de: 'Bleib geschlossen, dann kannst du noch Riichi erklären.',
  },
  skipKan: {
    en: 'This Kan opens your hand and gives everyone a new dora.',
    de: 'Dieses Kan öffnet deine Hand und gibt allen eine neue Dora.',
  },
  kan: {
    en: 'The four count as one block. You draw an extra tile, and a new dora opens.',
    de: 'Die vier zählen als ein Block. Du ziehst einen Stein extra, und eine neue Dora wird aufgedeckt.',
  },
  kanRisky: {
    en: 'Kan with {tile} is possible, but a new dora could help {who} too.',
    de: 'Kan mit {tile} geht, aber eine neue Dora könnte auch {who} helfen.',
  },
  kanNeeded: {
    en: 'Kan with {tile} is possible, but you need {tile} in another block.',
    de: 'Kan mit {tile} geht, aber du brauchst {tile} in einem anderen Block.',
  },
  kita: {
    en: 'Set North aside: 1 han and a new tile.',
    de: 'Leg North beiseite: 1 Han und ein neuer Stein.',
  },
  kyuushu: {
    en: 'This start is bad. Ask for a new deal.',
    de: 'Dieser Start ist schlecht. Lass neu austeilen.',
  },
  fold: {
    genbutsu: {
      en: 'Fold. This tile is completely safe against Ron.',
      de: 'Zieh dich zurück. Dieser Stein ist vor Ron völlig sicher.',
    },
    'no-chance': {
      en: 'Fold. All copies next to it are gone, so it is fairly safe.',
      de: 'Zieh dich zurück. Die Nachbarn sind alle weg, also ist er recht sicher.',
    },
    'used-up-honor': {
      en: 'Fold. Almost all copies of this honor are gone.',
      de: 'Zieh dich zurück. Von diesem Honor sind fast alle weg.',
    },
    nakasuji: {
      en: 'Fold. Both suji partners were discarded, so it is fairly safe.',
      de: 'Zieh dich zurück. Beide Suji-Partner liegen schon, also ist er recht sicher.',
    },
    suji: {
      en: 'Fold. This is a suji tile, safer than most.',
      de: 'Zieh dich zurück. Das ist ein Suji-Stein, sicherer als die meisten.',
    },
    'one-chance': {
      en: 'Fold. Only one copy next to it is left.',
      de: 'Zieh dich zurück. Von einem Nachbarn gibt es nur noch einen.',
    },
    'live-honor': {
      en: 'Fold. Nothing is safe, but honors are hit less often.',
      de: 'Zieh dich zurück. Nichts ist sicher, aber Honors treffen seltener.',
    },
    unknown: {
      en: 'Fold. Nothing is safe, this is the smallest risk.',
      de: 'Zieh dich zurück. Nichts ist sicher, das hier ist das kleinste Risiko.',
    },
  } satisfies Record<Safety, Text>,
};
