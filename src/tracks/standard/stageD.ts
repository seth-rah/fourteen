import type { Stage } from '../types';

export const stageD: Stage = {
  id: 'd',
  title: { en: 'Playing against others', de: 'Gegen andere spielen' },
  goal: {
    en: 'Take turns at the table, win with someone else’s discard and declare Riichi.',
    de: 'Spiele Zug um Zug am Tisch, gewinne mit dem Abwurf eines Gegners und sage Riichi an.',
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
            de: 'Nun spielst du gegen drei Gegner. Wer an der Reihe ist, zieht einen Stein und wirft einen ab, dann folgt die Person rechts daneben.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Your discards stay in front of you, where everyone can see them.',
            de: 'Deine Abwürfe bleiben offen vor dir liegen, sodass alle sie sehen können.',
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
                en: 'You drew {7s}. {1z} is a loose tile, so tap it twice.',
                de: 'Du hast {7s} gezogen. Wirf den Einzelstein {1z} ab, indem du ihn zweimal antippst.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Everyone has had a turn. Now throw {3z}.',
                de: 'Alle Gegner waren an der Reihe. Wirf nun {3z} ab.',
              },
              move: { discard: '3z' },
            },
            {
              say: {
                en: '{789s} is finished. Throw {6z}, then only one tile is missing.',
                de: '{789s} ist vollständig. Wirf {6z} ab, dann fehlt dir nur noch ein Stein.',
              },
              move: { discard: '6z' },
            },
            {
              say: {
                en: 'You drew {6s}. That’s Tsumo!',
                de: 'Du hast {6s} gezogen, und deine Hand ist vollständig. Drücke Tsumo!',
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
            de: 'Ziehst du den letzten Stein selbst, gewinnst du mit [[tsumo]]. Ist es der Abwurf eines Gegners, gewinnst du mit [[ron]].',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Your hand needs {5s} or {8s}. Wait for someone to throw one.',
            de: 'Deiner Hand fehlt {5s} oder {8s}. Warte, bis jemand einen dieser Steine abwirft.',
          },
          script: { hands: ['234567m34588p67s'], draws: '1z9m8s', dora: '2z', ura: '2z' },
          moves: [
            {
              say: {
                en: '{1z} doesn’t help you. Discard it and see what the others throw.',
                de: '{1z} nützt dir nichts. Wirf ihn ab und achte darauf, was die anderen abwerfen.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'There is {8s}! Press Ron.',
                de: '{8s} wurde abgeworfen! Drücke Ron.',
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
            {
              label: { en: 'All three together', de: 'Alle drei zusammen' },
              whyNot: {
                en: 'All three only pay if you win by Tsumo.',
                de: 'Alle drei zahlen nur, wenn du mit Tsumo gewinnst.',
              },
            },
            {
              label: { en: 'The dealer', de: 'Der Geber' },
              whyNot: {
                en: 'The dealer only pays if they were the one who threw the tile.',
                de: 'Der Geber zahlt nur, wenn er den Stein selbst abgeworfen hat.',
              },
            },
          ],
          why: {
            en: 'Whoever threw the winning tile pays for everything.',
            de: 'Wer den Gewinnstein abgeworfen hat, zahlt den gesamten Betrag allein.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Your hand is closed, but you have no Riichi and no other yaku. How can you win?',
            de: 'Deine Hand ist geschlossen, enthält aber keinen Yaku, und Riichi hast du nicht angesagt. Wie kannst du gewinnen?',
          },
          options: [
            { label: { en: 'Only by Tsumo', de: 'Nur mit Tsumo' } },
            {
              label: { en: 'Only by Ron', de: 'Nur mit Ron' },
              whyNot: {
                en: 'Ron doesn’t give you a yaku, so you couldn’t take the tile.',
                de: 'Ron bringt dir keinen Yaku, daher dürftest du den Stein nicht nehmen.',
              },
            },
            {
              label: { en: 'Both ways', de: 'Mit beidem' },
              whyNot: {
                en: 'Tsumo works, but Ron doesn’t. There you’d still have no yaku.',
                de: 'Mit Tsumo ja, mit Ron nicht. Bei Ron hättest du weiterhin keinen Yaku.',
              },
            },
          ],
          why: {
            en: 'If you draw the last tile yourself, you get the yaku [[menzen-tsumo]].',
            de: 'Ziehst du den letzten Stein selbst, erhältst du den Yaku [[menzen-tsumo]].',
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
            de: 'Hast du einen deiner Wartesteine selbst abgeworfen, bist du [[furiten]]. Mit Ron kannst du dann nicht gewinnen.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'In this hand you’ll see how that happens.',
            de: 'Diese Hand zeigt dir, wie es dazu kommt.',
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
                de: 'Dein Paar ist nun vollständig. Wirf {8s} ab.',
              },
              move: { discard: '8s' },
            },
            {
              say: {
                en: 'Throw {1z}. Then you’re waiting for {5s} and {8s}, but you already threw {8s} yourself.',
                de: 'Wirf {1z} ab. Nun wartest du auf {5s} und {8s}, hast {8s} aber selbst schon abgeworfen.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Right threw {5s}, but you’re Furiten, so you couldn’t Ron. Tsumo still works, so take it.',
                de: 'Der Gegner rechts hat {5s} abgeworfen, aber wegen Furiten war kein Ron möglich. Nun hast du selbst den passenden Stein gezogen: Drücke Tsumo.',
              },
              move: { press: 'tsumo' },
            },
          ],
        },
        {
          type: 'say',
          text: {
            en: 'If you skip a winning tile, you’re Furiten until your next discard. After Riichi it lasts until the end of the hand.',
            de: 'Verzichtest du auf einen Gewinnstein, bist du bis zu deinem nächsten Abwurf Furiten. Nach Riichi gilt das bis zum Ende der Hand.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You’re waiting for {3m} and {6m}, but you already threw {6m}. Can you Ron if someone throws {3m}?',
            de: 'Du wartest auf {3m} und {6m}, hast {6m} aber schon abgeworfen. Darfst du Ron rufen, wenn jemand {3m} abwirft?',
          },
          options: [
            {
              label: {
                en: 'No, both are blocked',
                de: 'Nein, beide sind gesperrt',
              },
            },
            {
              label: { en: 'Yes, only {6m} is blocked', de: 'Ja, nur {6m} ist gesperrt' },
              whyNot: {
                en: 'Furiten blocks your whole wait, not only the tile you threw.',
                de: 'Furiten sperrt alle deine Wartesteine, nicht nur den abgeworfenen.',
              },
            },
            {
              label: { en: 'Yes, if the hand is closed', de: 'Ja, wenn die Hand geschlossen ist' },
              whyNot: {
                en: 'Furiten works the same way for closed and open hands.',
                de: 'Furiten gilt für geschlossene und offene Hände gleichermaßen.',
              },
            },
          ],
          why: {
            en: 'You threw one of the tiles you’re waiting for, so you can’t Ron any of them. Tsumo still works.',
            de: 'Du hast einen deiner Wartesteine abgeworfen, daher ist Ron mit keinem von ihnen erlaubt. Tsumo bleibt möglich.',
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
            de: 'Für die Ansage von Riichi legst du einen Stab im Wert von 1.000 Punkten auf den Tisch. Wer als Nächstes gewinnt, erhält alle Stäbe.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'If you win within one turn after Riichi, you also get [[ippatsu]]. That’s one more han.',
            de: 'Gewinnst du spätestens in deinem nächsten Zug nach Riichi, erhältst du zusätzlich [[ippatsu]]. Das bringt 1 weiteres Han.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Now declare Riichi against the others.',
            de: 'Sage nun am Tisch Riichi an.',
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
                de: 'Bisher war kein nützlicher Stein dabei. Wirf {1z} ab.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'With {7s} only one tile is missing. Press Riichi, then throw {2z}.',
                de: 'Dank {7s} fehlt dir nur noch ein Stein. Drücke Riichi und wirf dann {2z} ab.',
              },
              move: { discard: '2z', riichi: true },
            },
            {
              say: {
                en: 'There’s {8s}, and it only took one turn. Ron!',
                de: '{8s} kommt schon vor deinem nächsten Zug. Drücke Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'table',
          text: {
            en: 'Riichi can also go wrong. This hand shows you how.',
            de: 'Riichi birgt auch ein Risiko. Diese Hand zeigt dir, welches.',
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
                de: 'Dir fehlt nur noch ein Stein. Drücke Riichi und wirf {3z} ab.',
              },
              move: { discard: '3z', riichi: true },
            },
          ],
          ending: {
            en: 'Right declared Riichi too. You drew {4p} and had to throw it, and Right won with it.',
            de: 'Auch der Gegner rechts hat Riichi angesagt. Du musstest den gezogenen {4p} abwerfen, und er hat damit gewonnen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'After Riichi you draw a tile that looks dangerous and doesn’t help you. What now?',
            de: 'Du hast Riichi angesagt und ziehst einen Stein, der gefährlich wirkt und dir nichts nützt. Was gilt jetzt?',
          },
          options: [
            { label: { en: 'You have to discard it', de: 'Du musst ihn abwerfen' } },
            {
              label: { en: 'You can keep it', de: 'Du darfst ihn behalten' },
              whyNot: {
                en: 'To keep it, you’d have to change your hand. That isn’t allowed after Riichi.',
                de: 'Dafür müsstest du deine Hand ändern, und das ist nach Riichi nicht erlaubt.',
              },
            },
            {
              label: { en: 'You can take Riichi back', de: 'Du darfst Riichi zurücknehmen' },
              whyNot: {
                en: 'Riichi can’t be taken back. It lasts until the end of the hand.',
                de: 'Riichi lässt sich nicht zurücknehmen. Es gilt bis zum Ende der Hand.',
              },
            },
          ],
          why: {
            en: 'After Riichi you discard every tile you draw, unless it wins.',
            de: 'Nach Riichi wirfst du jeden gezogenen Stein ab, mit dem du nicht gewinnst.',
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
            de: 'Der aufgedeckte Stein neben dem Tisch ist der [[dora|Dora-Anzeiger]]. Dora ist immer der darauffolgende Stein, bei {7p} also {8p}.',
          },
          tiles: ['7p|8p'],
        },
        {
          type: 'say',
          text: {
            en: 'Every dora in your hand is worth 1 han. Red fives always count as dora too.',
            de: 'Jede Dora in deiner Hand bringt 1 Han. Rote Fünfen zählen immer als Dora.',
          },
          tiles: ['0m|0p|0s'],
        },
        {
          type: 'pick',
          text: {
            en: 'The indicator is {9m}. Which tile is dora?',
            de: 'Der Anzeiger ist {9m}. Welcher Stein ist Dora?',
          },
          options: [
            { tiles: '1m' },
            {
              tiles: '9m',
              whyNot: {
                en: '{9m} is the indicator itself, and that one only points to the dora.',
                de: '{9m} ist der Anzeiger selbst. Er weist nur auf die Dora hin.',
              },
            },
            {
              tiles: '8m',
              whyNot: {
                en: '{8m} comes before the indicator, but dora is the tile after it.',
                de: '{8m} kommt vor dem Anzeiger, Dora ist aber der Stein danach.',
              },
            },
          ],
          why: {
            en: 'After 9 it starts again at 1. Winds go {1234z} and dragons go {567z}.',
            de: 'Auf die 9 folgt wieder die 1. Bei den Winden gilt die Reihenfolge {1234z}, bei den Drachen {567z}.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'If you win with Riichi, a second, hidden indicator is turned over. The dora from that one is called [[uradora]].',
            de: 'Gewinnst du mit Riichi, wird ein zweiter, verdeckter Anzeiger aufgedeckt. Die Dora, auf die er weist, heißt [[uradora]].',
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
                de: 'Der Anzeiger ist {8p}, dein Paar {99p} bringt also 2 Han. Wirf {1z} ab.',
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
                en: 'Press Tsumo, then count your dora.',
                de: 'Drücke Tsumo und zähle dann deine Dora.',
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
            {
              label: { en: 'Yes, 3 han are enough', de: 'Ja, 3 Han genügen' },
              whyNot: {
                en: 'The han only count once you have a yaku.',
                de: 'Die Han zählen erst, wenn du einen Yaku hast.',
              },
            },
            {
              label: { en: 'Only by Ron', de: 'Nur mit Ron' },
              whyNot: {
                en: 'Ron needs a yaku too, just like any other win.',
                de: 'Auch für Ron brauchst du einen Yaku, wie für jeden Sieg.',
              },
            },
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
