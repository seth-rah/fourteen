import type { Stage } from '../types';

export const stageB: Stage = {
  id: 'b',
  title: { en: 'Building a full hand', de: 'Eine ganze Hand bauen' },
  goal: {
    en: 'Get to know the other tiles and build hands with all 14.',
    de: 'Lerne die anderen Steine kennen und baue Hände mit allen 14.',
  },
  lessons: [
    {
      id: 'sou-and-man',
      title: { en: 'Sou and Man', de: 'Sou und Man' },
      teaches: ['all-suits'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'Sou tiles show bamboo. Count the sticks, except on the 1, which is a bird.',
            de: 'Sou sind Bambusstäbe. Zähl sie einfach, nur die 1 ist ein Vogel.',
          },
          tiles: ['123456789s'],
        },
        {
          type: 'say',
          text: {
            en: 'On Man tiles the number is written in Japanese at the top. The red sign below is the same on all of them.',
            de: 'Auf Man-Steinen steht oben die Zahl auf Japanisch. Das rote Zeichen darunter ist auf allen gleich.',
          },
          tiles: ['123456789m'],
        },
        {
          type: 'pick',
          text: { en: 'Which of these is a sequence?', de: 'Was davon ist eine Sequenz?' },
          options: [{ tiles: '567s' }, { tiles: '5s6p7m' }, { tiles: '557s' }],
          why: {
            en: 'All three tiles have to be from the same suit.',
            de: 'Alle drei Steine müssen dieselbe Farbe haben.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Two groups and one pair again, but now with two suits.',
            de: 'Wieder zwei Gruppen und ein Paar, aber jetzt mit zwei Farben.',
          },
          setup: { size: 8, draws: 'pin-and-sou' },
        },
        {
          type: 'solo',
          text: {
            en: 'Now three groups and one pair. All tiles of a sequence have to be from the same suit.',
            de: 'Jetzt drei Gruppen und ein Paar. Eine Sequenz geht nur mit Steinen derselben Farbe.',
          },
          setup: { size: 11, draws: 'pin-and-sou' },
        },
      ],
    },
    {
      id: 'five-blocks',
      title: { en: 'Five blocks', de: 'Fünf Blöcke' },
      teaches: ['blocks'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'A full hand has 14 tiles, made up of four groups and one pair. People call them the five [[blocks|blocks]].',
            de: 'Eine ganze Hand hat 14 Steine, nämlich vier Gruppen und ein Paar. Man nennt sie die fünf [[blocks|Blöcke]].',
          },
          tiles: ['123p|777p|22p|456s|789s'],
        },
        {
          type: 'blocks',
          text: {
            en: 'Split this hand into its five blocks.',
            de: 'Teile diese Hand in ihre fünf Blöcke.',
          },
          tiles: '12355588p234678s',
        },
        {
          type: 'say',
          text: {
            en: 'Two tiles can already be a block if only one more is missing.',
            de: 'Auch zwei Steine können schon ein Block sein, wenn nur noch einer fehlt.',
          },
          tiles: ['45p|88s'],
        },
        {
          type: 'blocks',
          text: {
            en: 'One tile is missing here. Sort the blocks first, then pick the missing tile.',
            de: 'Hier fehlt ein Stein. Sortiere zuerst die Blöcke und wähle dann den fehlenden aus.',
          },
          tiles: '1144478p234678s',
        },
        {
          type: 'pick',
          text: {
            en: 'You have six blocks but only need five. Which one can go?',
            de: 'Du hast sechs Blöcke, brauchst aber nur fünf. Welcher kann weg?',
          },
          tiles: ['123p|555p|88p|67s|34s|1s9s'],
          options: [{ tiles: '1s9s' }, { tiles: '67s' }, { tiles: '123p' }],
          why: {
            en: '{1s} and {9s} can’t become a group together. The other blocks are finished or nearly finished.',
            de: '{1s} und {9s} können zusammen keine Gruppe werden. Die anderen Blöcke sind fertig oder fast fertig.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Which of these is the easiest to finish?',
            de: 'Was davon wird am leichtesten fertig?',
          },
          options: [{ tiles: '45p' }, { tiles: '46p' }, { tiles: '12p' }],
          why: {
            en: '{45p} works with {3p} and with {6p}. The others only work with one tile.',
            de: 'Zu {45p} passt {3p} und auch {6p}. Zu den anderen passt jeweils nur ein Stein.',
          },
        },
      ],
    },
    {
      id: 'first-win',
      title: { en: 'Your first full hand', de: 'Deine erste ganze Hand' },
      teaches: ['full-hand'],
      screens: [
        {
          type: 'solo',
          text: {
            en: 'Now build four groups and one pair from all three suits. Take your time.',
            de: 'Jetzt baust du vier Gruppen und ein Paar aus allen drei Farben. Lass dir Zeit.',
          },
          setup: { size: 14, draws: 'numbers' },
        },
        {
          type: 'say',
          text: {
            en: 'That was a complete mahjong hand. Now let’s take a closer look at the tiles.',
            de: 'Das war eine komplette Mahjong-Hand. Jetzt schauen wir uns die Steine genauer an.',
          },
        },
      ],
    },
    {
      id: 'simples-terminals',
      title: { en: 'Simples and terminals', de: 'Mittelsteine und Endsteine' },
      teaches: ['simples'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'The tiles from 2 to 8 are called [[simple-tiles|simples]]. The 1 and the 9 are called [[terminal-tiles|terminals]].',
            de: 'Die Steine von 2 bis 8 heißen [[simple-tiles|Mittelsteine]]. Die 1 und die 9 heißen [[terminal-tiles|Endsteine]].',
          },
          tiles: ['1p|2345678p|9p'],
        },
        {
          type: 'pick',
          text: {
            en: 'Which tile fits into the most sequences?',
            de: 'Welcher Stein passt in die meisten Sequenzen?',
          },
          options: [{ tiles: '5s' }, { tiles: '9s' }, { tiles: '2s' }],
          why: {
            en: '{5s} fits {345s}, {456s} and {567s}. {9s} only fits {789s}.',
            de: '{5s} passt in {345s}, {456s} und {567s}. {9s} nur in {789s}.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'None of these three fits with anything. Which one do you discard first?',
            de: 'Keiner von diesen dreien passt zu etwas. Welchen wirfst du zuerst ab?',
          },
          options: [{ tiles: '1m' }, { tiles: '6p' }, { tiles: '4s' }],
          why: {
            en: 'It’s harder to build a group with a single 1 or 9 than with a number from the middle.',
            de: 'Mit einer einzelnen 1 oder 9 bekommst du schwerer eine Gruppe als mit einer Zahl aus der Mitte.',
          },
        },
      ],
    },
    {
      id: 'winds-dragons',
      title: { en: 'Winds and dragons', de: 'Winde und Drachen' },
      teaches: ['honors'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'There are four [[wind-tiles|winds]]: East, South, West and North.',
            de: 'Es gibt vier [[wind-tiles|Winde]]: Ost, Süd, West und Nord.',
          },
          tiles: ['1234z'],
        },
        {
          type: 'say',
          text: {
            en: 'And there are three [[dragon-tiles|dragons]]: White, Green and Red. The White Dragon is just blank.',
            de: 'Und es gibt drei [[dragon-tiles|Drachen]]: Weiß, Grün und Rot. Der weiße ist einfach leer.',
          },
          tiles: ['567z'],
        },
        {
          type: 'say',
          text: {
            en: 'Winds and dragons are called [[honor-tiles|honors]]. You can’t make sequences with them, only pairs and triplets.',
            de: 'Winde und Drachen heißen [[honor-tiles|Ehrensteine]]. Damit gehen keine Sequenzen, nur Paare und Drillinge.',
          },
          tiles: ['222z|77z'],
        },
        {
          type: 'pick',
          text: { en: 'Which of these is a group?', de: 'Was davon ist eine Gruppe?' },
          options: [{ tiles: '666z' }, { tiles: '567z' }, { tiles: '123z' }],
          why: {
            en: 'With honors, all three tiles have to be the same.',
            de: 'Bei Ehrensteinen müssen alle drei gleich sein.',
          },
        },
        {
          type: 'pick',
          text: { en: 'Which one is West?', de: 'Welcher Stein ist West?' },
          options: [{ tiles: '3z' }, { tiles: '1z' }, { tiles: '2z' }],
          why: {
            en: 'It looks like a box on two legs, or a table in a Western.',
            de: 'Sieht aus wie ein Kasten auf zwei Beinen, oder wie ein Tisch im Western.',
          },
        },
      ],
    },
    {
      id: 'tenpai-waits',
      title: { en: 'One tile away', de: 'Ein Stein fehlt' },
      teaches: ['waits'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'When only one tile is missing, you’re in [[tenpai]]. The tiles that would finish your hand are called your wait.',
            de: 'Wenn nur noch ein Stein fehlt, bist du in [[tenpai]]. Die Steine, die deine Hand fertig machen, heißen Wartesteine.',
          },
          tiles: ['123m|777p|234s|99m|45p'],
        },
        {
          type: 'blocks',
          text: {
            en: 'Find the blocks. What is still missing?',
            de: 'Finde die Blöcke. Was fehlt noch?',
          },
          tiles: '23456p777s123m99m',
        },
        {
          type: 'pick',
          text: {
            en: 'Which of these can be finished by the most tiles?',
            de: 'Was davon kannst du mit den meisten Steinen fertig machen?',
          },
          options: [{ tiles: '67s' }, { tiles: '68s' }, { tiles: '89s' }],
          why: {
            en: '{67s} is finished by {5s} or {8s}, and there are 8 of those. The others only have 4.',
            de: '{67s} wird mit {5s} oder {8s} fertig, und davon gibt es 8. Bei den anderen sind es nur 4.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Now build a full hand with every tile in the game.',
            de: 'Jetzt baust du eine ganze Hand mit allen Steinen, die es gibt.',
          },
          setup: { size: 14, draws: 'all' },
        },
      ],
    },
  ],
};
