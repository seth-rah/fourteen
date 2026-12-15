import type { Stage } from '../types';

export const stageE: Stage = {
  id: 'e',
  title: { en: 'Taking tiles from others', de: 'Steine von anderen nehmen' },
  lessons: [
    {
      id: 'pon',
      title: { en: 'Pon', de: 'Pon' },
      teaches: ['pon'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'You hold two of the same tile and anyone throws the third? Take it with [[pon]].',
            de: 'Du hast zwei gleiche Steine, und irgendwer wirft den dritten ab? Nimm ihn mit [[pon]].',
          },
        },
        {
          type: 'table',
          text: {
            en: 'You have two Green Dragons. A third one makes Yakuhai.',
            de: 'Du hast zwei Green Dragons. Ein dritter macht Yakuhai.',
          },
          script: {
            hands: ['234678m45p19s366z'],
            draws: '1s9m6z2z6p',
            dora: '1z',
            ura: '3z',
          },
          moves: [
            {
              say: { en: 'Throw {9s}.', de: 'Wirf {9s} ab.' },
              move: { discard: '9s' },
            },
            {
              say: {
                en: 'There is your {6z}. Press Pon.',
                de: 'Da ist deine {6z}. Drücke Pon.',
              },
              move: { press: 'pon' },
            },
            {
              say: {
                en: 'The triplet now lies open. You took a tile, so discard one: {3z}.',
                de: 'Das Triplet liegt jetzt offen. Du hast einen Stein genommen, also wirf einen ab: {3z}.',
              },
              move: { discard: '3z' },
            },
            {
              say: {
                en: '{6p} completes your hand. Ron!',
                de: '{6p} macht deine Hand fertig. Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: { en: 'From whom may you Pon?', de: 'Von wem darfst du Pon machen?' },
          options: [
            { label: { en: 'From anyone', de: 'Von allen' } },
            { label: { en: 'Only from the left', de: 'Nur von links' } },
            { label: { en: 'Only from the dealer', de: 'Nur vom Dealer' } },
          ],
          why: {
            en: 'It goes on from you, so others can lose their turn.',
            de: 'Es geht bei dir weiter, deshalb können andere ihren Zug verlieren.',
          },
        },
      ],
    },
    {
      id: 'chi',
      title: { en: 'Chi', de: 'Chi' },
      teaches: ['chi'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[chi]] completes a sequence, but only with a tile from the player on your left.',
            de: '[[chi]] macht eine Sequence fertig, aber nur mit einem Stein des Spielers links von dir.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Your hand is heading for Tanyao. That also works open.',
            de: 'Deine Hand wird Tanyao. Das geht auch offen.',
          },
          script: {
            hands: ['34678m456p4558s1z'],
            draws: '3s9m1p2m9p2s',
            dora: '1z',
            ura: '3z',
          },
          moves: [
            {
              say: { en: 'Throw {1z}.', de: 'Wirf {1z} ab.' },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Left threw {2m}. Press Chi for {234m}.',
                de: 'Links hat {2m} abgeworfen. Drücke Chi für {234m}.',
              },
              move: { press: 'chi' },
            },
            {
              say: {
                en: 'Throw {8s}. Then you wait for {2s} and {5s}.',
                de: 'Wirf {8s} ab. Dann wartest du auf {2s} und {5s}.',
              },
              move: { discard: '8s' },
            },
            {
              say: {
                en: 'Ron works from anyone. Take {2s}!',
                de: 'Ron geht von allen. Nimm {2s}!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'Across throws {5p}, and you hold {46p}. What can you do?',
            de: 'Gegenüber wirft {5p} ab, und du hast {46p}. Was geht?',
          },
          options: [
            {
              label: {
                en: 'Nothing, it is not from the left',
                de: 'Nichts, es kommt nicht von links',
              },
            },
            { label: { en: 'Chi', de: 'Chi' } },
            { label: { en: 'Pon', de: 'Pon' } },
          ],
          why: {
            en: 'Chi only from the left. Only if it wins may you take it from anyone.',
            de: 'Chi nur von links. Nur wenn du damit gewinnst, darfst du ihn von allen nehmen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You want Chi, someone else wants Pon on the same tile. Who gets it?',
            de: 'Du willst Chi, jemand anderes will Pon mit demselben Stein. Wer bekommt ihn?',
          },
          options: [
            { label: { en: 'Pon', de: 'Pon' } },
            { label: { en: 'Chi', de: 'Chi' } },
            { label: { en: 'Whoever is faster', de: 'Wer schneller ist' } },
          ],
          why: {
            en: 'Ron comes first, then Pon and Kan, then Chi.',
            de: 'Ron geht vor, dann Pon und Kan, dann Chi.',
          },
        },
      ],
    },
    {
      id: 'open-closed',
      title: { en: 'Closed or open', de: 'Geschlossen oder offen' },
      teaches: ['open-closed'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Pon and Chi are fast, but they open your hand. An open hand can never declare Riichi.',
            de: 'Pon und Chi sind schnell, aber sie öffnen deine Hand. Eine offene Hand kann nie Riichi erklären.',
          },
        },
        {
          type: 'compare',
          text: {
            en: 'The same 14 tiles, once closed and once with one Chi.',
            de: 'Dieselben 14 Steine, einmal geschlossen und einmal mit einem Chi.',
          },
          rest: '234m23467p55s',
          called: '234s',
          winTile: '8p',
        },
        {
          type: 'compare',
          text: {
            en: 'Here a single Chi costs you the whole win.',
            de: 'Hier kostet dich ein einziges Chi den ganzen Sieg.',
          },
          rest: '123m23456p99s',
          called: '678s',
          winTile: '7p',
        },
        {
          type: 'pick',
          text: {
            en: 'Which yaku still counts with an open hand?',
            de: 'Welcher Yaku zählt auch mit offener Hand?',
          },
          options: [
            { label: { en: 'Tanyao', de: 'Tanyao' } },
            { label: { en: 'Riichi', de: 'Riichi' } },
            { label: { en: 'Pinfu', de: 'Pinfu' } },
          ],
          why: {
            en: 'Yakuhai and Tanyao are the usual yaku for open hands.',
            de: 'Yakuhai und Tanyao sind die üblichen Yaku für offene Hände.',
          },
        },
      ],
    },
    {
      id: 'no-yaku-trap',
      title: { en: 'The no-yaku trap', de: 'Die Falle ohne Yaku' },
      teaches: ['no-yaku-trap'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'The most common beginner mistake: calling first, thinking about a yaku later.',
            de: 'Der häufigste Anfängerfehler: erst nehmen, dann über einen Yaku nachdenken.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Walk into the trap once, on purpose.',
            de: 'Lauf einmal absichtlich in die Falle.',
          },
          script: {
            hands: ['12m45789p67899s1z'],
            draws: '2z9m1p3m1s3p4z6p',
            dora: '3z',
            ura: '3z',
          },
          moves: [
            {
              say: { en: 'Throw {2z}.', de: 'Wirf {2z} ab.' },
              move: { discard: '2z' },
            },
            {
              say: {
                en: '{3m} fits perfectly. Press Chi.',
                de: '{3m} passt perfekt. Drücke Chi.',
              },
              move: { press: 'chi' },
            },
            {
              say: {
                en: 'Throw {1z}. You now wait for {3p} and {6p}.',
                de: 'Wirf {1z} ab. Du wartest jetzt auf {3p} und {6p}.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: '{6p}: your hand is complete, but there is no Tsumo button. No yaku, so all you can do is discard it.',
                de: '{6p}: Deine Hand ist fertig, aber es gibt keinen Tsumo-Knopf. Kein Yaku, also kannst du ihn nur abwerfen.',
              },
              move: { discard: '6p' },
            },
          ],
          ending: {
            en: 'Across also threw {3p}, and there was no Ron. Closed, Riichi would have won this.',
            de: 'Gegenüber hat auch {3p} abgeworfen, und es gab kein Ron. Geschlossen hättest du mit Riichi gewonnen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'What do you check before your first call?',
            de: 'Was prüfst du vor dem ersten Pon oder Chi?',
          },
          options: [
            { label: { en: 'Which yaku I will have', de: 'Welchen Yaku ich haben werde' } },
            { label: { en: 'How many tiles are left', de: 'Wie viele Steine noch da sind' } },
            { label: { en: 'Who the dealer is', de: 'Wer Dealer ist' } },
          ],
          why: {
            en: 'No answer? Then press Skip.',
            de: 'Keine Antwort? Dann drücke Skip.',
          },
        },
      ],
    },
    {
      id: 'kan',
      title: { en: 'Kan', de: 'Kan' },
      teaches: ['kan'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Four of a kind can become a [[kan]]. It counts as one block, so you draw an extra tile.',
            de: 'Vier gleiche Steine können ein [[kan]] werden. Es zählt als ein Block, deshalb ziehst du einen Stein extra.',
          },
          tiles: ['5555z'],
        },
        {
          type: 'table',
          text: {
            en: 'Draw the fourth White Dragon and declare Kan.',
            de: 'Zieh den vierten White Dragon und erkläre Kan.',
          },
          script: {
            hands: ['2349m349p678s555z'],
            draws: '5z1s5p',
            rinshan: '9p',
            dora: '1z3z',
            ura: '2z2z',
          },
          moves: [
            {
              say: { en: 'Four {5z}. Press Kan.', de: 'Vier {5z}. Drücke Kan.' },
              move: { press: 'kan' },
            },
            {
              say: {
                en: 'You drew an extra tile, and a second dora indicator appeared. Throw {9m}.',
                de: 'Du hast einen Stein extra gezogen, und ein zweiter Dora Indicator ist da. Wirf {9m} ab.',
              },
              move: { discard: '9m' },
            },
            { say: { en: '{5p}. Ron!', de: '{5p}. Ron!' }, move: { press: 'ron' } },
          ],
        },
        {
          type: 'say',
          text: {
            en: 'A Kan of four tiles you drew yourself keeps the hand closed. With a tile from someone else, it opens.',
            de: 'Ein Kan aus vier selbst gezogenen Steinen lässt die Hand geschlossen. Mit einem fremden Stein wird sie offen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Someone else declared Riichi, and your hand is far from done. Kan?',
            de: 'Jemand anderes hat Riichi erklärt, und deine Hand ist weit weg. Kan?',
          },
          options: [
            { label: { en: 'No, it adds dora for them', de: 'Nein, das bringt auch denen Dora' } },
            { label: { en: 'Yes, always', de: 'Ja, immer' } },
            { label: { en: 'It is forbidden', de: 'Das ist verboten' } },
          ],
          why: {
            en: 'The new dora counts for everyone, and Riichi even gets a second hidden one.',
            de: 'Die neue Dora zählt für alle, und Riichi bekommt sogar eine zweite verdeckte.',
          },
        },
      ],
    },
    {
      id: 'kuikae',
      title: { en: 'Kuikae', de: 'Kuikae' },
      teaches: ['kuikae'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[kuikae]]: after a call you may not throw a tile that fits the same block right away.',
            de: '[[kuikae]]: Nach einem Pon oder Chi darfst du nicht sofort einen Stein abwerfen, der in denselben Block passt.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You Chi {4m} with {23m}. Which tile may you not throw now?',
            de: 'Du machst Chi: {4m} mit {23m}. Welchen Stein darfst du jetzt nicht abwerfen?',
          },
          options: [{ tiles: '1m' }, { tiles: '9m' }, { tiles: '6m' }],
          why: {
            en: '{1m} also fits {23m}, so it would only be a swap. {4m} is blocked for the same reason.',
            de: '{1m} passt auch zu {23m}, es wäre also nur ein Tausch. {4m} ist aus demselben Grund gesperrt.',
          },
        },
      ],
    },
  ],
};
