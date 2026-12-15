import type { Stage } from '../types';

export const stageD: Stage = {
  id: 'd',
  title: { en: 'Others join', de: 'Andere spielen mit' },
  lessons: [
    {
      id: 'turns',
      title: { en: 'Turns and discards', de: 'Züge und Discards' },
      teaches: ['turns'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Now three others sit at the table. Everyone draws a tile and discards one, then the player to the right goes.',
            de: 'Jetzt sitzen drei andere am Tisch. Jeder zieht einen Stein und wirft einen ab, dann ist rechts dran.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Discards stay in front of the player who threw them. Everyone can read them.',
            de: 'Abgeworfene Steine bleiben vor dem Spieler liegen. Alle können sie lesen.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Play your first hand at the table.',
            de: 'Spiele deine erste Hand am Tisch.',
          },
          script: {
            hands: ['234m678p45s99m136z'],
            draws: '7s9p4z1p8s5z2z1s9s2p8m1p6s',
            dora: '2z',
            ura: '2z',
          },
          moves: [
            {
              say: {
                en: 'You drew {7s}. {1z} fits nothing: tap it twice.',
                de: 'Du hast {7s} gezogen. {1z} passt zu nichts: tippe zweimal darauf.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Everyone had a turn. Now throw {3z}.',
                de: 'Alle waren dran. Wirf jetzt {3z} ab.',
              },
              move: { discard: '3z' },
            },
            {
              say: {
                en: '{789s} is done. Throw {6z} and one tile is missing.',
                de: '{789s} ist fertig. Wirf {6z} ab, dann fehlt nur noch ein Stein.',
              },
              move: { discard: '6z' },
            },
            {
              say: { en: 'You drew {6s}: Tsumo!', de: 'Du hast {6s} gezogen: Tsumo!' },
              move: { press: 'tsumo' },
            },
          ],
        },
      ],
    },
    {
      id: 'ron-tsumo',
      title: { en: 'Ron and Tsumo', de: 'Ron und Tsumo' },
      teaches: ['ron-tsumo'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[tsumo]]: you draw the last tile yourself. [[ron]]: someone else discards it, and you take it.',
            de: '[[tsumo]]: Du ziehst den letzten Stein selbst. [[ron]]: Jemand anderes wirft ihn ab, und du nimmst ihn.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Your hand needs {5s} or {8s}. Wait for someone to throw one.',
            de: 'Deine Hand braucht {5s} oder {8s}. Warte, bis jemand eine abwirft.',
          },
          script: { hands: ['234567m34588p67s'], draws: '1z9m8s', dora: '2z', ura: '2z' },
          moves: [
            {
              say: {
                en: '{1z} does not help. Discard it and watch the others.',
                de: '{1z} hilft nicht. Wirf es ab und achte auf die anderen.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'There is {8s}! Press Ron.',
                de: 'Da ist {8s}! Drücke Ron.',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: { en: 'You win by Ron. Who pays?', de: 'Du gewinnst mit Ron. Wer zahlt?' },
          options: [
            {
              label: { en: 'Only whoever threw the tile', de: 'Nur wer den Stein abgeworfen hat' },
            },
            { label: { en: 'All three together', de: 'Alle drei zusammen' } },
            { label: { en: 'The dealer', de: 'Der Dealer' } },
          ],
          why: {
            en: 'Ron: one player pays everything. Tsumo: all others share.',
            de: 'Ron: Einer zahlt alles. Tsumo: Alle anderen teilen es sich.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Closed hand, no Riichi, no other yaku. How can you win?',
            de: 'Geschlossene Hand, kein Riichi, kein anderer Yaku. Wie kannst du gewinnen?',
          },
          options: [
            { label: { en: 'Only by Tsumo', de: 'Nur mit Tsumo' } },
            { label: { en: 'Only by Ron', de: 'Nur mit Ron' } },
            { label: { en: 'Both ways', de: 'Mit beidem' } },
          ],
          why: {
            en: '[[menzen-tsumo]] is a yaku. Ron alone is not.',
            de: '[[menzen-tsumo]] ist ein Yaku. Ron allein ist keiner.',
          },
        },
      ],
    },
    {
      id: 'furiten',
      title: { en: 'Furiten', de: 'Furiten' },
      teaches: ['furiten'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[furiten]]: a tile you wait for lies in your own discards. Then Ron is forbidden.',
            de: '[[furiten]]: Ein Stein, auf den du wartest, liegt in deinen eigenen Discards. Dann ist Ron verboten.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'See it happen once, then it sticks.',
            de: 'Erlebe es einmal, dann sitzt es.',
          },
          script: {
            hands: ['234567m3458p68s1z'],
            draws: '8p9m9p4z7s5s1m2z5s',
            dora: '2z',
            ura: '2z',
          },
          moves: [
            {
              say: {
                en: 'You have your pair now. Throw {8s}.',
                de: 'Dein Paar ist da. Wirf {8s} ab.',
              },
              move: { discard: '8s' },
            },
            {
              say: {
                en: 'Throw {1z}. You then wait for {5s} and {8s}, but your own {8s} is already out there.',
                de: 'Wirf {1z} ab. Dann wartest du auf {5s} und {8s}, aber deine eigene {8s} liegt schon da.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Right threw {5s}, and you got no Ron: Furiten. Tsumo still works, so take it.',
                de: 'Rechts hat {5s} abgeworfen, und du bekamst kein Ron: Furiten. Tsumo geht trotzdem, also nimm es.',
              },
              move: { press: 'tsumo' },
            },
          ],
        },
        {
          type: 'say',
          text: {
            en: 'Skip a winning tile and you are Furiten until your next discard. After Riichi, it lasts for the whole hand.',
            de: 'Lässt du einen Siegstein aus, bist du bis zu deinem nächsten Discard Furiten. Nach Riichi gilt es für die ganze Hand.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You wait for {3m} and {6m}, but threw {6m} earlier. Someone throws {3m}: Ron?',
            de: 'Du wartest auf {3m} und {6m}, hast {6m} aber früher abgeworfen. Jemand wirft {3m} ab: Ron?',
          },
          options: [
            {
              label: {
                en: 'No, the whole wait is blocked',
                de: 'Nein, der ganze Wait ist gesperrt',
              },
            },
            { label: { en: 'Yes, only {6m} is blocked', de: 'Ja, nur {6m} ist gesperrt' } },
            {
              label: { en: 'Yes, if the hand is closed', de: 'Ja, wenn die Hand geschlossen ist' },
            },
          ],
          why: {
            en: 'One waiting tile in your discards blocks all of them.',
            de: 'Ein einziger davon in deinen Discards sperrt alle.',
          },
        },
      ],
    },
    {
      id: 'riichi-table',
      title: { en: 'Riichi at the table', de: 'Riichi am Tisch' },
      teaches: ['riichi-table'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Riichi costs a 1,000 point stick. The next winner takes every stick on the table.',
            de: 'Riichi kostet einen Stab im Wert von 1.000 Punkten. Wer als Nächstes gewinnt, bekommt alle Stäbe auf dem Tisch.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Win within one turn after Riichi for [[ippatsu]], one more han.',
            de: 'Gewinnst du innerhalb einer Runde nach Riichi, gibt es [[ippatsu]], ein Han mehr.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Declare Riichi against the others.',
            de: 'Erkläre Riichi gegen die anderen.',
          },
          script: {
            hands: ['123567m34599p6s2z'],
            draws: '1z3z9m4z7s1p4z8s',
            dora: '1z',
            ura: '3z',
          },
          moves: [
            {
              say: { en: 'Nothing yet. Throw {1z}.', de: 'Noch nichts. Wirf {1z} ab.' },
              move: { discard: '1z' },
            },
            {
              say: {
                en: '{7s} makes you ready. Press Riichi, then throw {2z}.',
                de: 'Mit {7s} bist du bereit. Drücke Riichi und wirf dann {2z} ab.',
              },
              move: { discard: '2z', riichi: true },
            },
            {
              say: {
                en: '{8s} within one turn. Ron!',
                de: '{8s} innerhalb einer Runde. Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'table',
          text: {
            en: 'Riichi also has a danger. Watch what happens here.',
            de: 'Riichi hat auch eine Gefahr. Sieh dir an, was hier passiert.',
          },
          script: {
            hands: ['66m123789p78s111z', '234678m56p22345s'],
            draws: '2z9m4z2z3z5z9m4z4p',
            dora: '1z',
            ura: '3z',
          },
          rivalRiichi: { seat: 1, turn: 2 },
          moves: [
            {
              say: { en: 'Throw {2z}.', de: 'Wirf {2z} ab.' },
              move: { discard: '2z' },
            },
            {
              say: {
                en: 'You are ready. Press Riichi and throw {3z}.',
                de: 'Du bist bereit. Drücke Riichi und wirf {3z} ab.',
              },
              move: { discard: '3z', riichi: true },
            },
          ],
          ending: {
            en: 'Right declared Riichi too. You drew {4p}, had to throw it, and paid.',
            de: 'Rechts hat auch Riichi erklärt. Du hast {4p} gezogen, musstest es abwerfen und hast bezahlt.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'After Riichi you draw a dangerous tile that does not win. What now?',
            de: 'Nach Riichi ziehst du einen gefährlichen Stein, mit dem du nicht gewinnst. Was nun?',
          },
          options: [
            { label: { en: 'You must discard it', de: 'Du musst ihn abwerfen' } },
            { label: { en: 'You may keep it', de: 'Du darfst ihn behalten' } },
            { label: { en: 'You may take Riichi back', de: 'Du darfst Riichi zurücknehmen' } },
          ],
          why: {
            en: 'That is the real price of Riichi.',
            de: 'Das ist der wahre Preis von Riichi.',
          },
        },
      ],
    },
    {
      id: 'dora',
      title: { en: 'Dora', de: 'Dora' },
      teaches: ['dora'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'The open tile beside the table is the [[dora|dora indicator]]. The tile after it is dora: here {7p} shows {8p}.',
            de: 'Der offene Stein neben dem Tisch ist der [[dora|Dora Indicator]]. Der Stein danach ist Dora: Hier zeigt {7p} auf {8p}.',
          },
          tiles: ['7p|8p'],
        },
        {
          type: 'say',
          text: {
            en: 'Each dora in your hand is 1 han. Red fives always count as dora too.',
            de: 'Jede Dora in deiner Hand bringt 1 Han. Rote Fünfer zählen immer auch als Dora.',
          },
          tiles: ['0m|0p|0s'],
        },
        {
          type: 'pick',
          text: {
            en: 'The indicator is {9m}. What is dora?',
            de: 'Der Indicator ist {9m}. Was ist Dora?',
          },
          options: [{ tiles: '1m' }, { tiles: '9m' }, { tiles: '8m' }],
          why: {
            en: 'After 9 comes 1 again. Winds go {1234z}, dragons go {567z}.',
            de: 'Nach 9 kommt wieder 1. Winds laufen {1234z}, Dragons laufen {567z}.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Win with Riichi and you also see the [[uradora]], a hidden second indicator.',
            de: 'Gewinnst du mit Riichi, siehst du auch die [[uradora]], einen zweiten, verdeckten Indicator.',
          },
          script: {
            hands: ['123567m34099p6s2z'],
            draws: '1z3z9m4z7s1p4z2m5s',
            dora: '8p',
            ura: '2m',
          },
          moves: [
            {
              say: {
                en: 'The indicator is {8p}, so your pair {99p} is worth 2 han. Throw {1z}.',
                de: 'Der Indicator ist {8p}, also bringt dein Paar {99p} 2 Han. Wirf {1z} ab.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Press Riichi and throw {2z}.',
                de: 'Drücke Riichi und wirf {2z} ab.',
              },
              move: { discard: '2z', riichi: true },
            },
            {
              say: {
                en: 'Tsumo! Then count the dora.',
                de: 'Tsumo! Zähle danach die Dora.',
              },
              move: { press: 'tsumo' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'Three dora, but no yaku. Can you win?',
            de: 'Drei Dora, aber kein Yaku. Kannst du gewinnen?',
          },
          options: [
            { label: { en: 'No', de: 'Nein' } },
            { label: { en: 'Yes, 3 han are enough', de: 'Ja, 3 Han reichen' } },
            { label: { en: 'Only by Ron', de: 'Nur mit Ron' } },
          ],
          why: {
            en: 'Dora add han, but they are no yaku.',
            de: 'Dora bringen Han, sind aber kein Yaku.',
          },
        },
      ],
    },
  ],
};
