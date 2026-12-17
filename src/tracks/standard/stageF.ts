import { playWithThree } from '../../content/shortcuts';
import type { Stage } from '../types';

export const stageF: Stage = {
  id: 'f',
  title: { en: 'Ready for a full game', de: 'Bereit für eine ganze Partie' },
  goal: {
    en: 'Learn about draws, defense, points and 3-player rules, then play a whole game with the coach.',
    de: 'Lerne Unentschieden, Verteidigung, Punkte und das Spiel zu dritt kennen und spiele dann eine ganze Partie mit dem Coach.',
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
            en: 'If the tiles run out and nobody has won, it’s a [[ryuukyoku|draw]]. Players who only needed one more tile share 3,000 points from the others.',
            de: 'Sind alle Steine weg und niemand hat gewonnen, ist es ein [[ryuukyoku|Unentschieden]]. Wem nur noch ein Stein fehlte, der bekommt einen Teil von 3.000 Punkten der anderen.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Whoever is East is the [[dealer|dealer]]. If the dealer wins, they get one and a half times the points.',
            de: 'Wer Ost ist, ist [[dealer|Geber]]. Gewinnt der Geber, bekommt er anderthalbmal so viele Punkte.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'The dealer stays if they win, or if only one tile was missing at a draw. Each time a [[honba]] is added, which makes the next win worth 300 more points.',
            de: 'Der Geber bleibt, wenn er gewinnt oder ihm bei einem Unentschieden nur ein Stein fehlt. Jedes Mal kommt ein [[honba]] dazu, und der nächste Sieg bringt 300 Punkte mehr.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'The wall is empty, and only you were one tile away. What do you get?',
            de: 'Die Mauer ist leer, und nur dir hat noch genau ein Stein gefehlt. Was bekommst du?',
          },
          options: [
            { label: { en: '3,000 points', de: '3.000 Punkte' } },
            { label: { en: 'Nothing', de: 'Nichts' } },
            { label: { en: '1,000 points', de: '1.000 Punkte' } },
          ],
          why: {
            en: 'The other three pay 1,000 each.',
            de: 'Die drei anderen zahlen je 1.000.',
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
            { label: { en: 'The player to the right', de: 'Der Spieler rechts davon' } },
            { label: { en: 'Whoever has the most points', de: 'Wer die meisten Punkte hat' } },
          ],
          why: {
            en: 'The dealer stays for as long as they keep winning.',
            de: 'Solange der Geber gewinnt, bleibt er Geber.',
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
            en: 'Whoever throws the winning tile pays for it alone. If your own hand is still far away, it’s better to fold.',
            de: 'Wer den Siegstein abwirft, zahlt alles allein. Ist deine eigene Hand noch weit weg, steigst du besser aus.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'The safest tiles are the ones that player already threw, called [[genbutsu|Genbutsu]]. They’re Furiten on those, so they can’t Ron them.',
            de: 'Am sichersten sind die Steine, die dein Gegner selbst schon abgeworfen hat. Sie heißen [[genbutsu|Genbutsu]], und weil er darauf Furiten ist, kann er kein Ron machen.',
          },
        },
        {
          type: 'table',
          text: {
            en: 'Your hand is bad, and Right is about to declare Riichi. Try not to pay anything.',
            de: 'Deine Hand ist schlecht, und Rechts erklärt gleich Riichi. Versuch, nichts zu bezahlen.',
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
                en: 'Right declared Riichi! Throw {9m} or {1p}, because Right already threw both of them.',
                de: 'Rechts hat Riichi erklärt! Wirf {9m} oder {1p} ab, denn beide hat Rechts schon abgeworfen.',
              },
              move: { discard: '9m1p2z' },
            },
            {
              say: {
                en: 'Right just threw {8s}, so that one is safe now too. Anything thrown after Riichi is.',
                de: 'Rechts hat gerade {8s} abgeworfen, also ist der Stein jetzt auch sicher. Das gilt für alles, was nach Riichi abgeworfen wird.',
              },
              move: { discard: '8s9m1p1z2z' },
            },
          ],
          ending: {
            en: 'You didn’t pay anything. Right was waiting for {4p} and {7p}, and you had both in your hand.',
            de: 'Du hast nichts bezahlt. Rechts hat auf {4p} und {7p} gewartet, und beide hattest du auf der Hand.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'If you have no safe tile, look for [[suji]]. If {4p} was thrown, a two-sided wait can’t win on {1p} or {7p}.',
            de: 'Hast du keinen sicheren Stein, such nach [[suji]]. Wurde {4p} abgeworfen, gewinnt beidseitiges Warten nicht mehr auf {1p} oder {7p}.',
          },
          tiles: ['147p|258p|369p'],
        },
        {
          type: 'pick',
          text: {
            en: 'The player who declared Riichi threw {5s}. Which tile is safer?',
            de: 'Dein Gegner hat Riichi erklärt und {5s} abgeworfen. Welcher Stein ist sicherer?',
          },
          options: [{ tiles: '8s' }, { tiles: '7s' }, { tiles: '6s' }],
          why: {
            en: '{8s} is suji because of {5s}, so it’s safer. It can still hit if they’re waiting in some other way.',
            de: '{8s} ist wegen {5s} Suji und damit sicherer. Treffen kann der Stein trotzdem, wenn dein Gegner anders wartet.',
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
            en: 'Up to 4 han, every han roughly doubles your points.',
            de: 'Bis 4 Han verdoppelt jedes Han deine Punkte ungefähr.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'From 5 han on there are fixed steps: Mangan 8,000, Haneman 12,000, Baiman 16,000, Sanbaiman 24,000, Yakuman 32,000.',
            de: 'Ab 5 Han gibt es feste Stufen: Mangan 8.000, Haneman 12.000, Baiman 16.000, Sanbaiman 24.000, Yakuman 32.000.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'At 30 fu, 1 han gives you 1,000 points. How much do you get for 2 han?',
            de: 'Bei 30 Fu bekommst du für 1 Han 1.000 Punkte. Wie viel bekommst du für 2 Han?',
          },
          options: [
            { label: { en: '2,000', de: '2.000' } },
            { label: { en: '1,500', de: '1.500' } },
            { label: { en: '8,000', de: '8.000' } },
          ],
          why: {
            en: 'After that it’s 3,900 and 7,700. You’ll find all the values in the score table.',
            de: 'Danach sind es 3.900 und 7.700. Alle Werte findest du in der Punktetabelle.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'A Mangan is worth 8,000. How much does the dealer get?',
            de: 'Ein Mangan bringt 8.000. Wie viel bekommt der Geber?',
          },
          options: [
            { label: { en: '12,000', de: '12.000' } },
            { label: { en: '8,000', de: '8.000' } },
            { label: { en: '16,000', de: '16.000' } },
          ],
          why: {
            en: 'The dealer gets one and a half times as much. If someone else wins by Tsumo, the dealer also pays more.',
            de: 'Der Geber bekommt anderthalbmal so viel. Gewinnt jemand anderes mit Tsumo, zahlt der Geber dafür auch mehr.',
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
            en: '[[fu]] are small points you get for the shape of your hand. Start at 20, add everything up and round up to the next 10.',
            de: '[[fu]] sind kleine Punkte für die Form deiner Hand. Fang bei 20 an, zähl alles dazu und runde auf den nächsten Zehner auf.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Ron with a closed hand adds 10, Tsumo adds 2. Waiting for the middle, the edge or the pair adds 2, and so does a pair of dragons, your own wind or the round wind.',
            de: 'Ron mit geschlossener Hand bringt 10, Tsumo 2. Warten auf die Mitte, den Rand oder das Paar bringt 2, ein Paar aus Drachen, deinem Wind oder dem Rundenwind auch.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'An open triplet of 2 to 8 gives you 2 fu. Closed it’s double, with 1, 9 or honors it’s double again, and a Kan gives you four times as much.',
            de: 'Ein offener Drilling aus 2 bis 8 bringt 2 Fu. Geschlossen ist es das Doppelte, mit 1, 9 oder Ehrensteinen noch einmal das Doppelte, und ein Kan bringt viermal so viel.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You win by Ron with a Pinfu hand. How much fu do you get?',
            de: 'Du gewinnst mit Ron und einer Pinfu-Hand. Wie viel Fu bekommst du?',
          },
          options: [
            { label: { en: '30', de: '30' } },
            { label: { en: '20', de: '20' } },
            { label: { en: '40', de: '40' } },
          ],
          why: {
            en: 'You start with 20 and get 10 for Ron with a closed hand. Nothing else in a Pinfu hand gives fu.',
            de: 'Du fängst bei 20 an und bekommst 10 für Ron mit geschlossener Hand. Sonst bringt bei Pinfu nichts Fu.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'How much fu do you get for a closed triplet of {999m}?',
            de: 'Wie viel Fu bekommst du für einen geschlossenen Drilling aus {999m}?',
          },
          options: [
            { label: { en: '8', de: '8' } },
            { label: { en: '4', de: '4' } },
            { label: { en: '2', de: '2' } },
          ],
          why: {
            en: 'It starts at 2. It’s doubled because it’s closed, and doubled again because it’s a 9.',
            de: 'Es fängt bei 2 an. Das wird verdoppelt, weil er geschlossen ist, und wegen der 9 noch einmal.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Pinfu with Tsumo is always 20, and [[chiitoitsu]] is always 25. An open hand counts as at least 30.',
            de: 'Pinfu mit Tsumo ist immer 20, und [[chiitoitsu]] ist immer 25. Eine offene Hand zählt mindestens 30.',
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
            en: '[[toitoi]] is four triplets. [[honitsu]] is one suit plus honors.',
            de: '[[toitoi]] sind vier Drillinge. [[honitsu]] ist eine Farbe plus Ehrensteine.',
          },
          tiles: ['222m|888p|333s|666s|99p', '123p|456p|888p|222z|55z'],
        },
        {
          type: 'say',
          text: {
            en: '[[ittsuu]] is 1 to 9 in one suit. [[sanshoku]] is the same sequence in all three suits.',
            de: '[[ittsuu]] ist 1 bis 9 in einer Farbe. [[sanshoku]] ist dieselbe Sequenz in allen drei Farben.',
          },
          tiles: ['123s|456s|789s', '567m|567p|567s'],
        },
        {
          type: 'say',
          text: {
            en: '[[chiitoitsu]] is seven pairs instead of five blocks. Your hand has to stay closed for it.',
            de: '[[chiitoitsu]] sind sieben Paare statt fünf Blöcken. Deine Hand muss dafür geschlossen bleiben.',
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
            en: 'It only has one suit and honors. It’s also Ittsuu and Yakuhai.',
            de: 'Sie hat nur eine Farbe und Ehrensteine. Außerdem ist sie Ittsuu und Yakuhai.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Which two blocks still need {345s} to make Sanshoku Doujun?',
            de: 'Welche zwei Blöcke brauchen noch {345s} für Sanshoku Doujun?',
          },
          options: [{ tiles: '345m345p' }, { tiles: '345m456p' }, { tiles: '333m333p' }],
          why: {
            en: 'They’re the same numbers in all three suits. You’ll find the other yaku on the yaku page.',
            de: 'Es sind dieselben Zahlen in allen drei Farben. Die anderen Yaku findest du auf der Yaku-Seite.',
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
            de: 'Mahjong geht auch [[sanma|zu dritt]]. Die Man-Steine von 2 bis 8 fehlen dann, und es gibt kein Chi.',
          },
          tiles: ['19m|123456789p|123456789s'],
        },
        {
          type: 'say',
          text: {
            en: 'If you have a North, you can put it aside with [[kita]]. It counts as a dora, and you draw a new tile.',
            de: 'Hast du einen Nordwind, kannst du ihn mit [[kita]] beiseitelegen. Er zählt als Dora, und du ziehst einen neuen Stein.',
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
                en: '{4z} doesn’t help your hand. Press Kita.',
                de: '{4z} hilft deiner Hand nicht. Drücke Kita.',
              },
              move: { press: 'kita' },
            },
            {
              say: {
                en: 'Your hand is still closed. Press Riichi and throw {3z}.',
                de: 'Deine Hand ist immer noch geschlossen. Drücke Riichi und wirf {3z} ab.',
              },
              move: { discard: '3z', riichi: true },
            },
            { say: { en: 'There’s {9s}. Ron!', de: 'Da ist {9s}. Ron!' }, move: { press: 'ron' } },
          ],
        },
        {
          type: 'pick',
          text: {
            en: 'Which tile isn’t used with three players?',
            de: 'Welchen Stein gibt es zu dritt nicht?',
          },
          options: [{ tiles: '5m' }, { tiles: '9m' }, { tiles: '5p' }],
          why: {
            en: 'Only the 1 and the 9 of Man are left. That’s why {9m} is the dora when {1m} is the indicator.',
            de: 'Von Man gibt es nur noch die 1 und die 9. Deshalb ist {9m} die Dora, wenn {1m} der Anzeiger ist.',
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
            en: 'In an East game, everyone usually gets to be dealer once. Whoever has the most points at the end wins.',
            de: 'In einer Ostpartie ist normalerweise jeder einmal Geber. Wer am Ende die meisten Punkte hat, gewinnt.',
          },
        },
        {
          type: 'match',
          text: {
            en: 'You’re playing against three beginners. The coach explains every move, but you decide.',
            de: 'Du spielst gegen drei Anfänger. Der Coach erklärt jeden Zug, aber du entscheidest.',
          },
        },
      ],
    },
  ],
};
