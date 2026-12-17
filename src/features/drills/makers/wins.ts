import { fill } from '../../../content/fill';
import { limitNames } from '../../../content/limitNames';
import { leadingName, terms, type TermId } from '../../../content/terms';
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
  mapOptions,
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

function fullName(id: TermId, language: Language): string {
  const name = leadingName(terms[id])[language];
  const otherName = [terms[id].jp, terms[id].en].find((other) => other && other !== name);
  return otherName ? `${name} (${otherName})` : name;
}

const toYakuOption = (id: TermId) => ({
  label: inBothLanguages((language) => fullName(id, language)),
});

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

const nameOf = (id: TermId, language: Language): string => leadingName(terms[id])[language];

const namesOf = (ids: TermId[], language: Language): string =>
  ids.map((id) => nameOf(id, language)).join(', ');

const makeRecognitionCard: CardMaker = (rng, isHard) => {
  const right = pickYaku(rng, isHard);
  return tryUntilFound(() => {
    const { result, others, isWorthMore } = dealHandWith(rng, right, isHard ? 2 : 1);
    const answers = withWrongAnswers<TermId>(right, wrongYaku(rng, right, result));
    if (!answers) return null;
    const { summary } = yakuEntry(right)!;
    return {
      topic: right,
      question: isWorthMore
        ? {
            en: 'Which yaku in this hand is worth the most?',
            de: 'Welcher Yaku in dieser Hand ist am meisten wert?',
          }
        : { en: 'Which yaku does this hand have?', de: 'Welchen Yaku hat diese Hand?' },
      win: result,
      options: mapOptions(answers, toYakuOption),
      why:
        others.length > 0
          ? {
              en: `${summary.en} This hand also has ${namesOf(others, 'en')}.`,
              de: `${summary.de} Außerdem hat die Hand ${namesOf(others, 'de')}.`,
            }
          : summary,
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
  const answers = withWrongAnswers(right!, idsWhere(true))!;
  return {
    topic: right!,
    question: {
      en: 'Which yaku still counts after Pon or Chi?',
      de: 'Welcher Yaku zählt auch nach Pon oder Chi?',
    },
    options: mapOptions(answers, toYakuOption),
    why:
      openHan === closedHan
        ? {
            en: `${nameOf(right!, 'en')} gives you ${openHan} han, open or closed. The others need a closed hand.`,
            de: `${nameOf(right!, 'de')} bringt dir ${openHan} Han, offen oder geschlossen. Die anderen brauchen eine geschlossene Hand.`,
          }
        : {
            en: `${nameOf(right!, 'en')} goes down from ${closedHan} to ${openHan} han if your hand is open. The others need a closed hand.`,
            de: `${nameOf(right!, 'de')} bringt offen nur ${openHan} statt ${closedHan} Han. Die anderen brauchen eine geschlossene Hand.`,
          },
  };
};

export const makeYakuCard: CardMaker = (rng, isHard, kinds) =>
  (rng() < 0.75 ? makeRecognitionCard : makeOpenHandCard)(rng, isHard, kinds);

const EASY_HAN = 4;

const addedUp = ({ steps }: Explanation, language: Language): string =>
  steps.map(({ term, han }) => `${nameOf(term, language)} ${han}`).join(' + ');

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
      question: { en: 'How many han?', de: 'Wie viele Han?' },
      win: result,
      options: mapOptions(answers, (value) => ({ label: inHan(value) })),
      why: inBothLanguages(
        (language) => `${addedUp(explanation, language)} = ${inHan(han)[language]}`,
      ),
    };
  });

const LOWEST_FU = 20;
const EASY_FU = 40;

export const makeFuCard: CardMaker = (rng, isHard) =>
  fromRandomWin(rng, ({ result, explanation }) => {
    const { fu } = result;
    const { rawFu, fuChips, fuRounding } = explanation;
    if (!isHard && fu > EASY_FU) return null;
    const wrong = [rawFu, ...shuffle(rng, [fu + 10, fu - 10]), fu + 20].filter(
      (value) => value >= LOWEST_FU,
    );
    const sum = `${fuChips.map((chip) => chip.fu).join(' + ')} = ${rawFu}`;
    const fuReasons: Record<Explanation['fuRounding'], Text> = {
      exact: inFu(sum),
      up: fill(ui.fuRounded, { raw: sum, fu }),
      'open-minimum': fill(ui.fuOpenMinimum, { raw: sum, fu }),
    };
    return {
      question: { en: 'How much fu?', de: 'Wie viel Fu?' },
      win: result,
      options: mapOptions(withWrongAnswers(fu, wrong)!, (value) => ({
        label: inFu(value),
      })),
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
      en: `${numberIn(fromOther, 'en')} from each`,
      de: `${numberIn(fromOther, 'de')} von jedem`,
    };
  }
  return inBothLanguages(
    (language) => `${numberIn(fromOther, language)} / ${numberIn(fromDealer, language)}`,
  );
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
    const wrong = shuffle(rng, [
      worth(han + 1),
      worth(Math.max(1, han - 1)),
      worth(han, !isDealer),
    ]);
    const texts = [right, ...wrong, worth(han + 2)];
    const answers = withWrongAnswers(
      right.en,
      texts.map(({ en }) => en),
    );
    if (!answers) return null;
    return {
      question: { en: 'How many points?', de: 'Wie viele Punkte?' },
      win: result,
      options: mapOptions(answers, (answer) => ({
        label: texts.find(({ en }) => en === answer)!,
      })),
      why: inBothLanguages((language) => {
        const role = (isDealer ? ui.dealer : ui.nonDealer)[language];
        const size = limit ? `${limitNames[limit][language]}, ` : '';
        return `${inHan(han)[language]}, ${inFu(fu)[language]}, ${role}, ${input.by === 'ron' ? 'Ron' : 'Tsumo'}: ${size}${right[language]}`;
      }),
    };
  });
