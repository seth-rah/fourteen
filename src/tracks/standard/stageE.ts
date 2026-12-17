import type { Stage } from '../types';

export const stageE: Stage = {
  id: 'e',
  title: { en: 'Taking tiles from others', de: 'Steine von anderen nehmen' },
  goal: {
    en: 'Learn how Pon, Chi and Kan work, and when they hurt you.',
    de: 'Lerne, wie Pon, Chi und Kan gehen und wann sie dir schaden.',
  },
  lessons: [
    {
      id: 'pon',
      title: { en: 'Pon', de: 'Pon' },
      teaches: ['pon'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'If you have two of the same tile and anyone discards the third, you can take it. That’s called [[pon]].',
            de: 'Hast du zwei gleiche Steine und irgendwer wirft den dritten ab, darfst du ihn nehmen. Das heißt [[pon]].',
          },
        },
        {
          type: 'table',
          text: {
            en: 'You have two Green Dragons. With a third one you get Yakuhai.',
            de: 'Du hast zwei grüne Drachen. Mit einem dritten bekommst du Yakuhai.',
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
                en: 'There’s your {6z}. Press Pon.',
                de: 'Da ist dein {6z}. Drücke Pon.',
              },
              move: { press: 'pon' },
            },
            {
              say: {
                en: 'Your triplet now lies open on the table. You took a tile, so now discard {3z}.',
                de: 'Dein Drilling liegt jetzt offen auf dem Tisch. Du hast einen Stein genommen, also wirf jetzt {3z} ab.',
              },
              move: { discard: '3z' },
            },
            {
              say: {
                en: '{6p} finishes your hand. Ron!',
                de: '{6p} macht deine Hand fertig. Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: { en: 'Whose discard can you Pon?', de: 'Wessen Abwurf darfst du mit Pon nehmen?' },
          options: [
            { label: { en: 'Anyone’s', de: 'Den von allen' } },
            { label: { en: 'Only the left player’s', de: 'Nur den von links' } },
            { label: { en: 'Only the dealer’s', de: 'Nur den vom Geber' } },
          ],
          why: {
            en: 'After a Pon, play goes on from you. The players in between lose their turn.',
            de: 'Nach einem Pon geht es bei dir weiter. Wer dazwischen dran gewesen wäre, verliert den Zug.',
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
            en: 'With [[chi]] you take a tile to finish a sequence. You can only take it from the player on your left.',
            de: 'Mit [[chi]] nimmst du einen Stein, der dir für eine Sequenz fehlt. Das geht nur bei der Person links von dir.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'This hand can become Tanyao. That works with an open hand too.',
            de: 'Aus dieser Hand kann Tanyao werden. Das geht auch mit offener Hand.',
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
                en: 'Throw {8s}. Then you’re waiting for {2s} and {5s}.',
                de: 'Wirf {8s} ab. Dann wartest du auf {2s} und {5s}.',
              },
              move: { discard: '8s' },
            },
            {
              say: {
                en: 'You can Ron from anyone, so take {2s}!',
                de: 'Ron geht bei allen, also nimm {2s}!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'The player across throws {5p}, and you have {46p}. What can you do?',
            de: 'Gegenüber wird {5p} abgeworfen, und du hast {46p}. Was kannst du tun?',
          },
          options: [
            {
              label: {
                en: 'Nothing, it didn’t come from the left',
                de: 'Nichts, der Stein kommt nicht von links',
              },
            },
            { label: { en: 'Chi', de: 'Chi' } },
            { label: { en: 'Pon', de: 'Pon' } },
          ],
          why: {
            en: 'Chi only works from the left. If the tile finishes your hand, you can take it from anyone with Ron.',
            de: 'Chi geht nur von links. Macht der Stein deine Hand fertig, darfst du ihn mit Ron von allen nehmen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You want to Chi a tile and someone else wants to Pon it. Which call wins?',
            de: 'Du willst mit einem Stein Chi machen und jemand anderes Pon. Was geht vor?',
          },
          options: [
            { label: { en: 'Pon', de: 'Pon' } },
            { label: { en: 'Chi', de: 'Chi' } },
            { label: { en: 'Whatever is called first', de: 'Was zuerst gerufen wird' } },
          ],
          why: {
            en: 'Ron goes first, then Pon and Kan, and Chi comes last.',
            de: 'Ron geht vor, dann kommen Pon und Kan, und zuletzt Chi.',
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
            en: 'Pon and Chi make you faster, but they open your hand. With an [[open-hand|open hand]] you can’t declare Riichi.',
            de: 'Mit Pon und Chi bist du schneller, aber deine Hand ist dann offen. Mit einer [[open-hand|offenen Hand]] kannst du kein Riichi erklären.',
          },
        },
        {
          type: 'compare',
          text: {
            en: 'These are the same 14 tiles, once closed and once with one Chi.',
            de: 'Das sind dieselben 14 Steine, einmal geschlossen und einmal mit einem Chi.',
          },
          rest: '234m23467p55s',
          called: '234s',
          winTile: '8p',
        },
        {
          type: 'compare',
          text: {
            en: 'Because of that one Chi, this hand can’t win.',
            de: 'Weil du einmal Chi gemacht hast, kann diese Hand nicht gewinnen.',
          },
          rest: '123m23456p99s',
          called: '678s',
          winTile: '7p',
        },
        {
          type: 'pick',
          text: {
            en: 'Which of these yaku still counts with an open hand?',
            de: 'Welcher dieser Yaku zählt auch mit offener Hand?',
          },
          options: [
            { label: { en: 'Tanyao', de: 'Tanyao' } },
            { label: { en: 'Riichi', de: 'Riichi' } },
            { label: { en: 'Pinfu', de: 'Pinfu' } },
          ],
          why: {
            en: 'With an open hand you’ll mostly win with Yakuhai or Tanyao.',
            de: 'Mit offener Hand gewinnst du meistens mit Yakuhai oder Tanyao.',
          },
        },
      ],
    },
    {
      id: 'no-yaku-trap',
      title: { en: 'Calling without a yaku', de: 'Rufen ohne Yaku' },
      teaches: ['no-yaku-trap'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Many beginners call first and think about a yaku afterwards. By then it’s often too late.',
            de: 'Viele Anfänger rufen zuerst und denken erst danach an einen Yaku. Dann ist es oft zu spät.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Try it yourself and see what happens.',
            de: 'Probier es selbst aus und schau, was passiert.',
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
                en: '{3m} fits. Press Chi.',
                de: '{3m} passt. Drücke Chi.',
              },
              move: { press: 'chi' },
            },
            {
              say: {
                en: 'Throw {1z}. Now you’re waiting for {3p} and {6p}.',
                de: 'Wirf {1z} ab. Jetzt wartest du auf {3p} und {6p}.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: '{6p} finishes your hand, but there’s no Tsumo button. You have no yaku, so you can only throw it away.',
                de: '{6p} macht deine Hand fertig, aber es gibt keinen Tsumo-Knopf. Du hast keinen Yaku, also kannst du den Stein nur abwerfen.',
              },
              move: { discard: '6p' },
            },
          ],
          ending: {
            en: 'Across threw {3p} too, and you couldn’t Ron. With a closed hand and Riichi you would have won.',
            de: 'Gegenüber wurde auch {3p} abgeworfen, und du konntest kein Ron machen. Mit geschlossener Hand und Riichi hättest du gewonnen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'What should you know before your first call?',
            de: 'Was solltest du vor deinem ersten Ruf wissen?',
          },
          options: [
            { label: { en: 'Which yaku I’ll have', de: 'Welchen Yaku ich haben werde' } },
            { label: { en: 'How many tiles are left', de: 'Wie viele Steine noch da sind' } },
            { label: { en: 'Who the dealer is', de: 'Wer Geber ist' } },
          ],
          why: {
            en: 'If you don’t know yet, press Skip.',
            de: 'Wenn du es noch nicht weißt, drücke Passen.',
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
            en: 'With four of the same tile you can declare a [[kan]]. It counts as one block, so you draw an extra tile.',
            de: 'Mit vier gleichen Steinen kannst du ein [[kan]] erklären. Es zählt als ein Block, deshalb ziehst du noch einen Stein.',
          },
          tiles: ['5555z'],
        },
        {
          type: 'table',
          text: {
            en: 'Draw the fourth White Dragon and declare Kan.',
            de: 'Zieh den vierten weißen Drachen und erkläre Kan.',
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
              say: { en: 'You have four {5z}. Press Kan.', de: 'Du hast vier {5z}. Drücke Kan.' },
              move: { press: 'kan' },
            },
            {
              say: {
                en: 'You drew an extra tile, and now there’s a second dora indicator. Throw {9m}.',
                de: 'Du hast noch einen Stein gezogen, und jetzt gibt es einen zweiten Dora-Anzeiger. Wirf {9m} ab.',
              },
              move: { discard: '9m' },
            },
            { say: { en: 'There’s {5p}. Ron!', de: 'Da ist {5p}. Ron!' }, move: { press: 'ron' } },
          ],
        },
        {
          type: 'say',
          text: {
            en: 'If you drew all four tiles yourself, your hand stays closed. If one came from someone else, it’s open.',
            de: 'Hast du alle vier Steine selbst gezogen, bleibt deine Hand geschlossen. Kommt einer von jemand anderem, ist sie offen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Someone else declared Riichi, and you still need a lot of tiles. Should you declare Kan?',
            de: 'Jemand anderes hat Riichi erklärt, und dir fehlen noch viele Steine. Solltest du Kan erklären?',
          },
          options: [
            {
              label: {
                en: 'No, it can give them more dora',
                de: 'Nein, das kann der anderen Person mehr Dora bringen',
              },
            },
            { label: { en: 'Yes, always', de: 'Ja, immer' } },
            { label: { en: 'It isn’t allowed', de: 'Das ist nicht erlaubt' } },
          ],
          why: {
            en: 'The new dora counts for everyone. With Riichi they even get a second, hidden one.',
            de: 'Die neue Dora zählt für alle. Mit Riichi kommt sogar noch eine verdeckte dazu.',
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
            en: 'Right after a call, you can’t throw a tile that would have fit the same block. You’d only be [[kuikae|swapping tiles]].',
            de: 'Direkt nach einem Pon oder Chi darfst du keinen Stein abwerfen, der in denselben Block gepasst hätte. Das wäre nur ein [[kuikae|Tausch]].',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You have {23m} and call Chi on {4m}. Which tile can’t you throw now?',
            de: 'Du hast {23m} und machst Chi mit {4m}. Welchen Stein darfst du jetzt nicht abwerfen?',
          },
          options: [{ tiles: '1m' }, { tiles: '9m' }, { tiles: '6m' }],
          why: {
            en: '{1m} would have gone with {23m} too, so you’d only be swapping. You can’t throw another {4m} either.',
            de: '{1m} hätte auch zu {23m} gepasst, das wäre also nur ein Tausch. Eine weitere {4m} darfst du auch nicht abwerfen.',
          },
        },
      ],
    },
  ],
};
