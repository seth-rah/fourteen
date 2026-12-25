import { fill } from '../../../content/fill';
import { limitNames } from '../../../content/limitNames';
import { fullName, leadingName, terms, type TermId } from '../../../content/terms';
import type { Language, Text } from '../../../content/types';
import { ui } from '../../../content/ui';
import { inFu, inHan } from '../../../content/units';
import { yakuEntries, yakuEntry } from '../../../content/yaku';
import { basicPoints, paymentFor, type Payment } from '../../../engine/points';
import { randomWin } from '../../../engine/randomWins';
import { pick, shuffle, type Rng } from '../../../engine/rng';
import { scoreReadings, scoreWin, winningHandTiles, type WinResult } from '../../../engine/score';
import { compareCodes, formatTiles } from '../../../engine/tiles';
import { explainWin, yakuIn, type Explanation } from '../../../explain/explainWin';
import {
  inBothLanguages,
  toAnswers,
  tryUntilFound,
  withWrongAnswers,
  type QuestionCard,
  type CardMaker,
} from '../card';
import { dealHandWith, handYaku, type HandYaku } from './yakuHands';

interface Win {
  result: WinResult;
  explanation: Explanation;
}

const MOST_COUNTED_HAN = 12;

const handOf = ({ input }: WinResult): string =>
  formatTiles(winningHandTiles(input).sort(compareCodes));

/** Random winning hands below Yakuman, made into a card as soon as one is suitable. */
const fromRandomWin = (
  rng: Rng,
  toCard: (win: Win) => Omit<QuestionCard, 'topic'> | null,
): QuestionCard =>
  tryUntilFound(() => {
    const input = randomWin(rng, 4);
    const result = input && scoreWin(input);
    if (!result || result.yakuman > 0 || result.han > MOST_COUNTED_HAN) return null;
    const card = toCard({ result, explanation: explainWin(result) });
    return card && { topic: handOf(result), ...card };
  });

const toYakuOption = (id: TermId) => ({ label: fullName(id) });

const isYakuman = (id: TermId): boolean => yakuEntry(id)?.closedHan === undefined;
const isWorth = (id: TermId, least: number, most: number): boolean => {
  const han = yakuEntry(id)?.closedHan;
  return han !== undefined && han >= least && han <= most;
};

/** Yaku that are easily mistaken for each other. */
const LOOK_ALIKES: HandYaku[][] = [
  ['sanshoku', 'ittsuu', 'iipeikou', 'sanshoku-doukou'],
  ['pinfu', 'iipeikou', 'ryanpeikou', 'chiitoitsu'],
  ['chanta', 'junchan', 'honroutou', 'tanyao', 'chinroutou'],
  ['toitoi', 'sanankou', 'sankantsu', 'suuankou', 'suuankou-tanki', 'suukantsu'],
  ['honitsu', 'chinitsu', 'chuuren', 'junsei-chuuren', 'ryuuiisou'],
  ['shousangen', 'daisangen', 'yakuhai'],
  ['shousuushii', 'daisuushii', 'tsuuiisou'],
  ['kokushi', 'kokushi-13', 'honroutou', 'chiitoitsu'],
];

/** Weaker yaku that these contain; they would be unfair as wrong answers. */
const CONTAINED: Partial<Record<TermId, TermId[]>> = {
  chinitsu: ['honitsu'],
  junchan: ['chanta'],
  ryanpeikou: ['iipeikou', 'chiitoitsu'],
  honroutou: ['chanta'],
  shousangen: ['yakuhai'],
  daisangen: ['yakuhai'],
  suuankou: ['sanankou', 'toitoi', 'sankantsu'],
  'suuankou-tanki': ['suuankou', 'sanankou', 'toitoi', 'sankantsu'],
  suukantsu: ['sankantsu', 'sanankou', 'toitoi'],
  chinroutou: ['honroutou', 'junchan', 'chanta'],
  ryuuiisou: ['honitsu', 'chinitsu'],
  chuuren: ['honitsu', 'chinitsu'],
  'junsei-chuuren': ['chuuren', 'honitsu', 'chinitsu'],
  kokushi: ['honroutou'],
  'kokushi-13': ['kokushi', 'honroutou'],
};

