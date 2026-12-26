import { fullName } from '../../content/terms';
import type { Stage } from '../types';

const menzenTsumo = fullName('menzen-tsumo');
const pinfu = fullName('pinfu');

export const stageC: Stage = {
  id: 'c',
  title: { en: 'Yaku: what you need to win', de: 'Yaku: Was du zum Gewinnen brauchst' },
  goal: {
    en: 'A finished hand isn’t enough to win. The hand also has to match a fixed pattern, called a yaku.',
    de: 'Eine vollständige Hand allein genügt nicht. Zum Gewinnen muss sie außerdem ein festgelegtes Muster enthalten, einen Yaku.',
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
            en: 'One of these patterns is [[tanyao]]. This hand matches the pattern, because it only uses tiles from 2 to 8.',
            de: 'Eines dieser Muster ist [[tanyao]]. Diese Hand erfüllt es, weil sie nur Steine von 2 bis 8 enthält.',
          },
          tiles: ['234m|55p|567p|345s|678s'],
        },
        {
          type: 'say',
          text: {
            en: 'Every yaku is worth a certain number of [[han]]. The more han your hand has, the more points you get for winning.',
            de: 'Jeder Yaku ist eine bestimmte Anzahl [[han]] wert. Je mehr Han deine Hand hat, desto mehr Punkte bekommst du für den Sieg.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Your hand is complete but has no yaku. What does that mean?',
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
            en: 'If your hand is closed and only one tile is missing, you can declare [[riichi]]. Riichi is a yaku.',
            de: 'Fehlt deiner geschlossenen Hand nur noch ein Stein, darfst du [[riichi]] ansagen. Riichi ist ein Yaku.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'You declare Riichi on your turn, when your discard leaves you in [[tenpai]]. Press Riichi first, then discard the tile.',
            de: 'Du sagst Riichi in deinem Zug an, wenn du nach dem Abwurf in [[tenpai]] bist. Drücke zuerst Riichi und wirf dann den Stein ab.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Riichi costs 1,000 points, and you can’t change your hand any more. You discard every tile you draw, unless it finishes your hand.',
            de: 'Riichi kostet 1.000 Punkte, und danach darfst du deine Hand nicht mehr ändern. Du wirfst jeden gezogenen Stein ab, der sie nicht vollendet.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Play until only one tile is missing. Then press Riichi and discard a tile.',
            de: 'Spiele, bis dir nur noch ein Stein fehlt. Drücke dann Riichi und wirf einen Stein ab.',
          },
          setup: { size: 14, hand: '1239m46p79s34s22z9p', firstDraws: '1p5p8s', goal: 'riichi' },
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
            en: 'For [[pinfu]] your hand has to be closed, and all four groups have to be sequences. Even a single triplet rules out Pinfu.',
            de: 'Für [[pinfu]] muss deine Hand geschlossen sein und vier Sequenzen enthalten. Schon ein einziger Drilling schließt Pinfu aus.',
          },
          tiles: ['123m|456p|789p|22s|678s'],
        },
        {
          type: 'say',
          text: {
            en: '[[pinfu]] doesn’t allow a pair of dragons, [[seat-wind|your own wind]] or the [[prevailing-wind|wind of the round]]. A pair of numbers always works.',
            de: 'Bei [[pinfu]] darf das Paar nicht aus Drachen, deinem [[seat-wind|Platzwind]] oder dem [[prevailing-wind|Rundenwind]] bestehen. Zahlen sind immer erlaubt.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'For [[pinfu]], your last unfinished block has to be open on both sides. With {67s}, both {5s} and {8s} finish your hand.',
            de: 'Für [[pinfu]] muss dein letzter unfertiger Block nach beiden Seiten offen sein. {67s} wird zum Beispiel mit {5s} oder {8s} fertig.',
          },
          tiles: ['123m|456p|789p|22s|67s'],
        },
        {
          type: 'say',
          text: {
            en: 'So [[pinfu]] needs a closed hand, four sequences, a pair, ideally of numbers, and a last block that is open on both sides.',
            de: '[[pinfu]] verlangt also: geschlossene Hand, nur Sequenzen, am besten ein Paar aus Zahlen, zuletzt ein beidseitig offener Block.',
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
            en: 'This hand only has sequences, the pair is {99m}, and {34s} is open on both sides.',
            de: 'Diese Hand enthält nur Sequenzen, das Paar ist {99m}, und {34s} ist nach beiden Seiten offen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'These hands have sequences and a pair of numbers, and each hand is missing one tile. Which hand can become [[pinfu]]?',
            de: 'Jeder dieser Hände aus Sequenzen und einem Paar fehlt noch ein Stein. Aus welcher Hand kann [[pinfu]] werden?',
          },
          options: [
            { tiles: '234567m789p1145s' },
            {
              tiles: '234567m789p1146s',
              whyNot: {
                en: '{46s} has a gap, so only {5s} finishes the hand. Pinfu needs a block that is open on both sides.',
                de: '{46s} hat eine Lücke, daher vollendet nur {5s} die Hand. Pinfu verlangt einen Block, der nach beiden Seiten offen ist.',
              },
            },
            {
              tiles: '234567m789p1255s',
              whyNot: {
                en: '{12s} is at the edge, so only {3s} finishes the hand. Pinfu needs a block that is open on both sides.',
                de: '{12s} liegt am Rand, daher vollendet nur {3s} die Hand. Pinfu verlangt einen Block, der nach beiden Seiten offen ist.',
              },
            },
          ],
          why: {
            en: '{45s} is open on both sides, so {3s} and {6s} both finish this hand.',
            de: '{45s} ist nach beiden Seiten offen, daher vollendet sowohl {3s} als auch {6s} diese Hand.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Build four sequences and a pair, and declare Riichi. That way you get several yaku at once.',
            de: 'Bilde vier Sequenzen und ein Paar und sage Riichi an. So erhältst du mehrere Yaku auf einmal.',
          },
          setup: {
            size: 14,
            hand: '234m57m349p678s5s1z',
            firstDraws: '5s6m9m5p',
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
                en: 'This hand has a {9p}, and even a single terminal rules out Tanyao.',
                de: 'Diese Hand enthält {9p}, und schon ein einziger Endstein schließt Tanyao aus.',
              },
            },
            {
              tiles: '345m678p444s22z',
              whyNot: {
                en: 'The pair is {22z}, and Tanyao doesn’t allow honors.',
                de: 'Das Paar ist {22z}, und Ehrensteine sind bei Tanyao nicht erlaubt.',
              },
            },
          ],
          why: {
            en: 'Every tile in this hand is a number from 2 to 8.',
            de: 'Alle Steine dieser Hand sind Zahlen von 2 bis 8.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Win with [[tanyao]]. Discard every 1, 9 and honor.',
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
            en: 'A triplet of any dragon is already a yaku. This yaku is called [[yakuhai]].',
            de: 'Ein Drilling aus Drachen ist bereits ein Yaku. Dieser Yaku heißt [[yakuhai]].',
          },
          tiles: ['555z|666z|777z'],
        },
        {
          type: 'say',
          text: {
            en: 'Every player has a [[seat-wind|wind of their own]]. The [[dealer|dealer]] is East, and the next players to the right are South, West and North.',
            de: 'Jeder Spieler hat einen eigenen Wind, den [[seat-wind|Platzwind]]. Der [[dealer|Geber]] ist Ost, die nächsten Spieler rechts davon sind Süd, West und Nord.',
          },
          tiles: ['1z|2z|3z|4z'],
        },
        {
          type: 'say',
          text: {
            en: 'The round has a wind too, the [[prevailing-wind|round wind]]. A game starts with the East round, and East is the round wind for everyone.',
            de: 'Auch die Runde hat einen Wind, den [[prevailing-wind|Rundenwind]]. Eine Partie beginnt mit der Ostrunde, dann ist Ost für alle der Rundenwind.',
          },
          tiles: ['1z'],
        },
        {
          type: 'say',
          text: {
            en: 'A triplet of your own wind or of the round wind is a yaku. A triplet of any other wind isn’t a yaku.',
            de: 'Ein Drilling aus deinem Platzwind oder aus dem Rundenwind ist ein Yaku. Ein Drilling aus einem anderen Wind ist kein Yaku.',
          },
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
                en: '{222z} is a yaku, because South is your own wind.',
                de: '{222z} ist ein Yaku, denn Süd ist dein Platzwind.',
              },
            },
            {
              tiles: '111z',
              whyNot: {
                en: '{111z} is a yaku, because East is the wind of the round.',
                de: '{111z} ist ein Yaku, denn Ost ist der Rundenwind.',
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
            en: 'You already have two Green Dragons. Get a third Green Dragon and win with this triplet.',
            de: 'Du hast bereits zwei grüne Drachen. Sammle einen dritten grünen Drachen und gewinne mit diesem Drilling.',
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
