import { playWithThree } from '../../content/shortcuts';
import type { Stage } from '../types';

export const stageF: Stage = {
  id: 'f',
  title: { en: 'A full game', de: 'Eine ganze Partie' },
  lessons: [
    {
      id: 'draws',
      title: { en: 'Draws, dealer, Honba', de: 'Draws, Dealer, Honba' },
      teaches: ['draws'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'No tiles left and nobody won: [[ryuukyoku]]. Players one tile away share 3,000 points from the others.',
            de: 'Keine Steine mehr und niemand hat gewonnen: [[ryuukyoku]]. Wer nur noch einen Stein braucht, bekommt einen Anteil an 3.000 Punkten der anderen.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'The [[dealer]] is East. Dealer wins are worth half as much again.',
            de: 'Der [[dealer]] ist East. Seine Siege sind anderthalbmal so viel wert.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'If the dealer wins or is one tile away at a draw, they stay dealer. Each repeat adds one [[honba]]: 300 more points for the next win.',
            de: 'Gewinnt der Dealer oder fehlt ihm bei einem Draw nur ein Stein, bleibt er Dealer. Jede Wiederholung bringt ein [[honba]]: 300 Punkte mehr für den nächsten Sieg.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'The wall is empty, and only you are one tile away. What do you get?',
            de: 'Die Wall ist leer, und nur dir fehlt ein einziger Stein. Was bekommst du?',
          },
          options: [
            { label: { en: '3,000 points', de: '3.000 Punkte' } },
            { label: { en: 'Nothing', de: 'Nichts' } },
            { label: { en: '1,000 points', de: '1.000 Punkte' } },
          ],
          why: {
            en: 'Each of the other three pays 1,000.',
            de: 'Jeder der drei anderen zahlt 1.000.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'The dealer wins. Who deals next?',
            de: 'Der Dealer gewinnt. Wer ist als Nächstes Dealer?',
          },
          options: [
            { label: { en: 'The same player', de: 'Derselbe Spieler' } },
            { label: { en: 'The player to the right', de: 'Der Spieler rechts davon' } },
            { label: { en: 'Whoever has the most points', de: 'Wer die meisten Punkte hat' } },
          ],
          why: {
            en: 'That is why a dealer streak is so strong.',
            de: 'Darum ist eine Serie als Dealer so stark.',
          },
        },
      ],
    },
    {
      id: 'defense',
      title: { en: 'Defense', de: 'Defense' },
      teaches: ['defense'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Whoever throws the winning tile pays alone. If your hand is far away, do not pay: fold.',
            de: 'Wer den Siegstein abwirft, zahlt allein. Ist deine Hand weit weg, dann zahl nicht: Steig aus.',
          },
        },
        {
          type: 'say',
          text: {
            en: '[[genbutsu]]: tiles that player threw themselves. They are Furiten on those, so they are 100% safe.',
            de: '[[genbutsu]]: Steine, die dieser Spieler selbst abgeworfen hat. Darauf ist er Furiten, also sind sie zu 100 % sicher.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Your hand is bad, and Right will declare Riichi. Do not pay.',
            de: 'Deine Hand ist schlecht, und Rechts wird Riichi erklären. Zahl nicht.',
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
              say: { en: 'Start with {4z}.', de: 'Fang mit {4z} an.' },
              move: { discard: '4z' },
            },
            {
              say: { en: 'Throw {6z}.', de: 'Wirf {6z} ab.' },
              move: { discard: '6z' },
            },
            {
              say: {
                en: 'Riichi from Right! Throw {9m} or {1p}: both lie in front of Right.',
                de: 'Riichi von Rechts! Wirf {9m} oder {1p} ab: Beide liegen vor Rechts.',
              },
              move: { discard: '9m1p2z' },
            },
            {
              say: {
                en: 'Right just threw {8s}. Everything thrown after Riichi is safe too.',
                de: 'Rechts hat gerade {8s} abgeworfen. Alles nach Riichi Abgeworfene ist auch sicher.',
              },
              move: { discard: '8s9m1p1z2z' },
            },
          ],
          ending: {
            en: 'You paid nothing. Right was waiting for {4p} and {7p}, and you hold both.',
            de: 'Du hast nichts bezahlt. Rechts wartete auf {4p} und {7p}, und du hast beide auf der Hand.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'No safe tile? Try [[suji]]: if {4p} was thrown, a two-sided wait cannot win on {1p} or {7p}.',
            de: 'Kein sicherer Stein? Nimm [[suji]]: Wurde {4p} abgeworfen, kann ein beidseitiger Wait nicht auf {1p} oder {7p} gewinnen.',
          },
          tiles: ['147p|258p|369p'],
        },
        {
          type: 'pick',
          text: {
            en: 'The Riichi player threw {5s}. Which tile is safer?',
            de: 'Der Riichi-Spieler hat {5s} abgeworfen. Welcher Stein ist sicherer?',
          },
          options: [{ tiles: '8s' }, { tiles: '7s' }, { tiles: '6s' }],
          why: {
            en: '{8s} is suji of {5s}. Other waits can still hit it, so it is safer, not safe.',
            de: '{8s} ist Suji von {5s}. Andere Waits können es trotzdem treffen, also sicherer, aber nicht sicher.',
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
            en: 'Every han roughly doubles the points, up to 4 han.',
            de: 'Jedes Han verdoppelt die Punkte ungefähr, bis 4 Han.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'From 5 han there are fixed steps: Mangan 8,000, Haneman 12,000, Baiman 16,000, Sanbaiman 24,000, Yakuman 32,000.',
            de: 'Ab 5 Han gibt es feste Stufen: Mangan 8.000, Haneman 12.000, Baiman 16.000, Sanbaiman 24.000, Yakuman 32.000.',
          },
        },
        {
          type: 'pick',
          text: {
            en: '1 han gives 1,000 points at 30 fu. What do 2 han give?',
            de: '1 Han gibt bei 30 Fu 1.000 Punkte. Was geben 2 Han?',
          },
          options: [
            { label: { en: '2,000', de: '2.000' } },
            { label: { en: '1,500', de: '1.500' } },
            { label: { en: '8,000', de: '8.000' } },
          ],
          why: {
            en: 'Then 3,900 and 7,700. The score table has every value.',
            de: 'Danach 3.900 und 7.700. Die Punktetabelle kennt alle Werte.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'A Mangan is worth 8,000. How much for the dealer?',
            de: 'Ein Mangan bringt 8.000. Wie viel bekommt der Dealer?',
          },
          options: [
            { label: { en: '12,000', de: '12.000' } },
            { label: { en: '8,000', de: '8.000' } },
            { label: { en: '16,000', de: '16.000' } },
          ],
          why: {
            en: 'The dealer gets half as much again. On Tsumo by others, the dealer also pays more.',
            de: 'Der Dealer bekommt das Anderthalbfache. Beim Tsumo anderer zahlt er dafür auch mehr.',
          },
        },
      ],
    },
    {
      id: 'fu',
      title: { en: 'Fu in five minutes', de: 'Fu in fünf Minuten' },
      teaches: ['fu'],
      screens: [
        {
          type: 'say',
          text: {
            en: '[[fu]] are small points for the shape of a hand. Start at 20, add, then round up to the next 10.',
            de: '[[fu]] sind kleine Punkte für die Form der Hand. Beginne bei 20, zähle dazu und runde auf den nächsten Zehner auf.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Closed Ron adds 10, Tsumo adds 2. Waits in the middle, at the edge or on the pair add 2, and so does a pair of dragons or of your winds.',
            de: 'Ron mit geschlossener Hand bringt 10, Tsumo 2. Waits in der Mitte, am Rand oder auf das Paar bringen 2, ein Paar aus Dragons oder deinen Winds auch.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'An open triplet of 2 to 8 is 2 fu. Closed doubles it, 1, 9 or honors double it again, and a Kan is four times as much.',
            de: 'Ein offenes Triplet aus 2 bis 8 bringt 2 Fu. Geschlossen verdoppelt, 1, 9 oder Honors verdoppeln noch einmal, und ein Kan bringt das Vierfache.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'A hand with Pinfu wins by Ron. How much fu?',
            de: 'Eine Hand mit Pinfu gewinnt mit Ron. Wie viel Fu?',
          },
          options: [
            { label: { en: '30', de: '30' } },
            { label: { en: '20', de: '20' } },
            { label: { en: '40', de: '40' } },
          ],
          why: {
            en: '20 to start plus 10 for closed Ron. Nothing in Pinfu adds fu.',
            de: '20 am Anfang plus 10 für geschlossenes Ron. An Pinfu selbst bringt nichts Fu.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'How much fu is a closed triplet of {999m}?',
            de: 'Wie viel Fu bringt ein geschlossenes Triplet aus {999m}?',
          },
          options: [
            { label: { en: '8', de: '8' } },
            { label: { en: '4', de: '4' } },
            { label: { en: '2', de: '2' } },
          ],
          why: {
            en: '2, doubled for closed, doubled again for a 9.',
            de: '2, verdoppelt für geschlossen, noch einmal für die 9.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Pinfu with Tsumo is always 20, [[chiitoitsu]] always 25. An open hand counts as at least 30.',
            de: 'Pinfu mit Tsumo ist immer 20, [[chiitoitsu]] immer 25. Eine offene Hand zählt mindestens 30.',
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
            en: '[[toitoi]]: four triplets. [[honitsu]]: one suit plus honors.',
            de: '[[toitoi]]: vier Triplets. [[honitsu]]: eine Farbe plus Honors.',
          },
          tiles: ['222m|888p|333s|666s|99p', '123p|456p|888p|222z|55z'],
        },
        {
          type: 'say',
          text: {
            en: '[[ittsuu]]: 1 to 9 in one suit. [[sanshoku]]: the same sequence in all three suits.',
            de: '[[ittsuu]]: 1 bis 9 in einer Farbe. [[sanshoku]]: dieselbe Sequence in allen drei Farben.',
          },
          tiles: ['123s|456s|789s', '567m|567p|567s'],
        },
        {
          type: 'say',
          text: {
            en: '[[chiitoitsu]]: seven pairs. It breaks the five-block rule and must stay closed.',
            de: '[[chiitoitsu]]: sieben Paare. Das bricht die Fünf-Blöcke-Regel und muss geschlossen bleiben.',
          },
          tiles: ['11m|44m|22p|77p|33s|99s|66z'],
        },
        {
          type: 'pick',
          text: { en: 'Which hand is Honitsu?', de: 'Welche Hand ist Honitsu?' },
          options: [
            { tiles: '123456789s11777z' },
            { tiles: '123456789s11p777z' },
            { tiles: '222m888p333666s99p' },
          ],
          why: {
            en: 'One suit and honors, nothing else. This one is also Ittsuu and Yakuhai.',
            de: 'Eine Farbe und Honors, sonst nichts. Diese hier ist auch Ittsuu und Yakuhai.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Which two blocks still need {345s} for Sanshoku Doujun?',
            de: 'Welche zwei Blöcke brauchen noch {345s} für Sanshoku Doujun?',
          },
          options: [{ tiles: '345m345p' }, { tiles: '345m456p' }, { tiles: '333m333p' }],
          why: {
            en: 'Same numbers, three suits. The yaku page shows all the others.',
            de: 'Gleiche Zahlen, drei Farben. Alle weiteren stehen auf der Yaku-Seite.',
          },
        },
      ],
    },
    {
      id: 'sanma',
      title: { en: 'Three players and Kita', de: 'Zu dritt und Kita' },
      teaches: ['sanma'],
      tryIt: playWithThree,
      screens: [
        {
          type: 'say',
          text: {
            en: '[[sanma]] is for three. The tiles 2 to 8 of Man are gone, and there is no Chi.',
            de: '[[sanma]] ist für drei. Die Man-Steine 2 bis 8 fehlen, und es gibt kein Chi.',
          },
          tiles: ['19m|123456789p|123456789s'],
        },
        {
          type: 'say',
          text: {
            en: 'Set a North aside with [[kita]]. It counts as a dora, and you draw another tile.',
            de: 'Lege ein North mit [[kita]] beiseite. Es zählt als Dora, und du ziehst einen neuen Stein.',
          },
          tiles: ['4z'],
        },
        {
          type: 'table',
          text: { en: 'Try a hand with three players.', de: 'Probiere eine Hand zu dritt.' },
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
                en: '{4z} is no use in your hand. Press Kita.',
                de: '{4z} nützt deiner Hand nichts. Drücke Kita.',
              },
              move: { press: 'kita' },
            },
            {
              say: {
                en: 'The hand is still closed. Press Riichi and throw {3z}.',
                de: 'Die Hand ist weiter geschlossen. Drücke Riichi und wirf {3z} ab.',
              },
              move: { discard: '3z', riichi: true },
            },
            { say: { en: '{9s}. Ron!', de: '{9s}. Ron!' }, move: { press: 'ron' } },
          ],
        },
        {
          type: 'pick',
          text: { en: 'Which tile does not exist here?', de: 'Welchen Stein gibt es hier nicht?' },
          options: [{ tiles: '5m' }, { tiles: '9m' }, { tiles: '5p' }],
          why: {
            en: 'Of Man, only 1 and 9 remain. After {1m} comes {9m} for dora.',
            de: 'Von Man bleiben nur 1 und 9. Nach {1m} kommt bei Dora {9m}.',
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
            en: 'An East game: everyone is dealer at least once. Whoever has the most points at the end wins.',
            de: 'Eine East-Partie: Jeder ist mindestens einmal Dealer. Wer am Ende die meisten Punkte hat, gewinnt.',
          },
        },
        {
          type: 'match',
          text: {
            en: 'Play it against three beginners. The coach explains every move, but you decide.',
            de: 'Spiele sie gegen drei Anfänger. Der Coach erklärt jeden Zug, aber du entscheidest.',
          },
        },
      ],
    },
  ],
};