/** Look-alikes first, then anything else this hand certainly does not have. */
function wrongYaku(rng: Rng, right: HandYaku, { input }: WinResult): TermId[] {
  const present = scoreReadings(input).flatMap(yakuIn);
  const unfair = [...present, ...present.flatMap((id) => CONTAINED[id] ?? [])];
  const similar = LOOK_ALIKES.filter((group) => group.includes(right)).flat();
  const others = handYaku.filter((id) => isYakuman(id) === isYakuman(right));
  return [...shuffle(rng, similar), ...shuffle(rng, others)].filter((id) => !unfair.includes(id));
}

const YAKUMAN_CARDS = 0.25;

/** These always bring a second yaku along. */
const NEVER_ALONE: HandYaku[] = ['honroutou', 'shousangen'];

function pickYaku(rng: Rng, isHard: boolean): HandYaku {
  if (isHard && rng() < YAKUMAN_CARDS) return pick(rng, handYaku.filter(isYakuman));
  return pick(
    rng,
    handYaku.filter((id) =>
      isHard ? isWorth(id, 2, 6) : isWorth(id, 1, 2) && !NEVER_ALONE.includes(id),
    ),
  );
}

const namesOf = (ids: TermId[], language: Language): string =>
  ids.map((id) => fullName(id)[language]).join(', ');

function whyNotThisYaku(id: TermId, { input }: WinResult): Text {
  const { summary, closedOnly } = yakuEntry(id)!;
  const name = fullName(id);
  if (closedOnly && input.melds.some(({ kind }) => kind !== 'ankan')) {
    return {
      en: `${name.en} needs a closed hand, but this hand is open.`,
      de: `${name.de} verlangt eine geschlossene Hand, diese Hand ist aber offen.`,
    };
  }
  return {
    en: `${name.en}: ${summary.en} This hand doesn’t match that pattern.`,
    de: `${name.de}: ${summary.de} Diese Hand entspricht dem Muster nicht.`,
  };
}

const makeRecognitionCard: CardMaker = (rng, isHard) => {
  const right = pickYaku(rng, isHard);
  return tryUntilFound(() => {
    const { result, others, isWorthMore } = dealHandWith(rng, right, isHard ? 2 : 1);
    const answers = withWrongAnswers<TermId>(right, wrongYaku(rng, right, result));
    if (!answers) return null;
    const { summary } = yakuEntry(right)!;
    const name = fullName(right);
    return {
      topic: right,
      question: isWorthMore
        ? {
            en: 'Which yaku in this hand is worth the most?',
            de: 'Welcher Yaku in dieser Hand ist am meisten wert?',
          }
        : { en: 'Which yaku does this hand have?', de: 'Welchen Yaku hat diese Hand?' },
      win: result,
      options: toAnswers(answers, toYakuOption, (id) => whyNotThisYaku(id, result)),
      why:
        others.length > 0
          ? {
              en: `${name.en}: ${summary.en} This hand also has ${namesOf(others, 'en')}.`,
              de: `${name.de}: ${summary.de} Außerdem hat die Hand ${namesOf(others, 'de')}.`,
            }
          : { en: `${name.en}: ${summary.en}`, de: `${name.de}: ${summary.de}` },
    };
  });
};

const countedYaku = yakuEntries.filter(({ tab }) => tab === '1' || tab === '2' || tab === '3-6');

const makeOpenHandCard: CardMaker = (rng) => {
  const idsWhere = (closedOnly: boolean) =>
    shuffle(
      rng,
      countedYaku.filter((entry) => Boolean(entry.closedOnly) === closedOnly),
    ).map(({ id }) => id);
  const [right] = idsWhere(false);
  const { closedHan, openHan } = yakuEntry(right!)!;
  const name = fullName(right!);
  const answers = withWrongAnswers(right!, idsWhere(true))!;
  return {
    topic: right!,
    question: {
      en: 'Which yaku still counts after Pon or Chi?',
      de: 'Welcher Yaku zählt auch nach Pon oder Chi?',
    },
    options: toAnswers(answers, toYakuOption, (id) => ({
      en: `${fullName(id).en} only counts with a closed hand.`,
      de: `${fullName(id).de} zählt nur mit einer geschlossenen Hand.`,
    })),
    why:
      openHan === closedHan
        ? {
            en: `${name.en} gives you ${openHan} han, whether your hand is open or closed.`,
            de: `${name.de} bringt dir ${openHan} Han, egal ob deine Hand offen oder geschlossen ist.`,
          }
        : {
            en: `${name.en} also counts with an open hand, but gives you ${openHan} han instead of ${closedHan}.`,
            de: `${name.de} zählt auch mit offener Hand, bringt dann aber ${openHan} statt ${closedHan} Han.`,
          },
  };
};

