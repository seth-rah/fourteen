import { limitNames } from '../../../content/limitNames';
import { shortTermName, terms, type TermId } from '../../../content/terms';
import type { Language, Text } from '../../../content/types';
import { yakuEntries, yakuEntry } from '../../../content/yaku';
import { basicPoints, paymentFor, type Payment } from '../../../engine/points';
import { randomWin } from '../../../engine/randomWins';
import { pick, shuffle, type Rng } from '../../../engine/rng';
import { scoreReadings, scoreWin, type WinResult } from '../../../engine/score';
import { explainWin, type Explanation } from '../../../explain/explainWin';
import {
  inBothLanguages,
  mapOptions,
  sameInBoth,
  tryUntilFound,
  withWrongAnswers,
  type QuestionCard,
  type CardMaker,
} from '../card';

interface Win {
  result: WinResult;
  explanation: Explanation;
}

const MOST_COUNTED_HAN = 12;

/** Random winning hands below Yakuman, made into a card as soon as one is suitable. */
const fromRandomWin = (rng: Rng, toCard: (win: Win) => QuestionCard | null): QuestionCard =>
  tryUntilFound(() => {
    const input = randomWin(rng, 4);
    const result = input && scoreWin(input);
    if (!result || result.yakuman > 0 || result.han > MOST_COUNTED_HAN) return null;
    return toCard({ result, explanation: explainWin(result) });
  });

const fullName = (id: TermId): string => {
  const { jp, en } = terms[id];
  return jp && jp !== en ? `${jp} (${en})` : en;
};

/** These depend on how the hand was won, not on its tiles. */
const SITUATIONAL: TermId[] = [
  'riichi',
  'double-riichi',
  'ippatsu',
  'menzen-tsumo',
  'haitei',
  'houtei',
  'rinshan',
  'chankan',
];

/** Weaker yaku that these contain; they would be unfair as wrong answers. */
const CONTAINED: Partial<Record<TermId, TermId[]>> = {
  chinitsu: ['honitsu'],
  junchan: ['chanta'],
  ryanpeikou: ['iipeikou', 'chiitoitsu'],
  honroutou: ['chanta'],
};

const countedYaku = yakuEntries.filter(({ tab }) => tab === '1' || tab === '2' || tab === '3-6');
const shapeYaku = countedYaku.map(({ id }) => id).filter((id) => !SITUATIONAL.includes(id));

const toYakuOption = (id: TermId) => ({ label: sameInBoth(fullName(id)) });

const makeRecognitionCard: CardMaker = (rng, isHard) =>
  fromRandomWin(rng, ({ result, explanation }) => {
    const present = explanation.steps.map(({ term }) => term);
    const candidates = present.filter(
      (id) => shapeYaku.includes(id) && (isHard || yakuEntry(id)?.tab === '1'),
    );
    if (candidates.length === 0) return null;
    const right = pick(rng, candidates);
    const arguable = scoreReadings(result.input).flatMap((reading) =>
      explainWin(reading).steps.map(({ term }) => term),
    );
    const unfair = [...arguable, ...arguable.flatMap((id) => CONTAINED[id] ?? [])];
    const wrong = shuffle(rng, shapeYaku).filter((id) => !unfair.includes(id));
    const answers = withWrongAnswers(right, wrong);
    if (!answers) return null;
    return {
      question: { en: 'Which yaku does this hand have?', de: 'Welchen Yaku hat diese Hand?' },
      win: result,
      options: mapOptions(answers, toYakuOption),
      why: yakuEntry(right)!.summary,
    };
  });

const makeOpenHandCard: CardMaker = (rng) => {
  const idsWhere = (closedOnly: boolean) =>
    shuffle(
      rng,
      countedYaku.filter((entry) => Boolean(entry.closedOnly) === closedOnly),
    ).map(({ id }) => id);
  const [right] = idsWhere(false);
  const { closedHan, openHan } = yakuEntry(right!)!;
  const answers = withWrongAnswers(right!, idsWhere(true))!;
  const name = shortTermName(terms[right!]);
  return {
    question: {
      en: 'Which yaku still counts after Pon or Chi?',
      de: 'Welcher Yaku zählt auch nach Pon oder Chi?',
    },
    options: mapOptions(answers, toYakuOption),
    why:
      openHan === closedHan
        ? {
            en: `${name} gives ${openHan} han, open or closed. The others need a closed hand.`,
            de: `${name} bringt ${openHan} Han, offen oder geschlossen. Die anderen brauchen eine geschlossene Hand.`,
          }
        : {
            en: `${name} drops from ${closedHan} to ${openHan} han when open. The others need a closed hand.`,
            de: `${name} fällt offen von ${closedHan} auf ${openHan} Han. Die anderen brauchen eine geschlossene Hand.`,
          },
  };
};

export const makeYakuCard: CardMaker = (rng, isHard) =>
  (rng() < 0.75 ? makeRecognitionCard : makeOpenHandCard)(rng, isHard);

const EASY_HAN = 4;

const addedUp = ({ steps }: Explanation): string =>
  steps.map(({ term, han }) => `${shortTermName(terms[term])} ${han}`).join(' + ');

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
      options: mapOptions(answers, (value) => ({ label: sameInBoth(`${value} han`) })),
      why: sameInBoth(`${addedUp(explanation)} = ${han} han`),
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
      exact: sameInBoth(sum),
      up: { en: `${sum}, rounded up to ${fu}`, de: `${sum}, aufgerundet auf ${fu}` },
      'open-minimum': {
        en: `${sum}, but an open hand counts as at least ${fu}`,
        de: `${sum}, aber eine offene Hand zählt mindestens ${fu}`,
      },
    };
    return {
      question: { en: 'How much fu?', de: 'Wie viel Fu?' },
      win: result,
      options: mapOptions(withWrongAnswers(fu, wrong)!, (value) => ({
        label: sameInBoth(`${value} fu`),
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
    const given = `${han} han, ${fu} fu`;
    return {
      question: isHard
        ? { en: 'How many points?', de: 'Wie viele Punkte?' }
        : { en: `${given}. How many points?`, de: `${given}. Wie viele Punkte?` },
      win: result,
      options: mapOptions(answers, (answer) => ({
        label: texts.find(({ en }) => en === answer)!,
      })),
      why: inBothLanguages((language) => {
        const role = isDealer ? 'Dealer' : language === 'en' ? 'Non-dealer' : 'Kein Dealer';
        const size = limit ? `${limitNames[limit]}, ` : '';
        return `${given}, ${role}, ${input.by === 'ron' ? 'Ron' : 'Tsumo'}: ${size}${right[language]}`;
      }),
    };
  });
