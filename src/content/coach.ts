import type { OpenPlan } from '../ai/bots';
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
    tooMany: {
      en: 'You have more blocks than you need. Which one is the weakest?',
      de: 'Du hast mehr Blöcke, als du brauchst. Welcher ist am schwächsten?',
    },
    break: {
      en: 'Every tile has a job. Which one gives you the fewest chances?',
      de: 'Jeder Stein hat eine Aufgabe. Welcher bringt dir die wenigsten Chancen?',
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
    fewer: {
      en: 'After {tile}, fewer tiles help you: {n} instead of {best}.',
      de: 'Nach {tile} helfen dir weniger Steine: {n} statt {best}.',
    },
    equal: { en: '{tile} is just as good here.', de: '{tile} ist hier genauso gut.' },
    worthMore: {
      en: '{tile} is worth more in your hand.',
      de: '{tile} ist in deiner Hand mehr wert.',
    },
    riskier: { en: '{tile} is riskier right now.', de: '{tile} ist gerade riskanter.' },
  },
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
    en: 'Ready. {n} tiles complete your hand.',
    de: 'Bereit. {n} Steine vollenden deine Hand.',
  },
  noYaku: {
    en: 'Complete, but without a yaku it is no win. Keep changing the hand until it has one.',
    de: 'Fertig, aber ohne Yaku ist es kein Sieg. Bau die Hand um, bis sie einen hat.',
  },
  loneHonor: {
    en: 'This honor stands alone and fits into no sequence.',
    de: 'Dieser Honor steht allein und passt in keine Sequence.',
  },
  efficient: {
    en: 'Without it, {n} tiles still help you. No other discard leaves a better hand.',
    de: 'Ohne ihn helfen dir noch {n} Steine. Kein anderer Discard lässt eine bessere Hand übrig.',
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
    en: 'It costs no speed and reveals another dora.',
    de: 'Das kostet kein Tempo und deckt eine weitere Dora auf.',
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
