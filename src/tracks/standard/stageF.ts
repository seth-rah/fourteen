import { playWithThree } from '../../content/shortcuts';
import type { Stage } from '../types';

export const stageF: Stage = {
  id: 'f',
  title: { en: 'Ready for a full game', de: 'Bereit für eine ganze Partie' },
  goal: {
    en: 'Learn about draws, defense, points, bigger waits and 3-player rules, then play a whole game with the coach.',
    de: 'Lerne Unentschieden, Verteidigung, Punkte, weitere Wartearten und das Spiel zu dritt kennen. Danach spielst du mit dem Coach eine ganze Partie.',
  },
  lessons: [
    {
      id: 'draws',
      title: { en: 'Draws, dealer, Honba', de: 'Unentschieden, Geber, Honba' },
      teaches: ['draws'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Everyone draws tiles from the wall. If the wall is empty before anyone has won, the hand is a [[ryuukyoku|draw]].',
            de: 'Alle ziehen ihre Steine aus der Mauer. Ist sie aufgebraucht, bevor jemand gewonnen hat, endet die Hand mit einem [[ryuukyoku|Unentschieden]].',
          },
        },
        {
          type: 'say',
          text: {
            en: 'After a draw, players in [[tenpai]] get points from the players who aren’t in Tenpai. That’s 3,000 points in total.',
            de: 'Wer bei einem Unentschieden in [[tenpai]] ist, erhält Punkte von den übrigen Spielern. Insgesamt sind das 3.000 Punkte.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Whoever is East is the [[dealer|dealer]]. If the dealer wins, they get one and a half times the points.',
            de: 'Wer den Ostwind hat, ist der [[dealer|Geber]]. Gewinnt der Geber, erhält er das Anderthalbfache der Punkte.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'The dealer stays the dealer if they win, or if they’re in Tenpai at a draw.',
            de: 'Der Geber bleibt im Amt, wenn er gewinnt oder bei einem Unentschieden in Tenpai ist.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'After a draw, or when the dealer wins, the counter called [[honba]] goes up by 1. Each honba makes the next win worth 300 more points.',
            de: 'Nach einem Unentschieden oder einem Sieg des Gebers steigt der Zähler [[honba]] um 1. Jeder Honba erhöht den nächsten Gewinn um 300 Punkte.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'The wall is empty, and only you are in Tenpai. How many points do you get?',
            de: 'Die Mauer ist aufgebraucht, und nur du bist in Tenpai. Wie viele Punkte erhältst du?',
          },
          options: [
            { label: { en: '3,000 points', de: '3.000 Punkte' } },
            {
              label: { en: 'No points', de: 'Keine Punkte' },
              whyNot: {
                en: 'Nobody won, but a player in Tenpai still gets points.',
                de: 'Gewonnen hat zwar niemand, aber wer in Tenpai ist, erhält trotzdem Punkte.',
              },
            },
            {
              label: { en: '1,000 points', de: '1.000 Punkte' },
              whyNot: {
                en: 'Each of the three other players pays 1,000 points, so you get three times that much.',
                de: 'Jeder der drei Gegner zahlt 1.000 Punkte, du erhältst also dreimal so viel.',
              },
            },
          ],
          why: {
            en: 'The other three players each pay you 1,000 points.',
            de: 'Die drei Gegner zahlen jeweils 1.000 Punkte an dich.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'The dealer wins. Who is the dealer in the next hand?',
            de: 'Der Geber gewinnt. Wer ist in der nächsten Hand Geber?',
          },
          options: [
            { label: { en: 'The same player', de: 'Derselbe Spieler' } },
            {
              label: {
                en: 'The player to the right of the dealer',
                de: 'Der Spieler rechts vom Geber',
              },
              whyNot: {
                en: 'The next player only becomes dealer when the dealer doesn’t win and isn’t in Tenpai at a draw either.',
                de: 'Der nächste Spieler wird erst Geber, wenn der Geber weder gewinnt noch bei einem Unentschieden in Tenpai ist.',
              },
            },
            {
              label: { en: 'Whoever has the most points', de: 'Wer die meisten Punkte hat' },
              whyNot: {
                en: 'The points don’t decide who is dealer. The role goes around the table from player to player.',
                de: 'Die Punkte entscheiden nicht, wer Geber ist. Die Rolle wandert am Tisch reihum.',
              },
            },
          ],
          why: {
            en: 'A dealer who wins is dealer again in the next hand.',
            de: 'Ein Geber, der gewinnt, ist auch in der nächsten Hand Geber.',
          },
        },
      ],
    },
    {
      id: 'defense',
      title: { en: 'Defense', de: 'Verteidigung' },
      teaches: ['defense'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Whoever discards the winning tile pays alone. If your own hand is still far from winning, fold: only discard safe tiles.',
            de: 'Wer den Gewinnstein abwirft, zahlt allein. Bist du noch weit vom Sieg entfernt, steige besser aus: Wirf nur noch sichere Steine ab.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'The safest tiles against a player are the tiles this player has already discarded. These tiles are called [[genbutsu|Genbutsu]].',
            de: 'Am sichersten sind gegen einen Gegner die Steine, die er selbst schon abgeworfen hat. Diese Steine heißen [[genbutsu|Genbutsu]].',
          },
        },
        {
          type: 'say',
          text: {
            en: 'A player who has discarded a tile can’t Ron with the same tile later. That player would be [[furiten]].',
            de: 'Mit einem Stein, den ein Gegner schon abgeworfen hat, kann er später nicht durch Ron gewinnen. Er wäre damit [[furiten]].',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Your hand is bad, and the player on your right is about to declare Riichi. Try not to discard this player’s winning tile.',
            de: 'Deine Hand ist schwach, und der Gegner rechts sagt gleich Riichi an. Versuche, seinen Gewinnstein nicht abzuwerfen.',
          },
          script: {
            hands: ['2589m147p368s123z', '234678m56p22345s'],
            draws: '4z9m4z3z6z1p5z2z5s8s7z1z6m',
            dora: '1z',
            ura: '3z',
          },
          rivalRiichi: { seat: 1, turn: 2 },
          moves: [
            {
              say: { en: 'Discard {4z} first.', de: 'Wirf zuerst {4z} ab.' },
              move: { discard: '4z' },
            },
            {
              say: { en: 'Discard {6z}.', de: 'Wirf {6z} ab.' },
              move: { discard: '6z' },
            },
            {
              say: {
                en: 'The player on your right declared Riichi! Discard {9m} or {1p}, because this player already discarded both tiles.',
                de: 'Der Gegner rechts hat Riichi angesagt! Wirf {9m} oder {1p} ab, denn beide hat er selbst schon abgeworfen.',
              },
              move: { discard: '9m1p2z' },
            },
            {
              say: {
                en: 'The player on your right just discarded {8s}, so {8s} is safe now too. Every tile anyone discards after a Riichi is safe against this player.',
                de: 'Der Gegner rechts hat gerade {8s} abgeworfen, also ist auch dieser Stein sicher. Das gilt für jeden Stein, der nach Riichi abgeworfen wird.',
              },
              move: { discard: '8s9m1p1z2z' },
            },
          ],
          ending: {
            en: 'You didn’t pay anything. The player on your right was waiting for {4p} and {7p}, and you kept both tiles in your hand.',
            de: 'Du hast nichts bezahlt. Der Gegner rechts hat auf {4p} und {7p} gewartet, und beide Steine hast du auf der Hand behalten.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'If you have no safe tile, look for [[suji]]. If a player discarded {4p}, this player can’t Ron {1p} or {7p} with a two-sided wait.',
            de: 'Hast du keinen sicheren Stein, hilft [[suji]]. Hat der Gegner {4p} abgeworfen, sind {1p} und {7p} sicherer als andere, aber nicht völlig sicher.',
          },
          tiles: ['147p|258p|369p'],
          showsNoBlocks: true,
        },
        {
          type: 'pick',
          text: {
            en: 'The player who declared Riichi discarded {5s}. Which tile is the safest?',
            de: 'Ein Gegner hat {5s} abgeworfen und dann Riichi angesagt. Welcher Stein ist am sichersten?',
          },
          options: [
            { tiles: '8s' },
            {
              tiles: '7s',
              whyNot: {
                en: 'A player with {68s} or {89s} could still win with {7s}. The discarded {5s} tells you nothing about {7s}.',
                de: '{7s} könnte noch {68s} oder {89s} vervollständigen. Der abgeworfene {5s} sagt über {7s} nichts aus.',
              },
            },
            {
              tiles: '6s',
              whyNot: {
                en: 'A player with {78s} could still win with {6s}, because {78s} waits for {6s} and {9s}.',
                de: '{6s} könnte noch {78s} vervollständigen, das auf {6s} und {9s} wartet.',
              },
            },
          ],
          why: {
            en: '{8s} is suji because of {5s}: a player who waits with {67s} is Furiten. With other kinds of waits, Ron is still possible.',
            de: '{8s} ist wegen {5s} Suji: Wer mit {67s} wartet, ist Furiten. Mit anderen Wartearten bleibt Ron möglich.',
          },
        },
      ],
    },
    {
      id: 'points',
      title: { en: 'From han to points', de: 'Von Han zu Punkten' },
      teaches: ['points'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Up to 4 han, every extra han roughly doubles your points.',
            de: 'Bis 4 Han verdoppelt jedes weitere Han deine Punkte ungefähr.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'From 5 han on, the points are fixed: Mangan 8,000, Haneman 12,000, Baiman 16,000, Sanbaiman 24,000, Yakuman 32,000.',
            de: 'Ab 5 Han gelten feste Stufen: Mangan 8.000, Haneman 12.000, Baiman 16.000, Sanbaiman 24.000, Yakuman 32.000.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'With an ordinary hand, 1 han gives you 1,000 points. How many points do you get for 2 han?',
            de: 'Bei einer gewöhnlichen Hand ist 1 Han 1.000 Punkte wert. Wie viele Punkte bringen 2 Han?',
          },
          options: [
            { label: { en: '2,000', de: '2.000' } },
            {
              label: { en: '1,500', de: '1.500' },
              whyNot: {
                en: '1,500 would be half as much again, but another han doubles the points.',
                de: '1.500 wäre nur die Hälfte mehr. Ein weiteres Han verdoppelt die Punkte aber.',
              },
            },
            {
              label: { en: '8,000', de: '8.000' },
              whyNot: {
                en: '8,000 points are a Mangan, and for a Mangan you need more than 2 han.',
                de: '8.000 Punkte sind ein Mangan, und dafür brauchst du mehr als 2 Han.',
              },
            },
          ],
          why: {
            en: '2 han are worth twice as much as 1 han. 3 han give you 3,900 points and 4 han 7,700, and the score table has all the values.',
            de: '2 Han sind doppelt so viel wert wie 1 Han. 3 Han bringen 3.900 und 4 Han 7.700 Punkte, alle Werte stehen in der Punktetabelle.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'A Mangan is worth 8,000 points. How many points does the dealer get for a Mangan?',
            de: 'Ein Mangan ist 8.000 Punkte wert. Wie viele Punkte erhält der Geber dafür?',
          },
          options: [
            { label: { en: '12,000', de: '12.000' } },
            {
              label: { en: '8,000', de: '8.000' },
              whyNot: {
                en: '8,000 points are for players who aren’t the dealer. The dealer gets more.',
                de: '8.000 Punkte gelten für Nichtgeber. Der Geber erhält mehr.',
              },
            },
            {
              label: { en: '16,000', de: '16.000' },
              whyNot: {
                en: '16,000 would be double, but the dealer gets one and a half times as much.',
                de: '16.000 wäre das Doppelte. Der Geber erhält aber das Anderthalbfache.',
              },
            },
          ],
          why: {
            en: 'The dealer gets one and a half times as much. If someone else wins by Tsumo, the dealer also pays more than the others.',
            de: 'Der Geber erhält das Anderthalbfache. Gewinnt ein anderer mit Tsumo, zahlt der Geber dafür auch mehr als die anderen.',
          },
        },
      ],
    },
    {
      id: 'fu',
      title: { en: 'Counting fu', de: 'Fu zählen' },
      teaches: ['fu'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[fu]] are small points for the shape of your hand and for how you win. Together with your han, they decide how many points you get.',
            de: '[[fu]] sind kleine Punkte für die Form deiner Hand und die Art deines Sieges. Zusammen mit den Han bestimmen sie, wie viele Punkte du bekommst.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Every hand starts at 20 fu, and you add the fu for each part of the hand. Then you round the total up to the next 10.',
            de: 'Jede Hand beginnt bei 20 Fu, dazu kommen die Fu für ihre einzelnen Teile. Die Summe wird auf den nächsten Zehner aufgerundet.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Ron with a closed hand adds 10 fu. Tsumo adds 2 fu.',
            de: 'Ron mit geschlossener Hand bringt 10 Fu, Tsumo bringt 2 Fu.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'If your last tile finished a block with a gap, a block at the edge or the pair, you get 2 more fu.',
            de: 'Hat dein letzter Stein einen Block mit Lücke, einen Block am Rand oder das Paar vervollständigt, kommen 2 Fu hinzu.',
          },
          tiles: ['46p|12p|9s'],
        },
        {
          type: 'say',
          text: {
            en: 'A pair of dragons, your own wind or the round wind adds 2 fu as well.',
            de: 'Ein Paar aus Drachen, deinem Platzwind oder dem Rundenwind bringt ebenfalls 2 Fu.',
          },
          tiles: ['77z'],
        },
        {
          type: 'say',
          text: {
            en: 'An open triplet with a number from 2 to 8 gives you 2 fu. If you drew all three tiles yourself, the triplet is closed and gives you 4 fu.',
            de: 'Ein offener Drilling aus Mittelsteinen bringt 2 Fu. Hast du alle drei Steine selbst gezogen, ist der Drilling verdeckt und bringt 4 Fu.',
          },
          tiles: ['555p'],
        },
        {
          type: 'say',
          text: {
            en: 'A triplet of 1s, 9s or honors gives twice as much fu as other triplets. A Kan gives four times as much fu as a triplet of the same tile.',
            de: 'Drillinge aus Endsteinen oder Ehrensteinen bringen doppelt so viele Fu wie andere. Ein Kan bringt viermal so viele Fu wie der Drilling.',
          },
          tiles: ['999m'],
        },
        {
          type: 'pick',
          text: {
            en: 'You win by Ron with [[pinfu]]. How much fu do you get?',
            de: 'Du gewinnst durch Ron mit [[pinfu]]. Wie viele Fu bekommst du?',
          },
          options: [
            { label: { en: '30', de: '30' } },
            {
              label: { en: '20', de: '20' },
              whyNot: {
                en: '20 fu is only where every hand starts. Ron with a closed hand adds 10 fu.',
                de: '20 Fu sind nur der Ausgangswert jeder Hand. Ron mit geschlossener Hand bringt 10 Fu dazu.',
              },
            },
            {
              label: { en: '40', de: '40' },
              whyNot: {
                en: 'For 40 fu you’d need triplets or a pair that gives fu, and a Pinfu hand has neither.',
                de: 'Für 40 Fu bräuchtest du Fu aus Drillingen oder dem Paar, und beides gibt es bei Pinfu nicht.',
              },
            },
          ],
          why: {
            en: 'You start with 20 fu and get 10 fu for Ron with a closed hand. Nothing else in a Pinfu hand gives fu.',
            de: 'Du beginnst bei 20 Fu und erhältst 10 Fu für Ron mit geschlossener Hand. Weitere Fu gibt es bei Pinfu nicht.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'How much fu do you get for a closed triplet of {999m}?',
            de: 'Wie viele Fu bringt ein verdeckter Drilling aus {999m}?',
          },
          options: [
            { label: { en: '8', de: '8' } },
            {
              label: { en: '4', de: '4' },
              whyNot: {
                en: '4 fu is right for a closed triplet with a number from 2 to 8. A closed triplet of 9s gives twice as much.',
                de: '4 Fu bringt ein verdeckter Drilling aus Mittelsteinen. Ein verdeckter Drilling aus der 9 bringt doppelt so viel.',
              },
            },
            {
              label: { en: '2', de: '2' },
              whyNot: {
                en: '2 fu is right for an open triplet with a number from 2 to 8. This triplet is closed and made of 9s.',
                de: '2 Fu bringt ein offener Drilling aus Mittelsteinen. Dieser Drilling ist verdeckt und besteht aus Endsteinen.',
              },
            },
          ],
          why: {
            en: 'A triplet starts at 2 fu. This triplet is closed, which doubles the fu to 4, and made of 9s, which doubles them again to 8.',
            de: 'Der Grundwert eines Drillings ist 2 Fu. Weil dieser Drilling verdeckt ist, werden daraus 4 Fu, und wegen der 9 werden es 8 Fu.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Some hands always have the same fu. [[pinfu]] with Tsumo has 20 fu, and [[chiitoitsu]] has 25 fu.',
            de: 'Einige Hände haben immer gleich viele Fu. [[pinfu]] mit Tsumo zählt 20 Fu, [[chiitoitsu]] zählt 25 Fu.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'An open hand counts as at least 30 fu.',
            de: 'Eine offene Hand zählt mindestens 30 Fu.',
          },
        },
      ],
    },
    {
      id: 'more-yaku',
      title: { en: 'More yaku', de: 'Mehr Yaku' },
      teaches: ['more-yaku'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[toitoi]] needs four triplets. [[honitsu]] only allows tiles from a single suit, plus honors.',
            de: '[[toitoi]] besteht aus vier Drillingen. [[honitsu]] enthält nur eine Farbe und Ehrensteine.',
          },
          tiles: ['222m|888p|333s|666s|99p', '123p|456p|888p|222z|55z'],
        },
        {
          type: 'say',
          text: {
            en: '[[ittsuu]] needs 1 to 9 in one suit. [[sanshoku]] needs the same sequence in all three suits.',
            de: '[[ittsuu]] braucht 1 bis 9 in einer Farbe, [[sanshoku]] dieselbe Sequenz in allen drei Farben.',
          },
          tiles: ['123s|456s|789s', '567m|567p|567s'],
        },
        {
          type: 'say',
          text: {
            en: '[[chiitoitsu]] is seven pairs instead of five blocks. For this yaku, your hand has to stay closed.',
            de: '[[chiitoitsu]] besteht aus sieben Paaren statt aus fünf Blöcken. Deine Hand muss dafür geschlossen sein.',
          },
          tiles: ['11m|44m|22p|77p|33s|99s|66z'],
        },
        {
          type: 'pick',
          text: { en: 'Which hand is [[honitsu]]?', de: 'Welche Hand erfüllt [[honitsu]]?' },
          options: [
            { tiles: '123456789s11777z' },
            {
              tiles: '123456789s11p777z',
              whyNot: {
                en: 'The pair {11p} brings in a second suit, and only one suit is allowed.',
                de: 'Das Paar {11p} bringt eine zweite Farbe ins Spiel, erlaubt ist aber nur eine Farbe.',
              },
            },
            {
              tiles: '222m888p333666s99p',
              whyNot: {
                en: 'This hand has four triplets, so it’s [[toitoi]], but it uses all three suits.',
                de: 'Diese Hand hat vier Drillinge, also [[toitoi]], aber aus allen drei Farben.',
              },
            },
          ],
          why: {
            en: 'This hand only has Sou and honors. It’s also [[ittsuu]] and [[yakuhai]].',
            de: 'Diese Hand enthält nur Sou und Ehrensteine. Außerdem erfüllt sie [[ittsuu]] und [[yakuhai]].',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Which two blocks only need {345s} to make [[sanshoku]]?',
            de: 'Zu welchen zwei Blöcken fehlt nur noch {345s} für [[sanshoku]]?',
          },
          options: [
            { tiles: '345m345p' },
            {
              tiles: '345m456p',
              whyNot: {
                en: '{456p} starts one number higher, but all three sequences have to be the same.',
                de: '{456p} beginnt eine Zahl höher, alle drei Sequenzen müssen aber gleich sein.',
              },
            },
            {
              tiles: '333m333p',
              whyNot: {
                en: '{333m} and {333p} are triplets, but you need the same sequence three times.',
                de: '{333m} und {333p} sind Drillinge, du brauchst aber dreimal dieselbe Sequenz.',
              },
            },
          ],
          why: {
            en: 'With {345s} you have the same numbers in all three suits. You’ll find the other yaku on the yaku page.',
            de: 'Mit {345s} liegen die gleichen Zahlen in allen drei Farben vor. Die übrigen Yaku findest du auf der Yaku-Seite.',
          },
        },
      ],
    },
    {
      id: 'bigger-waits',
      title: { en: 'Bigger waits', de: 'Mehr Wartesteine' },
      teaches: ['bigger-waits'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Five numbers in a row wait for three different tiles. {1p}, {4p} and {7p} each turn {23456p} into two sequences.',
            de: 'Fünf aufeinanderfolgende Zahlen warten auf drei verschiedene Steine. {1p}, {4p} und {7p} machen aus {23456p} jeweils zwei Sequenzen.',
          },
          tiles: ['123p|456p', '234p|456p', '234p|567p'],
        },
        {
          type: 'blocks',
          text: {
            en: 'This hand has five numbers in a row: {23456p}. Sort the blocks and pick a tile that finishes the hand.',
            de: 'Diese Hand enthält fünf aufeinanderfolgende Zahlen: {23456p}. Sortiere die Blöcke und wähle einen Stein, der die Hand vollendet.',
          },
          tiles: '23456p777s123m99m',
        },
        {
          type: 'say',
          text: {
            en: 'A triplet with a neighbor waits for three different tiles too. You can see {3334s} as {333s} and {4s}, or as {33s} and {34s}.',
            de: 'Auch ein Drilling mit einem Nachbarn wartet auf drei Steine. {3334s} lässt sich als {333s} und {4s} lesen oder als {33s} und {34s}.',
          },
          tiles: ['33s|234s', '333s|44s', '33s|345s'],
        },
        {
          type: 'blocks',
          text: {
            en: 'Here you have {3334s}. Sort the hand so that it has a pair, then pick a tile that finishes the hand.',
            de: 'Hier hast du {3334s}. Sortiere die Hand so, dass sie ein Paar enthält, und wähle einen Stein, der die Hand vollendet.',
          },
          tiles: '3334s123m678p111z',
        },
        {
          type: 'say',
          text: {
            en: 'If only the pair is missing, four numbers in a row wait for two different tiles. {4p} or {7p} gives {4567p} a pair and a sequence.',
            de: 'Fehlt nur noch das Paar, warten vier aufeinanderfolgende Zahlen auf zwei Steine. {4567p} wird durch {4p} oder {7p} zu Paar und Sequenz.',
          },
          tiles: ['44p|567p', '456p|77p'],
        },
        {
          type: 'say',
          text: {
            en: 'With two pairs, either pair can become the last triplet. {55p} and {77s} wait for {5p} and {7s}.',
            de: 'Bei zwei Paaren kann jedes der beiden zum letzten Drilling werden. {55p} und {77s} warten auf {5p} und {7s}.',
          },
          tiles: ['555p|77s', '55p|777s'],
        },
        {
          type: 'pick',
          text: {
            en: 'The rest of your hand is three finished groups. With which four tiles are you waiting for the most tiles?',
            de: 'Der Rest deiner Hand besteht aus drei vollständigen Gruppen. Bei welchen vier Steinen gibt es die meisten Wartesteine?',
          },
          options: [
            { tiles: '6667s' },
            {
              tiles: '2345p',
              whyNot: {
                en: '{2345p} waits for {2p} and {5p}. The game has four copies of both, but you hold one {2p} and one {5p} yourself, so 6 are left.',
                de: '{2345p} wartet auf {2p} und {5p}. Beide gibt es je viermal im Spiel, und je einen hast du selbst, also bleiben 6 Steine übrig.',
              },
            },
            {
              tiles: '44m88p',
              whyNot: {
                en: '{44m} and {88p} wait for {4m} and {8p}. The game has four copies of both, but you hold two of each yourself, so only 4 are left.',
                de: '{44m} und {88p} warten auf {4m} und {8p}. Beide gibt es je viermal im Spiel, und je zwei hast du selbst, also bleiben nur 4 Steine übrig.',
              },
            },
          ],
          why: {
            en: '{6667s} waits for {5s}, {7s} and {8s}. The game has four copies of each, but you hold one {7s} yourself, so 11 are left.',
            de: '{6667s} wartet auf {5s}, {7s} und {8s}. Alle drei gibt es je viermal im Spiel, und einen {7s} hast du selbst, also bleiben 11 übrig.',
          },
        },
      ],
    },
    {
      id: 'sanma',
      title: { en: 'Playing with three', de: 'Zu dritt spielen' },
      teaches: ['sanma'],
      tryIt: playWithThree,
      screens: [
        {
          type: 'say',
          text: {
            en: 'You can also play mahjong [[sanma|with three players]]. The Man tiles from 2 to 8 are left out, and there’s no Chi.',
            de: 'Mahjong lässt sich auch [[sanma|zu dritt]] spielen. Die Man-Steine von 2 bis 8 fehlen dann, und Chi ist nicht erlaubt.',
          },
          tiles: ['19m|123456789p|123456789s'],
          showsNoBlocks: true,
        },
        {
          type: 'say',
          text: {
            en: 'If you have a North, you can put it aside with [[kita]]. This North counts as a dora, and you draw a new tile.',
            de: 'Einen Nordwind kannst du mit [[kita]] beiseitelegen. Er zählt als Dora, und du ziehst einen neuen Stein.',
          },
          tiles: ['4z'],
        },
        {
          type: 'table',
          text: { en: 'Try a hand with three players.', de: 'Spiele eine Hand zu dritt.' },
          players: 3,
          script: {
            hands: ['999m1234556p78s4z'],
            draws: '5p1z9s',
            rinshan: '3z',
            dora: '1z',
            ura: '3z',
          },
          moves: [
            {
              say: {
                en: '{4z} doesn’t help your hand. Press Kita.',
                de: '{4z} nützt deiner Hand nichts. Drücke Kita.',
              },
              move: { press: 'kita' },
            },
            {
              say: {
                en: 'After Kita your hand is still closed. Press Riichi, then tap {3z} twice to discard it.',
                de: 'Nach Kita ist deine Hand weiterhin geschlossen. Drücke Riichi und tippe dann zweimal auf {3z}, um ihn abzuwerfen.',
              },
              move: { discard: '3z', riichi: true },
            },
            {
              say: {
                en: 'Someone discarded {9s}, a tile you need. Press Ron!',
                de: '{9s} wurde abgeworfen und vollendet deine Hand. Drücke Ron!',
              },
              move: { press: 'ron' },
            },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'Which tile isn’t used with three players?',
            de: 'Welcher Stein fehlt im Spiel zu dritt?',
          },
          options: [
            { tiles: '5m' },
            {
              tiles: '9m',
              whyNot: {
                en: '{9m} stays in the game. Only the Man tiles from 2 to 8 are left out.',
                de: '{9m} bleibt im Spiel. Nur die Man-Steine von 2 bis 8 fehlen.',
              },
            },
            {
              tiles: '5p',
              whyNot: {
                en: '{5p} stays in the game. All of the Pin tiles are used.',
                de: '{5p} bleibt im Spiel. Die Pin-Steine sind vollständig vorhanden.',
              },
            },
          ],
          why: {
            en: 'With three players, the only Man tiles are {1m} and {9m}. That’s why {9m} is the dora when {1m} is the indicator.',
            de: 'Im Spiel zu dritt gibt es von Man nur {1m} und {9m}. Deshalb ist {9m} Dora, wenn {1m} der Anzeiger ist.',
          },
        },
      ],
    },
    {
      id: 'full-game',
      title: { en: 'Your first full game', de: 'Deine erste ganze Partie' },
      teaches: ['full-game'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'This game only has the East round, where everyone is usually dealer once. Whoever has the most points at the end wins.',
            de: 'Ihr spielt nur die Ostrunde, in der normalerweise jeder einmal Geber ist. Es gewinnt, wer am Ende die meisten Punkte hat.',
          },
        },
        {
          type: 'match',
          text: {
            en: 'You’re playing against three beginners. The coach explains every move, but you decide.',
            de: 'Du spielst gegen drei Anfänger. Der Coach erklärt dir jeden Zug, die Entscheidung triffst du.',
          },
        },
      ],
    },
  ],
};
