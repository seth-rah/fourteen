import type { Stage } from '../types';

export const stageD: Stage = {
  id: 'd',
  title: { en: 'Playing against others', de: 'Gegen andere spielen' },
  goal: {
    en: 'Take turns at the table, win with someone else’s discard and declare Riichi.',
    de: 'Spiele reihum am Tisch, gewinne mit einem fremden Abwurf und erkläre Riichi.',
  },
  lessons: [
    {
      id: 'turns',
      title: { en: 'Turns and discards', de: 'Züge und Abwürfe' },
      teaches: ['turns'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Now there are three others at the table. Everyone draws a tile and discards one, then it’s the next player’s turn, to the right.',
            de: 'Jetzt sitzen drei andere mit am Tisch. Jeder zieht einen Stein und wirft einen ab, dann geht es rechts weiter.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Your discards stay in front of you, where everyone can see them.',
            de: 'Was du abwirfst, bleibt offen vor dir liegen, und alle können es sehen.',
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
                en: 'You drew {7s}. {1z} doesn’t go with anything, so tap it twice.',
                de: 'Du hast {7s} gezogen. {1z} passt zu nichts, also tippe zweimal darauf.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Everyone has had a turn. Now throw {3z}.',
                de: 'Alle waren dran. Wirf jetzt {3z} ab.',
              },
              move: { discard: '3z' },
            },
            {
              say: {
                en: '{789s} is finished. Throw {6z}, then only one tile is missing.',
                de: '{789s} ist fertig. Wirf {6z} ab, dann fehlt nur noch ein Stein.',
              },
              move: { discard: '6z' },
            },
            {
              say: {
                en: 'You drew {6s}. That’s Tsumo!',
                de: 'Du hast {6s} gezogen. Das ist Tsumo!',
              },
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
            en: 'If you draw the last tile yourself, it’s called [[tsumo]]. If someone else discards it and you take it, it’s [[ron]].',
            de: 'Ziehst du den letzten Stein selbst, heißt das [[tsumo]]. Wirft ihn jemand anderes ab und du nimmst ihn, heißt es [[ron]].',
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
                en: '{1z} doesn’t help you. Discard it and see what the others throw.',
                de: '{1z} hilft dir nicht. Wirf ihn ab und schau, was die anderen abwerfen.',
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
              label: {
                en: 'Only the player who threw the tile',
                de: 'Nur wer den Stein abgeworfen hat',
              },
            },
            { label: { en: 'All three together', de: 'Alle drei zusammen' } },
            { label: { en: 'The dealer', de: 'Der Geber' } },
          ],
          why: {
            en: 'With Ron, one player pays everything. With Tsumo, everyone else shares it.',
            de: 'Bei Ron zahlt einer alles. Bei Tsumo teilen es sich alle anderen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Your hand is closed, but you have no Riichi and no other yaku. How can you win?',
            de: 'Deine Hand ist geschlossen, aber du hast kein Riichi und keinen anderen Yaku. Wie kannst du gewinnen?',
          },
          options: [
            { label: { en: 'Only by Tsumo', de: 'Nur mit Tsumo' } },
            { label: { en: 'Only by Ron', de: 'Nur mit Ron' } },
            { label: { en: 'Both ways', de: 'Mit beidem' } },
          ],
          why: {
            en: 'If you draw the tile yourself, you get the yaku [[menzen-tsumo]]. Ron doesn’t give you one.',
            de: 'Ziehst du den Stein selbst, bekommst du den Yaku [[menzen-tsumo]]. Bei Ron bekommst du keinen.',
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
            en: 'If a tile you’re waiting for is among your own discards, you’re [[furiten]]. Then you can’t win by Ron.',
            de: 'Liegt ein Stein, auf den du wartest, in deinen eigenen Abwürfen, bist du [[furiten]]. Dann kannst du nicht mit Ron gewinnen.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'In this hand you’ll see how that happens.',
            de: 'In dieser Hand siehst du, wie das passiert.',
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
                en: 'You have your pair now, so throw {8s}.',
                de: 'Dein Paar hast du jetzt, also wirf {8s} ab.',
              },
              move: { discard: '8s' },
            },
            {
              say: {
                en: 'Throw {1z}. Then you’re waiting for {5s} and {8s}, but you already threw {8s} yourself.',
                de: 'Wirf {1z} ab. Dann wartest du auf {5s} und {8s}, aber {8s} hast du selbst schon abgeworfen.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Right threw {5s}, but you’re Furiten, so you couldn’t Ron. Tsumo still works, so take it.',
                de: 'Rechts hat {5s} abgeworfen, aber du bist Furiten und konntest kein Ron machen. Tsumo geht trotzdem, also nimm es.',
              },
              move: { press: 'tsumo' },
            },
          ],
        },
        {
          type: 'say',
          text: {
            en: 'If you skip a winning tile, you’re Furiten until your next discard. After Riichi it lasts until the end of the hand.',
            de: 'Lässt du einen Siegstein liegen, bist du bis zu deinem nächsten Abwurf Furiten. Nach Riichi bleibt das bis zum Ende der Hand so.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You’re waiting for {3m} and {6m}, but you already threw {6m}. Can you Ron if someone throws {3m}?',
            de: 'Du wartest auf {3m} und {6m}, hast {6m} aber schon abgeworfen. Kannst du Ron machen, wenn jemand {3m} abwirft?',
          },
          options: [
            {
              label: {
                en: 'No, both are blocked',
                de: 'Nein, beide sind gesperrt',
              },
            },
            { label: { en: 'Yes, only {6m} is blocked', de: 'Ja, nur {6m} ist gesperrt' } },
            {
              label: { en: 'Yes, if the hand is closed', de: 'Ja, wenn die Hand geschlossen ist' },
            },
          ],
          why: {
            en: 'If you threw one of the tiles you’re waiting for, you can’t Ron any of them.',
            de: 'Hast du einen deiner Wartesteine selbst abgeworfen, geht Ron auf keinen davon.',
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
            en: 'Declaring Riichi costs you a 1,000 point stick. Whoever wins next gets all the sticks on the table.',
            de: 'Riichi kostet dich einen Stab, der 1.000 Punkte wert ist. Wer als Nächstes gewinnt, bekommt alle Stäbe auf dem Tisch.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'If you win within one turn after Riichi, you also get [[ippatsu]]. That’s one more han.',
            de: 'Gewinnst du innerhalb einer Runde nach Riichi, bekommst du noch [[ippatsu]] dazu. Das ist ein Han mehr.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Now declare Riichi against the others.',
            de: 'Erkläre jetzt Riichi gegen die anderen.',
          },
          script: {
            hands: ['123567m34599p6s2z'],
            draws: '1z3z9m4z7s1p4z8s',
            dora: '1z',
            ura: '3z',
          },
          moves: [
            {
              say: {
                en: 'Nothing useful yet. Throw {1z}.',
                de: 'Noch nichts dabei. Wirf {1z} ab.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'With {7s} only one tile is missing. Press Riichi, then throw {2z}.',
                de: 'Mit {7s} fehlt nur noch ein Stein. Drücke Riichi und wirf dann {2z} ab.',
              },
              move: { discard: '2z', riichi: true },
            },
            {
              say: {
                en: 'There’s {8s}, and it only took one turn. Ron!',
                de: 'Da ist {8s}, und das gleich in der ersten Runde. Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'table',
          text: {
            en: 'Riichi can also go wrong. This hand shows you how.',
            de: 'Riichi kann auch schiefgehen. In dieser Hand siehst du, wie.',
          },
          script: {
            hands: ['66m123789p7s111z3z', '234678m56p22345s'],
            draws: '2z9m4z2z8s5z9m4z4p',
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
                en: 'Only one tile is missing. Press Riichi and throw {3z}.',
                de: 'Es fehlt nur noch ein Stein. Drücke Riichi und wirf {3z} ab.',
              },
              move: { discard: '3z', riichi: true },
            },
          ],
          ending: {
            en: 'Right declared Riichi too. You drew {4p} and had to throw it, and Right won with it.',
            de: 'Rechts hat auch Riichi erklärt. Du hast {4p} gezogen und musstest den Stein abwerfen, und Rechts hat damit gewonnen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'After Riichi you draw a tile that looks dangerous and doesn’t help you. What now?',
            de: 'Nach Riichi ziehst du einen Stein, der gefährlich aussieht und dir nichts bringt. Was nun?',
          },
          options: [
            { label: { en: 'You have to discard it', de: 'Du musst ihn abwerfen' } },
            { label: { en: 'You can keep it', de: 'Du darfst ihn behalten' } },
            { label: { en: 'You can take Riichi back', de: 'Du darfst Riichi zurücknehmen' } },
          ],
          why: {
            en: 'After Riichi you can’t choose what you discard any more.',
            de: 'Nach Riichi kannst du dir nicht mehr aussuchen, was du abwirfst.',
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
            en: 'The open tile next to the table is the [[dora|dora indicator]]. Dora is always the tile after it, so {7p} means {8p}.',
            de: 'Der offene Stein neben dem Tisch ist der [[dora|Dora-Anzeiger]]. Dora ist immer der Stein danach, bei {7p} also {8p}.',
          },
          tiles: ['7p|8p'],
        },
        {
          type: 'say',
          text: {
            en: 'Every dora in your hand is worth 1 han. Red fives always count as dora too.',
            de: 'Jede Dora in deiner Hand bringt 1 Han. Rote Fünfer zählen immer auch als Dora.',
          },
          tiles: ['0m|0p|0s'],
        },
        {
          type: 'pick',
          text: {
            en: 'The indicator is {9m}. Which tile is dora?',
            de: 'Der Anzeiger ist {9m}. Welcher Stein ist Dora?',
          },
          options: [{ tiles: '1m' }, { tiles: '9m' }, { tiles: '8m' }],
          why: {
            en: 'After 9 it starts again at 1. Winds go {1234z} and dragons go {567z}.',
            de: 'Nach der 9 geht es wieder mit der 1 los. Bei den Winden geht es {1234z}, bei den Drachen {567z}.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'If you win with Riichi, a second, hidden indicator is turned over too. The dora you get from it is called [[uradora]].',
            de: 'Gewinnst du mit Riichi, wird noch ein zweiter, verdeckter Anzeiger umgedreht. Die Dora davon heißt [[uradora]].',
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
                de: 'Der Anzeiger ist {8p}, also bringt dein Paar {99p} 2 Han. Wirf {1z} ab.',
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
                en: 'Tsumo! Now count your dora.',
                de: 'Tsumo! Zähl jetzt deine Dora.',
              },
              move: { press: 'tsumo' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'You have three dora but no yaku. Can you win?',
            de: 'Du hast drei Dora, aber keinen Yaku. Kannst du gewinnen?',
          },
          options: [
            { label: { en: 'No', de: 'Nein' } },
            { label: { en: 'Yes, 3 han are enough', de: 'Ja, 3 Han reichen' } },
            { label: { en: 'Only by Ron', de: 'Nur mit Ron' } },
          ],
          why: {
            en: 'Dora give you han, but they don’t count as a yaku.',
            de: 'Dora bringen dir Han, zählen aber nicht als Yaku.',
          },
        },
      ],
    },
  ],
};