export const makeYakuCard: CardMaker = (rng, isHard, kinds) =>
  (rng() < 0.75 ? makeRecognitionCard : makeOpenHandCard)(rng, isHard, kinds);

const EASY_HAN = 4;

/** Says how far a wrong amount is off. */
function offBy(difference: number, inUnit: (count: number) => Text): Text {
  const amount = inUnit(Math.abs(difference));
  return difference > 0
    ? {
        en: `Your answer is ${amount.en} too high.`,
        de: `Deine Antwort liegt um ${amount.de} zu hoch.`,
      }
    : {
        en: `Your answer is ${amount.en} too low.`,
        de: `Deine Antwort liegt um ${amount.de} zu niedrig.`,
      };
}

const addedUp = ({ steps }: Explanation, language: Language): string =>
  steps.map(({ term, han }) => `${leadingName(terms[term])[language]} ${han}`).join(' + ');

export const makeHanCard: CardMaker = (rng, isHard) =>
  fromRandomWin(rng, ({ result, explanation }) => {
    const { han } = result;
    if (!isHard && han > EASY_HAN) return null;
    const bonus = explanation.steps
      .filter(({ isYaku }) => !isYaku)
      .reduce((sum, step) => sum + step.han, 0);
    const wrong = [han - bonus, ...shuffle(rng, [han + 1, han - 1]), han + 2];
    const answers = withWrongAnswers(
      han,
      wrong.filter((value) => value > 0),
    )!;
    return {
      question: { en: 'How many han does this hand have?', de: 'Wie viele Han hat diese Hand?' },
      win: result,
      options: toAnswers(
        answers,
        (value) => ({ label: inHan(value) }),
        (value) =>
          bonus > 0 && value === han - bonus
            ? {
                en: `Your answer only counts the yaku. The bonus tiles add ${bonus} han.`,
                de: `Deine Antwort zählt nur die Yaku. Die Bonus-Steine bringen noch ${bonus} Han dazu.`,
              }
            : offBy(value - han, inHan),
      ),
      why: inBothLanguages(
        (language) => `${addedUp(explanation, language)} = ${inHan(han)[language]}`,
      ),
    };
  });

const LOWEST_FU = 20;
const EASY_FU = 40;
const SEVEN_PAIRS_FU = 25;

const withNothingAdded = (fu: number): Text =>
  fu === SEVEN_PAIRS_FU
    ? {
        en: `Seven pairs are always worth ${fu} fu, and nothing is added.`,
        de: `Sieben Paare sind immer ${fu} Fu wert, und nichts kommt hinzu.`,
      }
    : {
        en: `Every hand starts at ${fu} fu, and nothing in this hand adds more.`,
        de: `Jede Hand beginnt bei ${fu} Fu, und bei dieser Hand kommt nichts hinzu.`,
      };

