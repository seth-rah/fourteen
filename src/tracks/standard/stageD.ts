import type { Stage } from '../types';

export const stageD: Stage = {
  id: 'd',
  title: { en: 'Playing against others', de: 'Gegen andere spielen' },
  goal: {
    en: 'Take turns at the table, win with someone else’s discard and declare Riichi. Then play your first full game.',
    de: 'Spiele Zug um Zug am Tisch, gewinne mit dem Abwurf eines Gegners und sage Riichi an. Danach spielst du deine erste ganze Partie.',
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
            en: 'Now you play against three others. Each player draws a tile and discards a tile, then the player to the right has a turn.',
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
                en: 'You drew {7s}. {1z} is a loose tile, so tap {1z} twice to discard it.',
                de: 'Du hast {7s} gezogen. Wirf den Einzelstein {1z} ab, indem du ihn zweimal antippst.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'The other three had their turns, and now it’s your turn again. Discard {3z}.',
                de: 'Alle Gegner waren an der Reihe, nun bist wieder du dran. Wirf {3z} ab.',
              },
              move: { discard: '3z' },
            },
            {
              say: {
                en: '{789s} is finished. Discard {6z}, then only one tile is missing.',
                de: '{789s} ist vollständig. Wirf {6z} ab, dann fehlt dir nur noch ein Stein.',
              },
              move: { discard: '6z' },
            },
            {
              say: {
                en: 'You drew {6s}, and your hand is complete. Press Tsumo!',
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
            en: 'If you draw the last tile yourself, you win by [[tsumo]]. If someone else discards the last tile you need, you win by [[ron]].',
            de: 'Ziehst du den letzten Stein selbst, gewinnst du mit [[tsumo]]. Ist es der Abwurf eines Gegners, gewinnst du mit [[ron]].',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Your hand needs {5s} or {8s}. Wait until somebody discards {5s} or {8s}.',
            de: 'Deiner Hand fehlt {5s} oder {8s}. Warte, bis jemand einen dieser Steine abwirft.',
          },
          script: { hands: ['234567m34588p67s'], draws: '1z9m8s', dora: '2z', ura: '2z' },
          moves: [
            {
              say: {
                en: '{1z} doesn’t help you. Discard it and see what the others discard.',
                de: '{1z} nützt dir nichts. Wirf ihn ab und achte darauf, was die anderen abwerfen.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Someone discarded {8s}, a tile you need! Press Ron.',
                de: '{8s} wurde abgeworfen! Drücke Ron.',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'You win by Ron. Who pays you?',
            de: 'Du gewinnst mit Ron. Wer zahlt dir die Punkte?',
          },
          options: [
            {
              label: {
                en: 'Only the player who discarded the winning tile',
                de: 'Nur wer den Gewinnstein abgeworfen hat',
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
                en: 'The dealer only pays if the dealer discarded the winning tile.',
                de: 'Der Geber zahlt nur, wenn er den Stein selbst abgeworfen hat.',
              },
            },
          ],
          why: {
            en: 'With Ron, whoever discarded the winning tile pays all the points alone.',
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
              label: { en: 'By Ron and by Tsumo', de: 'Mit Ron und mit Tsumo' },
              whyNot: {
                en: 'You can win by Tsumo, but not by Ron. With Ron you’d still have no yaku.',
                de: 'Mit Tsumo kannst du gewinnen, mit Ron nicht. Bei Ron hättest du weiterhin keinen Yaku.',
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
            en: 'If you discarded a tile you’re waiting for, you’re [[furiten]]. Then you can’t Ron with any of your waiting tiles, only Tsumo still works.',
            de: 'Hast du einen deiner Wartesteine selbst abgeworfen, bist du [[furiten]]. Dann ist Ron mit keinem deiner Wartesteine erlaubt, nur Tsumo.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Say you hold {67p} and wait for {5p} and {8p}. If you discarded {8p} earlier, you can’t Ron {5p} either.',
            de: 'Angenommen, du wartest mit {67p} auf {5p} und {8p}. Hast du früher {8p} abgeworfen, ist auch mit {5p} kein Ron erlaubt.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'In this hand you’ll see how you can become Furiten.',
            de: 'Diese Hand zeigt dir, wie man Furiten wird.',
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
                en: 'You drew {8p}, so {88p} is your pair now. Discard {8s}.',
                de: 'Du hast {8p} gezogen, damit ist {88p} dein Paar. Wirf {8s} ab.',
              },
              move: { discard: '8s' },
            },
            {
              say: {
                en: 'Discard {1z}. Then you’re waiting for {5s} and {8s}, but you already discarded {8s} yourself.',
                de: 'Wirf {1z} ab. Nun wartest du auf {5s} und {8s}, hast {8s} aber selbst schon abgeworfen.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'The player on your right discarded {5s}, but you couldn’t Ron, because you discarded {8s} earlier. Now you drew {5s}, so press Tsumo.',
                de: 'Der Gegner rechts hat {5s} abgeworfen, aber Ron war wegen deines {8s} nicht erlaubt. Nun hast du {5s} selbst gezogen: Drücke Tsumo.',
              },
              move: { press: 'tsumo' },
            },
          ],
        },
        {
          type: 'say',
          text: {
            en: 'If you don’t win with a tile you’re waiting for, you’re Furiten until your next discard. After Riichi, you stay Furiten for the whole hand.',
            de: 'Verzichtest du auf einen Gewinnstein, bist du bis zu deinem nächsten Abwurf Furiten. Nach Riichi bleibst du bis zum Ende der Hand Furiten.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You’re waiting for {3m} and {6m}, but you already discarded {6m}. Can you Ron if someone discards {3m}?',
            de: 'Du wartest auf {3m} und {6m}, hast {6m} aber schon abgeworfen. Darfst du Ron rufen, wenn jemand {3m} abwirft?',
          },
          options: [
            {
              label: {
                en: 'No, Ron is blocked for both tiles',
                de: 'Nein, Ron ist mit beiden Steinen gesperrt',
              },
            },
            {
              label: { en: 'Yes, only {6m} is blocked', de: 'Ja, nur {6m} ist gesperrt' },
              whyNot: {
                en: 'Furiten blocks your whole wait, not only the tile you discarded.',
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
            en: 'You discarded one of the tiles you’re waiting for, so you can’t Ron any of them. Tsumo still works.',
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
            en: 'When you declare Riichi, you put a stick worth 1,000 points on the table. Whoever wins next gets all the sticks.',
            de: 'Für die Ansage von Riichi legst du einen Stab im Wert von 1.000 Punkten auf den Tisch. Wer als Nächstes gewinnt, erhält alle Stäbe.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'If you win within one turn after Riichi, you also get [[ippatsu]], which is worth 1 more han.',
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
                en: 'You drew {1z}, which doesn’t help your hand. Discard {1z}.',
                de: 'Du hast {1z} gezogen, doch dieser Stein nützt deiner Hand nichts. Wirf {1z} ab.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'You drew {7s}, and now only one tile is missing. Press Riichi, then tap {2z} twice to discard it.',
                de: 'Dank {7s} fehlt dir nur noch ein Stein. Drücke Riichi und tippe dann zweimal auf {2z}, um ihn abzuwerfen.',
              },
              move: { discard: '2z', riichi: true },
            },
            {
              say: {
                en: 'Someone discarded {8s}, a tile you need, before your next turn. Press Ron!',
                de: '{8s} wurde noch vor deinem nächsten Zug abgeworfen. Drücke Ron!',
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
              say: { en: 'Discard {2z}.', de: 'Wirf {2z} ab.' },
              move: { discard: '2z' },
            },
            {
              say: {
                en: 'Only one tile is missing. Press Riichi, then tap {3z} twice to discard it.',
                de: 'Dir fehlt nur noch ein Stein. Drücke Riichi und tippe dann zweimal auf {3z}, um ihn abzuwerfen.',
              },
              move: { discard: '3z', riichi: true },
            },
          ],
          ending: {
            en: 'The player on your right declared Riichi too. You drew {4p} and had to discard it, and that player won with your {4p}.',
            de: 'Auch der Gegner rechts hat Riichi angesagt. Du musstest den gezogenen {4p} abwerfen, und dieser Gegner hat damit gewonnen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'After Riichi you draw a dangerous tile that doesn’t finish your hand. What do you do with this tile?',
            de: 'Du hast Riichi angesagt und ziehst einen gefährlichen Stein, der deine Hand nicht vollendet. Was machst du mit diesem Stein?',
          },
          options: [
            { label: { en: 'You have to discard it', de: 'Du musst ihn abwerfen' } },
            {
              label: { en: 'You can keep it', de: 'Du darfst ihn behalten' },
              whyNot: {
                en: 'To keep the tile, you’d have to change your hand. Changing your hand isn’t allowed after Riichi.',
                de: 'Um den Stein zu behalten, müsstest du deine Hand ändern. Nach Riichi ist das nicht erlaubt.',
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
            en: 'After Riichi you discard every tile you draw, unless the tile finishes your hand.',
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
            en: 'The open tile next to the table is the [[dora|dora indicator]]. The dora is always the next tile after the indicator: {7p} makes {8p} the dora.',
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
                en: '{9m} is the indicator itself. The indicator only points to the dora.',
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
            en: 'After the 9 comes the 1 again, so {1m} is the dora. The winds go {1234z}, and the dragons go {567z}.',
            de: 'Auf die 9 folgt wieder die 1, also ist {1m} Dora. Bei den Winden gilt die Reihenfolge {1234z}, bei den Drachen {567z}.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'If you win with Riichi, a second, hidden indicator is turned over. The dora it points to is called [[uradora]].',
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
                en: 'The indicator is {8p}, so your pair {99p} is worth 2 han. Discard {1z}.',
                de: 'Der Anzeiger ist {8p}, dein Paar {99p} bringt also 2 Han. Wirf {1z} ab.',
              },
              move: { discard: '1z' },
            },
            {
              say: {
                en: 'Press Riichi, then tap {2z} twice to discard it.',
                de: 'Drücke Riichi und tippe dann zweimal auf {2z}, um ihn abzuwerfen.',
              },
              move: { discard: '2z', riichi: true },
            },
            {
              say: {
                en: 'You drew {5s}, and your hand is complete. Press Tsumo, then count your dora.',
                de: 'Du hast {5s} gezogen, und deine Hand ist vollständig. Drücke Tsumo und zähle dann deine Dora.',
              },
              move: { press: 'tsumo' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'Your hand is complete and has three dora, but no yaku. Can you win?',
            de: 'Deine Hand ist vollständig und enthält drei Dora, aber keinen Yaku. Kannst du gewinnen?',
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
    {
      id: 'closed-game',
      title: { en: 'Your first full game', de: 'Deine erste ganze Partie' },
      teaches: ['closed-game'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Everyone starts with 25,000 points. Whoever has the most points at the end wins.',
            de: 'Alle beginnen mit 25.000 Punkten. Es gewinnt, wer am Ende die meisten Punkte hat.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'The player with the East wind is the [[dealer|dealer]]. Everyone usually gets to be dealer once, and then the game is over.',
            de: 'Wer den Ostwind hat, ist der [[dealer|Geber]]. Normalerweise ist jeder einmal Geber, dann endet die Partie.',
          },
        },
        {
          type: 'match',
          isFirst: true,
          text: {
            en: 'You’re playing against three beginners. The coach explains every move, but you decide.',
            de: 'Du spielst gegen drei Anfänger. Der Coach erklärt dir jeden Zug, die Entscheidung triffst du.',
          },
        },
      ],
    },
  ],
};
