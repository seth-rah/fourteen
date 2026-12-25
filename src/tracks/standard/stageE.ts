import { fullName } from '../../content/terms';
import type { Stage } from '../types';

export const stageE: Stage = {
  id: 'e',
  title: { en: 'Taking tiles from others', de: 'Steine von anderen nehmen' },
  goal: {
    en: 'Learn how Pon, Chi and Kan work, and when they hurt you.',
    de: 'Lerne, wie Pon, Chi und Kan funktionieren und wann sie dir schaden.',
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
            de: 'Hast du zwei gleiche Steine und wirft jemand den dritten ab, darfst du ihn nehmen. Dieser Ruf heißt [[pon]].',
          },
        },
        {
          type: 'table',
          text: {
            en: 'You have two Green Dragons. A third one gives you the yaku [[yakuhai]].',
            de: 'Du hast zwei grüne Drachen. Ein dritter bringt dir den Yaku [[yakuhai]].',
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
                de: 'Der dritte {6z} wurde abgeworfen. Drücke Pon.',
              },
              move: { press: 'pon' },
            },
            {
              say: {
                en: 'Your triplet now lies open on the table. You took a tile, so now discard {3z}.',
                de: 'Der Drilling liegt nun offen auf dem Tisch. Weil du einen Stein genommen hast, musst du auch einen abwerfen: {3z}.',
              },
              move: { discard: '3z' },
            },
            {
              say: {
                en: '{6p} finishes your hand. Ron!',
                de: '{6p} vollendet deine Hand. Drücke Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'Whose discard can you Pon?',
            de: 'Von wem darfst du mit Pon einen Abwurf nehmen?',
          },
          options: [
            { label: { en: 'Anyone’s', de: 'Von allen' } },
            {
              label: { en: 'Only the left player’s', de: 'Nur von links' },
              whyNot: {
                en: 'That rule is for Chi. Pon works from anyone.',
                de: 'Diese Einschränkung gilt für Chi. Pon ist bei allen erlaubt.',
              },
            },
            {
              label: { en: 'Only the dealer’s', de: 'Nur vom Geber' },
              whyNot: {
                en: 'For Pon it doesn’t matter who the dealer is.',
                de: 'Wer Geber ist, spielt für Pon keine Rolle.',
              },
            },
          ],
          why: {
            en: 'You can Pon any player’s discard. After that, play goes on from you, and the players in between lose their turn.',
            de: 'Pon ist bei jedem Abwurf erlaubt. Danach bist du an der Reihe, und wer dazwischen gekommen wäre, wird übersprungen.',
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
            de: 'Mit [[chi]] nimmst du einen Stein, der dir zu einer Sequenz fehlt. Erlaubt ist das nur beim Abwurf der Person links von dir.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'This hand can become [[tanyao]]. That one counts with an open hand too.',
            de: 'Aus dieser Hand kann [[tanyao]] werden. Dieser Yaku zählt auch mit offener Hand.',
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
                de: 'Der Gegner links hat {2m} abgeworfen. Drücke Chi, um {234m} zu bilden.',
              },
              move: { press: 'chi' },
            },
            {
              say: {
                en: 'Throw {8s}. Then you’re waiting for {2s} and {5s}.',
                de: 'Wirf {8s} ab. Danach wartest du auf {2s} und {5s}.',
              },
              move: { discard: '8s' },
            },
            {
              say: {
                en: 'You can Ron from anyone, so take {2s}!',
                de: 'Ron ist bei jedem Abwurf erlaubt, nicht nur bei dem von links. Drücke Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'The player across throws {5p}, and you have {46p}. What can you do?',
            de: 'Die Person gegenüber wirft {5p} ab, und du hast {46p}. Was darfst du tun?',
          },
          options: [
            {
              label: {
                en: 'Nothing, it didn’t come from the left',
                de: 'Nichts, der Stein kommt nicht von links',
              },
            },
            {
              label: { en: 'Chi', de: 'Chi' },
              whyNot: {
                en: 'Chi only works with tiles from the player on your left.',
                de: 'Chi ist nur beim Abwurf der Person links von dir erlaubt.',
              },
            },
            {
              label: { en: 'Pon', de: 'Pon' },
              whyNot: {
                en: 'For Pon you’d need two {5p} in your hand, and you have none.',
                de: 'Für Pon bräuchtest du zwei {5p} auf der Hand, du hast aber keinen.',
              },
            },
          ],
          why: {
            en: '{46p} could only take it with Chi, and that only works from the left.',
            de: '{46p} ließe sich nur mit Chi ergänzen, und das ist nur von links erlaubt.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You want to Chi a tile and someone else wants to Pon it. Which call wins?',
            de: 'Du möchtest einen Abwurf mit Chi nehmen, jemand anderes denselben Stein mit Pon. Welcher Ruf hat Vorrang?',
          },
          options: [
            { label: { en: 'Pon', de: 'Pon' } },
            {
              label: { en: 'Chi', de: 'Chi' },
              whyNot: {
                en: 'Chi comes last. Every other call beats it.',
                de: 'Chi hat den niedrigsten Rang. Jeder andere Ruf geht vor.',
              },
            },
            {
              label: { en: 'Whatever is called first', de: 'Was zuerst gerufen wird' },
              whyNot: {
                en: 'Speed doesn’t matter here. The kind of call decides.',
                de: 'Die Geschwindigkeit ist egal. Es entscheidet die Art des Rufs.',
              },
            },
          ],
          why: {
            en: 'Ron goes first, then Pon and Kan, and Chi comes last.',
            de: 'Ron hat den höchsten Rang, danach kommen Pon und Kan, zuletzt Chi.',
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
            de: 'Mit Pon und Chi kommst du schneller voran, aber sie öffnen deine Hand. Mit einer [[open-hand|offenen Hand]] kannst du kein Riichi ansagen.',
          },
        },
        {
          type: 'compare',
          text: {
            en: 'These are the same 14 tiles, once closed and once with one Chi.',
            de: 'Zweimal dieselben 14 Steine: einmal geschlossen, einmal mit einem Chi.',
          },
          rest: '234m23467p55s',
          called: '234s',
          winTile: '8p',
        },
        {
          type: 'compare',
          text: {
            en: 'Because of that one Chi, this hand has no yaku and can’t win.',
            de: 'Wegen des einen Chi enthält diese Hand keinen Yaku und kann nicht gewinnen.',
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
            { label: fullName('tanyao') },
            {
              label: fullName('riichi'),
              whyNot: {
                en: 'You can only declare Riichi with a closed hand.',
                de: 'Riichi darfst du nur mit geschlossener Hand ansagen.',
              },
            },
            {
              label: fullName('pinfu'),
              whyNot: {
                en: 'Pinfu needs a closed hand. A single Chi is enough to lose it.',
                de: 'Pinfu verlangt eine geschlossene Hand. Schon ein einziges Chi schließt ihn aus.',
              },
            },
          ],
          why: {
            en: '[[tanyao]] only looks at your tiles. With an open hand you’ll mostly win with that one or with [[yakuhai]].',
            de: 'Für [[tanyao]] zählen nur die Steine. Mit offener Hand gewinnst du meist damit oder mit [[yakuhai]].',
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
            de: 'Beim Rufen übersehen Anfänger oft, dass ihnen ein Yaku fehlt. Nachträglich ist das kaum noch zu ändern.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Try it yourself and see what happens.',
            de: 'Diese Hand zeigt dir, was dann passiert.',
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
                en: '{3m} finishes {12m}. Press Chi.',
                de: '{3m} ergänzt {12m} zu einer Sequenz. Drücke Chi.',
              },
              move: { press: 'chi' },
            },
            {
              say: {
                en: 'Throw {1z}. Now you’re waiting for {3p} and {6p}.',
                de: 'Wirf {1z} ab. Nun wartest du auf {3p} und {6p}.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: '{6p} finishes your hand, but without a yaku there’s no Tsumo button. All you can do is throw it.',
                de: '{6p} vollendet deine Hand, aber ohne Yaku erscheint kein Tsumo-Knopf. Du musst den Stein abwerfen.',
              },
              move: { discard: '6p' },
            },
          ],
          ending: {
            en: 'Across threw {3p} too, and you couldn’t Ron. With a closed hand and Riichi you would have won.',
            de: 'Auch der Gegner gegenüber hat {3p} abgeworfen, doch Ron war nicht möglich. Mit geschlossener Hand und Riichi hättest du gewonnen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'What should you know before your first call?',
            de: 'Was solltest du wissen, bevor du zum ersten Mal rufst?',
          },
          options: [
            { label: { en: 'Which yaku I’ll have', de: 'Welchen Yaku du anstrebst' } },
            {
              label: { en: 'How many tiles are left', de: 'Wie viele Steine noch übrig sind' },
              whyNot: {
                en: 'That’s useful, but it doesn’t help if your hand can’t win.',
                de: 'Das ist nützlich, hilft aber nicht, wenn deine Hand nicht gewinnen kann.',
              },
            },
            {
              label: { en: 'Who the dealer is', de: 'Wer Geber ist' },
              whyNot: {
                en: 'The dealer only changes the points. Your hand still needs a yaku.',
                de: 'Der Geber beeinflusst nur die Punkte. Einen Yaku brauchst du trotzdem.',
              },
            },
          ],
          why: {
            en: 'Without a yaku, an open hand can’t win. If you don’t know yet, press Skip.',
            de: 'Ohne Yaku kann eine offene Hand nicht gewinnen. Bist du dir noch nicht sicher, drücke Passen.',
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
            de: 'Hast du vier gleiche Steine, kannst du [[kan]] ansagen. Sie zählen als ein Block, deshalb ziehst du einen Ersatzstein.',
          },
          tiles: ['5555z'],
          showsNoBlocks: true,
        },
        {
          type: 'table',
          text: {
            en: 'Draw the fourth White Dragon and declare Kan.',
            de: 'Ziehe den vierten weißen Drachen und sage Kan an.',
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
                de: 'Du hast einen Ersatzstein gezogen, und ein zweiter Dora-Anzeiger wurde aufgedeckt. Wirf {9m} ab.',
              },
              move: { discard: '9m' },
            },
            {
              say: { en: 'There’s {5p}. Ron!', de: '{5p} wurde abgeworfen. Drücke Ron!' },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'say',
          text: {
            en: 'If you drew all four tiles yourself, your hand stays closed. If one came from someone else, it’s open.',
            de: 'Hast du alle vier Steine selbst gezogen, bleibt deine Hand geschlossen. Stammt einer von einem Gegner, ist sie offen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Someone else declared Riichi, and you still need a lot of tiles. Should you declare Kan?',
            de: 'Ein Gegner hat Riichi angesagt, und deine Hand ist noch weit vom Sieg entfernt. Solltest du Kan ansagen?',
          },
          options: [
            {
              label: {
                en: 'No, it can give them more dora',
                de: 'Nein, der Gegner kann dadurch mehr Dora bekommen',
              },
            },
            {
              label: { en: 'Yes, always', de: 'Ja, immer' },
              whyNot: {
                en: 'A Kan brings a new dora for everyone, and right now that mostly helps the player in Riichi.',
                de: 'Ein Kan bringt neue Dora für alle, und das hilft gerade vor allem dem Gegner mit Riichi.',
              },
            },
            {
              label: { en: 'It isn’t allowed', de: 'Das ist nicht erlaubt' },
              whyNot: {
                en: 'It is allowed. It’s just risky right now.',
                de: 'Erlaubt ist es. In dieser Lage ist es aber riskant.',
              },
            },
          ],
          why: {
            en: 'The new dora counts for everyone. A winner with Riichi even gets another hidden indicator.',
            de: 'Die neue Dora gilt für alle. Wer mit Riichi gewinnt, deckt sogar noch einen weiteren, verdeckten Anzeiger auf.',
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
            en: 'Right after a call, you can’t throw a tile that would have finished the same block. That’s just swapping tiles, or [[kuikae]].',
            de: 'Direkt nach Pon oder Chi darfst du keinen Stein abwerfen, der denselben Block vervollständigt hätte. Ein solcher Tausch heißt [[kuikae]].',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You have {23m} and call Chi on {4m}. Which tile can’t you throw now?',
            de: 'Du nimmst {4m} mit Chi zu {23m}. Welchen Stein darfst du jetzt nicht abwerfen?',
          },
          options: [
            { tiles: '1m' },
            {
              tiles: '9m',
              whyNot: {
                en: '{9m} has nothing to do with {23m}, so you can throw it.',
                de: '{9m} hat mit {23m} nichts zu tun, du darfst ihn also abwerfen.',
              },
            },
            {
              tiles: '6m',
              whyNot: {
                en: '{6m} doesn’t finish {23m}, so you can throw it.',
                de: '{6m} vervollständigt {23m} nicht, du darfst ihn also abwerfen.',
              },
            },
          ],
          why: {
            en: '{1m} would have finished {23m} too, so you’d only be swapping. You can’t throw another {4m} either.',
            de: '{1m} hätte {23m} ebenfalls vervollständigt, das wäre ein bloßer Tausch. Auch einen weiteren {4m} darfst du nicht abwerfen.',
          },
        },
      ],
    },
  ],
};