export const makeFuCard: CardMaker = (rng, isHard) =>
  fromRandomWin(rng, ({ result, explanation }) => {
    const { fu } = result;
    const { rawFu, fuChips, fuRounding } = explanation;
    if (!isHard && fu > EASY_FU) return null;
    const wrong = [rawFu, ...shuffle(rng, [fu + 10, fu - 10]), fu + 20].filter(
      (value) => value >= LOWEST_FU,
    );
    const hasOnlyBase = fuChips.length === 1;
    const sum = hasOnlyBase
      ? `${rawFu}`
      : `${fuChips.map((chip) => chip.fu).join(' + ')} = ${rawFu}`;
    const fuReasons: Record<Explanation['fuRounding'], Text> = {
      exact: hasOnlyBase ? withNothingAdded(fu) : inFu(sum),
      up: fill(ui.fuRounded, { raw: sum, fu }),
      'open-minimum': fill(ui.fuOpenMinimum, { raw: sum, fu }),
    };
    const whyNotRaw: Record<Explanation['fuRounding'], Text> = {
      exact: offBy(rawFu - fu, inFu),
      up: {
        en: `${rawFu} fu is the sum, but fu are always rounded up to the next ten.`,
        de: `${rawFu} Fu ist die Summe, Fu werden aber immer auf den nächsten Zehner aufgerundet.`,
      },
      'open-minimum': {
        en: `${rawFu} fu is the sum, but an open hand counts as at least ${fu} fu.`,
        de: `${rawFu} Fu ist die Summe, eine offene Hand zählt aber mindestens ${fu} Fu.`,
      },
    };
    return {
      question: { en: 'How much fu does this hand have?', de: 'Wie viele Fu hat diese Hand?' },
      win: result,
      options: toAnswers(
        withWrongAnswers(fu, wrong)!,
        (value) => ({ label: inFu(value) }),
        (value) => (value === rawFu ? whyNotRaw[fuRounding] : offBy(value - fu, inFu)),
      ),
      why: fuReasons[fuRounding],
    };
  });

const numberIn = (value: number, language: Language): string => value.toLocaleString(language);

function paymentText(payment: Payment): Text {
  if (payment.by === 'ron') {
    return inBothLanguages((language) => numberIn(payment.total, language));
  }
  const { fromDealer, fromOther } = payment;
  if (fromDealer === 0) {
    return {
      en: `${numberIn(fromOther, 'en')} from each player`,
      de: `${numberIn(fromOther, 'de')} von jedem Spieler`,
    };
  }
  return {
    en: `${numberIn(fromOther, 'en')} from each non-dealer, ${numberIn(fromDealer, 'en')} from the dealer`,
    de: `${numberIn(fromOther, 'de')} von jedem Nichtgeber, ${numberIn(fromDealer, 'de')} vom Geber`,
  };
}

const DEALER = 0;

export const makeScoreCard: CardMaker = (rng, isHard) =>
  fromRandomWin(rng, ({ result }) => {
    const { han, fu, limit, input } = result;
    if (!isHard && (han > EASY_HAN || fu > EASY_FU)) return null;
    const isDealer = input.seatWind === DEALER;
    const worth = (countedHan: number, dealer = isDealer): Text =>
      paymentText(paymentFor(basicPoints(countedHan, fu).basic, { by: input.by, dealer }, 4));
    const right = worth(han);
    const withOtherHan = (count: number) => ({
      label: worth(count),
      whyNot: {
        en: `Your answer is what a hand with ${inHan(count).en} would be worth.`,
        de: `So viel wäre eine Hand mit ${inHan(count).de} wert.`,
      },
    });
    const asOtherRole = {
      label: worth(han, !isDealer),
      whyNot: isDealer
        ? {
            en: 'Your answer is what a non-dealer would get, but you’re the dealer.',
            de: 'So viel bekäme ein Nichtgeber, du bist aber der Geber.',
          }
        : {
            en: 'Your answer is what the dealer would get, but you’re not the dealer.',
            de: 'So viel bekäme der Geber, du bist aber nicht der Geber.',
          },
    };
    const wrong = [
      ...shuffle(rng, [withOtherHan(han + 1), withOtherHan(Math.max(1, han - 1)), asOtherRole]),
      withOtherHan(han + 2),
    ];
    const answers = withWrongAnswers(
      right.en,
      wrong.map(({ label }) => label.en),
    );
    if (!answers) return null;
    const mistakeOf = (answer: string) => wrong.find(({ label }) => label.en === answer)!;
    return {
      question: {
        en: 'How many points do you get for this hand?',
        de: 'Wie viele Punkte bekommst du für diese Hand?',
      },
      win: result,
      options: toAnswers(
        answers,
        (answer) => ({ label: answer === right.en ? right : mistakeOf(answer).label }),
        (answer) => mistakeOf(answer).whyNot,
      ),
      why: inBothLanguages((language) => {
        const role = (isDealer ? ui.dealer : ui.nonDealer)[language];
        const size = limit ? `${limitNames[limit][language]}, ` : '';
        return `${inHan(han)[language]}, ${inFu(fu)[language]}, ${role}, ${input.by === 'ron' ? 'Ron' : 'Tsumo'}: ${size}${right[language]}`;
      }),
    };
  });
