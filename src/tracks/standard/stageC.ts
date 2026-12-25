import { fullName } from '../../content/terms';
import type { Stage } from '../types';

const menzenTsumo = fullName('menzen-tsumo');
const pinfu = fullName('pinfu');

export const stageC: Stage = {
  id: 'c',
  title: { en: 'Yaku: what you need to win', de: 'Yaku: Was du zum Gewinnen brauchst' },
  goal: {
    en: 'A finished hand isn’t enough to win. It also has to match one of these patterns.',
    de: 'Eine vollständige Hand allein genügt nicht. Zum Gewinnen muss sie außerdem ein festgelegtes Muster enthalten.',
  },
  lessons: [
    {
      id: 'no-yaku',
      title: { en: 'Why you need a yaku', de: 'Warum du einen Yaku brauchst' },
      teaches: ['needs-yaku'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Four groups and a pair aren’t enough to win. Your hand also has to match at least one fixed pattern, called a [[yaku]].',
            de: 'Vier Gruppen und ein Paar genügen noch nicht. Für einen Sieg muss deine Hand mindestens ein festgelegtes Muster enthalten, einen [[yaku]].',
          },
        },
        {
          type: 'say',
          text: {
            en: 'One of these patterns is [[tanyao]]. This hand matches it, because it only uses tiles from 2 to 8.',
            de: 'Eines dieser Muster ist [[tanyao]]. Diese Hand erfüllt es, weil sie nur Steine von 2 bis 8 enthält.',
          },
          tiles: ['234m|55p|567p|345s|678s'],
        },
        {
          type: 'say',
          text: {
            en: 'Every yaku is worth some [[han]]. The more han you have, the more points you get.',
            de: 'Jeder Yaku ist eine bestimmte Anzahl [[han]] wert. Je mehr Han du hast, desto mehr Punkte bekommst du.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Your hand is complete but has no yaku. What happens?',
            de: 'Deine Hand ist vollständig, enthält aber keinen Yaku. Was bedeutet das?',
          },
          options: [
            { label: { en: 'You can’t win with it', de: 'Du kannst damit nicht gewinnen' } },
            {
              label: {
                en: 'You win, but only get a few points',
                de: 'Du gewinnst, bekommst aber nur wenige Punkte',
              },
              whyNot: {
                en: 'You don’t win at all. Without a yaku, a complete hand isn’t worth any points.',
                de: 'Du gewinnst überhaupt nicht. Ohne Yaku ist auch eine vollständige Hand nichts wert.',
              },
            },
            {
              label: { en: 'You draw two tiles', de: 'Du ziehst zwei Steine' },
              whyNot: {
                en: 'You never draw two tiles. Your turn goes on as usual, and you have to discard.',
                de: 'Zwei Steine ziehst du nie. Dein Zug geht normal weiter, und du musst abwerfen.',
              },
            },
          ],
          why: {
            en: 'You’re only allowed to win if your hand has at least one yaku.',
            de: 'Gewinnen darfst du nur, wenn deine Hand mindestens einen Yaku enthält.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'The best yaku to start with is [[riichi]]. It goes with almost any hand, and you’ll learn it next.',
            de: 'Für den Einstieg eignet sich [[riichi]] am besten, denn dieser Yaku ist fast immer möglich. Du lernst ihn als Nächstes.',
          },
        },
      ],
    },
    {
      id: 'riichi',
      title: fullName('riichi'),
      teaches: ['riichi'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'So far you’ve drawn every tile yourself. That’s called a [[closed-hand|closed hand]].',
            de: 'Bisher hast du jeden Stein selbst gezogen. Eine solche Hand heißt [[closed-hand|geschlossen]].',
          },
        },
        {
          type: 'say',
          text: {
            en: 'If your hand is closed and only one tile is missing, you can declare [[riichi]]. That gives you a yaku.',
            de: 'Fehlt deiner geschlossenen Hand nur noch ein Stein, darfst du [[riichi]] ansagen. Damit hast du einen Yaku.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'You declare it on your turn, when your discard leaves you in [[tenpai]]. Press Riichi first, then throw the tile.',
            de: 'Du sagst Riichi in deinem Zug an, wenn du nach dem Abwurf in [[tenpai]] bist. Drücke zuerst Riichi und wirf dann den Stein ab.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'It costs 1,000 points, and you can’t change your hand any more. You discard whatever you draw, unless you win with it.',
            de: 'Die Ansage kostet 1.000 Punkte, und deine Hand steht damit fest. Danach wirfst du jeden gezogenen Stein ab, der sie nicht vollendet.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Play until only one tile is missing. Then press Riichi and discard.',
            de: 'Spiele, bis dir nur noch ein Stein fehlt. Drücke dann Riichi und wirf einen Stein ab.',
          },
          setup: { size: 14, hand: '123m456p79s34s22z9p', firstDraws: '8s', goal: 'riichi' },
          explainWin: true,
        },
      ],
    },
    {
      id: 'pinfu',
      title: {
        en: `${menzenTsumo.en} and ${pinfu.en}`,
        de: `${menzenTsumo.de} und ${pinfu.de}`,
      },
      teaches: ['pinfu'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'If your hand is closed and you draw the last tile yourself, you get [[menzen-tsumo]]. It’s worth 1 han.',
            de: 'Ziehst du bei geschlossener Hand auch den letzten Stein selbst, erhältst du [[menzen-tsumo]]. Dieser Yaku ist 1 Han wert.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'For [[pinfu]] you need a closed hand with four sequences, and a two-sided wait at the end.',
            de: '[[pinfu]] braucht eine geschlossene Hand mit vier Sequenzen. Zum Schluss musst du auf beiden Seiten eines Blocks warten.',
          },
          tiles: ['123m|456p|789p|22s|67s'],
        },
        {
          type: 'say',
          text: {
            en: 'The pair can’t be dragons, and some winds don’t work either. With a pair of numbers you’re always safe.',
            de: 'Das Paar darf nicht aus Drachen bestehen, und auch manche Winde sind ausgeschlossen. Ein Paar aus Zahlen ist immer erlaubt.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Which hand could be [[pinfu]]?',
            de: 'Aus welcher Hand kann [[pinfu]] werden?',
          },
          options: [
            { tiles: '12399m456p34678s' },
            {
              tiles: '12399m456p34888s',
              whyNot: {
                en: '{888s} is a triplet, but Pinfu only allows sequences.',
                de: '{888s} ist ein Drilling, Pinfu erlaubt aber nur Sequenzen.',
              },
            },
            {
              tiles: '123m456p34678s77z',
              whyNot: {
                en: 'The pair is {77z}, and dragons don’t work for Pinfu.',
                de: 'Das Paar ist {77z}, und Drachen sind bei Pinfu nicht erlaubt.',
              },
            },
          ],
          why: {
            en: 'It only has sequences, the pair is {99m}, and {34s} is open on both sides.',
            de: 'Sie enthält nur Sequenzen, das Paar ist {99m}, und {34s} ist nach beiden Seiten offen.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Build only sequences and declare Riichi. That way you get several yaku at once.',
            de: 'Bilde vier Sequenzen und ein Paar und sage Riichi an. So erhältst du mehrere Yaku auf einmal.',
          },
          setup: {
            size: 14,
            hand: '234m567m34p678s5s1z',
            firstDraws: '5s9m5p',
            riichiAllowed: true,
          },
          explainWin: true,
        },
      ],
    },
    {
      id: 'tanyao',
      title: fullName('tanyao'),
      teaches: ['tanyao'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'For [[tanyao]] your hand can only have numbers from 2 to 8. No 1, no 9 and no honors.',
            de: 'Für [[tanyao]] darf deine Hand nur Zahlen von 2 bis 8 enthalten. Endsteine und Ehrensteine sind ausgeschlossen.',
          },
          tiles: ['234m|678m|345p|88p|666s'],
        },
        {
          type: 'pick',
          text: { en: 'Which hand is [[tanyao]]?', de: 'Welche Hand erfüllt [[tanyao]]?' },
          options: [
            { tiles: '345m22p678p444s' },
            {
              tiles: '345m22p789p444s',
              whyNot: {
                en: 'There’s a {9p} in it, and a single terminal is enough to lose Tanyao.',
                de: 'Sie enthält {9p}, und schon ein einziger Endstein schließt Tanyao aus.',
              },
            },
            {
              tiles: '345m678p444s22z',
              whyNot: {
                en: 'The pair is {22z}, and honors aren’t allowed.',
                de: 'Das Paar ist {22z}, und Ehrensteine sind nicht erlaubt.',
              },
            },
          ],
          why: {
            en: 'Every tile in it is a number from 2 to 8.',
            de: 'Alle ihre Steine sind Zahlen von 2 bis 8.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Win with [[tanyao]]. Throw away every 1, 9 and honor.',
            de: 'Gewinne mit [[tanyao]]. Wirf dazu jede 1, jede 9 und jeden Ehrenstein ab.',
          },
          setup: { size: 14, draws: 'simples', hand: '19m1p34567p678s7z', goal: 'tanyao' },
          explainWin: true,
        },
      ],
    },
    {
      id: 'yakuhai',
      title: fullName('yakuhai'),
      teaches: ['yakuhai'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'A triplet of any dragon is already a yaku. It’s called [[yakuhai]].',
            de: 'Ein Drilling aus Drachen ist bereits ein Yaku. Er heißt [[yakuhai]].',
          },
          tiles: ['555z|666z|777z'],
        },
        {
          type: 'say',
          text: {
            en: 'It works with winds too, but only with [[seat-wind|your own]] and with the wind of the [[prevailing-wind|round]].',
            de: 'Bei den Winden zählen nur zwei: dein eigener, der [[seat-wind|Platzwind]], und der Wind der Runde, der [[prevailing-wind|Rundenwind]].',
          },
          tiles: ['111z'],
        },
        {
          type: 'pick',
          text: {
            en: 'You are South, and it’s the East round. Which triplet isn’t a yaku?',
            de: 'Du bist Süd, und es läuft die Ostrunde. Welcher Drilling ist kein Yaku?',
          },
          options: [
            { tiles: '444z' },
            {
              tiles: '222z',
              whyNot: {
                en: '{222z} counts, because South is your own wind.',
                de: '{222z} zählt, denn Süd ist dein Platzwind.',
              },
            },
            {
              tiles: '111z',
              whyNot: {
                en: '{111z} counts, because East is the wind of the round.',
                de: '{111z} zählt, denn Ost ist der Rundenwind.',
              },
            },
          ],
          why: {
            en: 'North isn’t your wind, and it isn’t the wind of the round either.',
            de: 'Nord ist weder dein Platzwind noch der Rundenwind.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'You already have two Green Dragons. Keep them and win with them.',
            de: 'Du hast bereits zwei grüne Drachen. Behalte sie und gewinne mit ihnen.',
          },
          setup: {
            size: 14,
            hand: '1123m45p789p68s66z',
            firstDraws: '3z6z',
            goal: 'yakuhai',
          },
          explainWin: true,
        },
      ],
    },
  ],
};
