import { fullName } from '../../content/terms';
import type { Stage } from '../types';

export const stageE: Stage = {
  id: 'e',
  title: { en: 'Taking tiles from others', de: 'Steine von anderen nehmen' },
  goal: {
    en: 'Learn how Pon, Chi and Kan work, and when they make it harder to win. Then play a full game where everyone can use them.',
    de: 'Lerne, wie Pon, Chi und Kan funktionieren und wann sie dir den Sieg erschweren. Danach spielst du eine ganze Partie, in der sie erlaubt sind.',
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
            en: 'If you have two of the same tile and anyone discards the third copy, you can take that tile. That’s called [[pon]].',
            de: 'Hast du zwei gleiche Steine und wirft jemand den dritten ab, darfst du ihn nehmen. Dieser Ruf heißt [[pon]].',
          },
        },
        {
          type: 'table',
          text: {
            en: 'You have two Green Dragons. A third Green Dragon gives you the yaku [[yakuhai]].',
            de: 'Du hast zwei grüne Drachen. Ein dritter grüner Drache bringt dir den Yaku [[yakuhai]].',
          },
          script: {
            hands: ['234678m45p19s366z'],
            draws: '1s9m6z2z6p',
            dora: '1z',
            ura: '3z',
          },
          moves: [
            {
              say: { en: 'Discard {9s}.', de: 'Wirf {9s} ab.' },
              move: { discard: '9s' },
            },
            {
              say: {
                en: 'Someone discarded the third {6z}. Press Pon.',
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
                en: 'Someone discarded {6p}, which finishes your hand. Press Ron!',
                de: '{6p} wurde abgeworfen und vollendet deine Hand. Drücke Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'Which players can you take a discard from with Pon?',
            de: 'Von welchen Spielern darfst du mit Pon einen Abwurf nehmen?',
          },
          options: [
            { label: { en: 'From all players', de: 'Von allen Spielern' } },
            {
              label: { en: 'Only from the player on my left', de: 'Nur vom Spieler links von mir' },
              whyNot: {
                en: 'Only Chi is limited to the player on your left. Pon works from anyone.',
                de: 'Nur Chi ist auf den Spieler links beschränkt. Pon ist bei allen erlaubt.',
              },
            },
            {
              label: { en: 'Only from the dealer', de: 'Nur vom Geber' },
              whyNot: {
                en: 'For Pon it doesn’t matter who the dealer is.',
                de: 'Wer Geber ist, spielt für Pon keine Rolle.',
              },
            },
          ],
          why: {
            en: 'You can Pon any player’s discard. After that it’s your turn, and the players who would have come before you are skipped.',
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
            en: 'With [[chi]] you take a discard to finish a sequence. You can only take the discard of the player on your left.',
            de: 'Mit [[chi]] nimmst du einen Stein, der dir zu einer Sequenz fehlt. Erlaubt ist das nur beim Abwurf der Person links von dir.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'This hand can become [[tanyao]], a yaku that counts with an open hand too.',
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
              say: { en: 'Discard {1z}.', de: 'Wirf {1z} ab.' },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'The player on your left discarded {2m}. Press Chi to make {234m}.',
                de: 'Der Gegner links hat {2m} abgeworfen. Drücke Chi, um {234m} zu bilden.',
              },
              move: { press: 'chi' },
            },
            {
              say: {
                en: 'Discard {8s}. Then you’re waiting for {2s} and {5s}.',
                de: 'Wirf {8s} ab. Danach wartest du auf {2s} und {5s}.',
              },
              move: { discard: '8s' },
            },
            {
              say: {
                en: 'Someone discarded {2s}. You can Ron any player’s discard, so press Ron!',
                de: '{2s} wurde abgeworfen. Ron ist bei jedem Gegner erlaubt, nicht nur bei dem links von dir: Drücke Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'The player across from you discards {5p}, and you have {46p}. What can you do?',
            de: 'Die Person gegenüber wirft {5p} ab, und du hast {46p}. Was darfst du tun?',
          },
          options: [
            {
              label: {
                en: 'Nothing, because the tile didn’t come from the left',
                de: 'Nichts, weil der Stein nicht von links kommt',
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
            en: 'You could only take {5p} with Chi, and Chi only works with tiles from the player on your left.',
            de: 'Du könntest {5p} nur mit Chi nehmen, und Chi ist nur beim Abwurf der Person links von dir erlaubt.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You want to Chi a tile, and someone else wants to Pon the same tile. Which call gets the tile?',
            de: 'Du möchtest einen Abwurf mit Chi nehmen, jemand anderes denselben Stein mit Pon. Welcher Ruf hat Vorrang?',
          },
          options: [
            { label: { en: 'Pon', de: 'Pon' } },
            {
              label: { en: 'Chi', de: 'Chi' },
              whyNot: {
                en: 'Chi has the lowest priority. If someone else calls Pon, Kan or Ron, that player gets the tile.',
                de: 'Chi hat den niedrigsten Rang. Ruft jemand anderes Pon, Kan oder Ron, bekommt diese Person den Stein.',
              },
            },
            {
              label: { en: 'The call that was made first', de: 'Der Ruf, der zuerst kam' },
              whyNot: {
                en: 'It doesn’t matter who calls first. The kind of call decides who gets the tile.',
                de: 'Es ist egal, wer zuerst ruft. Die Art des Rufs entscheidet, wer den Stein bekommt.',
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
            en: 'Pon and Chi help you finish faster, but they open your hand. With an [[open-hand|open hand]] you can’t declare Riichi.',
            de: 'Mit Pon und Chi kommst du schneller voran, aber sie öffnen deine Hand. Mit einer [[open-hand|offenen Hand]] kannst du kein Riichi ansagen.',
          },
        },
        {
          type: 'compare',
          text: {
            en: 'You see the same 14 tiles twice: once as a closed hand, and once as an open hand after a Chi.',
            de: 'Du siehst zweimal dieselben 14 Steine: einmal als geschlossene Hand, einmal als offene Hand nach einem Chi.',
          },
          rest: '234m23467p55s',
          called: '234s',
          winTile: '8p',
        },
        {
          type: 'compare',
          text: {
            en: 'As a closed hand, these tiles can win with Riichi. After one Chi, the hand has no yaku and can’t win.',
            de: 'Als geschlossene Hand können diese Steine mit Riichi gewinnen. Nach einem Chi hat die Hand keinen Yaku und kann nicht gewinnen.',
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
                en: 'Pinfu needs a closed hand. Even a single Chi rules out Pinfu.',
                de: 'Pinfu verlangt eine geschlossene Hand. Schon ein einziges Chi schließt Pinfu aus.',
              },
            },
          ],
          why: {
            en: 'For [[tanyao]] only your tiles matter. With an open hand you’ll mostly win with [[tanyao]] or [[yakuhai]].',
            de: 'Für [[tanyao]] zählen nur die Steine. Mit offener Hand gewinnst du meist mit [[tanyao]] oder [[yakuhai]].',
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
            en: 'Many beginners call a tile first and think about a yaku afterwards. After a call, it’s often too late to get a yaku.',
            de: 'Viele Anfänger rufen zuerst einen Stein und denken erst danach an einen Yaku. Dann ist es für einen Yaku oft zu spät.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Call a tile without having a yaku and see what happens.',
            de: 'Rufe in dieser Hand einen Stein, ohne einen Yaku zu haben, und sieh, was passiert.',
          },
          script: {
            hands: ['12m45789p67899s1z'],
            draws: '2z9m1p3m1s3p4z6p',
            dora: '3z',
            ura: '3z',
          },
          moves: [
            {
              say: { en: 'Discard {2z}.', de: 'Wirf {2z} ab.' },
              move: { discard: '2z' },
            },
            {
              say: {
                en: 'The player on your left discarded {3m}, which finishes {12m}. Press Chi.',
                de: 'Der Gegner links hat {3m} abgeworfen, der {12m} zu einer Sequenz ergänzt. Drücke Chi.',
              },
              move: { press: 'chi' },
            },
            {
              say: {
                en: 'Discard {1z}. Now you’re waiting for {3p} and {6p}.',
                de: 'Wirf {1z} ab. Nun wartest du auf {3p} und {6p}.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'You drew {6p}, which finishes your hand. But without a yaku there’s no Tsumo button, so you have to discard {6p}.',
                de: 'Du hast {6p} gezogen, der deine Hand vollendet. Ohne Yaku erscheint aber kein Tsumo-Knopf, du musst {6p} abwerfen.',
              },
              move: { discard: '6p' },
            },
          ],
          ending: {
            en: 'The player across from you discarded {3p}, and you couldn’t Ron. With a closed hand and Riichi you would have won.',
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
            { label: { en: 'Which yaku you’re aiming for', de: 'Welchen Yaku du anstrebst' } },
            {
              label: { en: 'How many tiles are left', de: 'Wie viele Steine noch übrig sind' },
              whyNot: {
                en: 'The number of tiles left is useful to know, but it doesn’t help if your hand can’t win.',
                de: 'Die Zahl der übrigen Steine ist nützlich, hilft aber nicht, wenn deine Hand nicht gewinnen kann.',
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
            en: 'Without a yaku, an open hand can’t win. If you don’t know your yaku yet, press Skip instead of calling.',
            de: 'Ohne Yaku kann eine offene Hand nicht gewinnen. Steht dein Yaku noch nicht fest, drücke Passen, statt zu rufen.',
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
            en: 'If you have four of the same tile, you can declare [[kan]]. The four tiles count as one block, so you draw an extra tile.',
            de: 'Hast du vier gleiche Steine, kannst du [[kan]] ansagen. Die vier Steine zählen als ein Block, deshalb ziehst du einen Ersatzstein.',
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
                en: 'You drew an extra tile, and now there’s a second dora indicator. Discard {9m}.',
                de: 'Du hast einen Ersatzstein gezogen, und ein zweiter Dora-Anzeiger wurde aufgedeckt. Wirf {9m} ab.',
              },
              move: { discard: '9m' },
            },
            {
              say: {
                en: 'Someone discarded {5p}, a tile you need. Press Ron!',
                de: '{5p} wurde abgeworfen und vollendet deine Hand. Drücke Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'say',
          text: {
            en: 'If you drew all four tiles of a Kan yourself, your hand stays closed. If you took one of them from another player, your hand is open.',
            de: 'Hast du alle vier Steine eines Kan selbst gezogen, bleibt deine Hand geschlossen. Stammt ein Stein von einem Gegner, ist sie offen.',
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
                en: 'No, a Kan can give the player in Riichi more dora',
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
              label: { en: 'Kan isn’t allowed now', de: 'Kan ist jetzt nicht erlaubt' },
              whyNot: {
                en: 'You’re allowed to declare Kan. It’s just risky while another player is in Riichi.',
                de: 'Kan ist erlaubt. Solange ein Gegner Riichi angesagt hat, ist es aber riskant.',
              },
            },
          ],
          why: {
            en: 'The new dora counts for everyone. If the player in Riichi wins, one more hidden dora counts for that player too.',
            de: 'Die neue Dora gilt für alle. Wer mit Riichi gewinnt, bekommt sogar noch eine weitere, verdeckte Dora.',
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
            en: 'Right after a call, you can’t discard a tile that would have finished the same block. Swapping tiles like that is called [[kuikae|Kuikae]].',
            de: 'Direkt nach Pon oder Chi darfst du keinen Stein abwerfen, der denselben Block vervollständigt hätte. Ein solcher Tausch heißt [[kuikae|Kuikae]].',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You have {23m} and call Chi on {4m}. Which tile can’t you discard now?',
            de: 'Du nimmst {4m} mit Chi zu {23m}. Welchen Stein darfst du jetzt nicht abwerfen?',
          },
          options: [
            { tiles: '1m' },
            {
              tiles: '9m',
              whyNot: {
                en: '{9m} has nothing to do with {23m}, so you can discard it.',
                de: '{9m} hat mit {23m} nichts zu tun, du darfst ihn also abwerfen.',
              },
            },
            {
              tiles: '6m',
              whyNot: {
                en: '{6m} doesn’t finish {23m}, so you can discard it.',
                de: '{6m} vervollständigt {23m} nicht, du darfst ihn also abwerfen.',
              },
            },
          ],
          why: {
            en: '{1m} would have finished {23m} too, so you’d only be swapping tiles. You can’t discard another {4m} either.',
            de: '{1m} hätte {23m} ebenfalls vervollständigt, das wäre ein bloßer Tausch. Auch einen weiteren {4m} darfst du nicht abwerfen.',
          },
        },
      ],
    },
    {
      id: 'full-game',
      title: { en: 'A full game with calls', de: 'Eine ganze Partie mit Rufen' },
      teaches: ['full-game'],
      screens: [
        {
          type: 'match',
          text: {
            en: 'In this game everyone can use Pon, Chi and Kan, and you can’t Ron while you’re Furiten. The coach is still there to help.',
            de: 'In dieser Partie sind Pon, Chi und Kan für alle erlaubt, und Furiten sperrt Ron. Der Coach erklärt weiterhin jeden Zug.',
          },
        },
      ],
    },
  ],
};
