import type { Stage } from '../types';

export const stageB: Stage = {
  id: 'b',
  title: { en: 'Building a full hand', de: 'Eine ganze Hand bauen' },
  goal: {
    en: 'Get to know the other tiles and build hands with all 14.',
    de: 'Lerne die übrigen Steine kennen und baue vollständige Hände aus 14 Steinen.',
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
            en: 'Sou tiles show bamboo. The number of sticks is the number of the tile, except on the 1, which shows a bird.',
            de: 'Sou-Steine zeigen Bambusstäbe, deren Anzahl den Wert angibt. Nur auf der 1 ist stattdessen ein Vogel.',
          },
          tiles: ['123456789s'],
          showsNoBlocks: true,
        },
        {
          type: 'say',
          text: {
            en: 'On Man tiles the number is written at the top, in Japanese. The red sign below the number is the same on every Man tile.',
            de: 'Auf Man-Steinen steht oben die Zahl auf Japanisch. Das rote Zeichen darunter ist auf allen Man-Steinen gleich.',
          },
          tiles: ['123456789m'],
          showsNoBlocks: true,
        },
        {
          type: 'pick',
          text: {
            en: 'Which three tiles are a sequence?',
            de: 'Welche drei Steine bilden eine Sequenz?',
          },
          options: [
            { tiles: '567s' },
            {
              tiles: '5s6p7m',
              whyNot: {
                en: 'The numbers are right, but the three tiles are from different suits.',
                de: 'Die Zahlen stimmen, aber die drei Steine gehören zu verschiedenen Farben.',
              },
            },
            {
              tiles: '557s',
              whyNot: {
                en: '{557s} has the 5 twice, and the 6 is missing.',
                de: 'In {557s} kommt die 5 doppelt vor, und die 6 fehlt.',
              },
            },
          ],
          why: {
            en: 'The numbers 5, 6 and 7 follow each other, and all three tiles are Sou.',
            de: 'Die Zahlen 5, 6 und 7 folgen aufeinander, und alle drei Steine sind Sou.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Build two groups and one pair again, but now with two suits.',
            de: 'Bilde wieder zwei Gruppen und ein Paar, diesmal aus zwei Farben.',
          },
          setup: { size: 8, draws: 'pin-and-sou' },
        },
        {
          type: 'solo',
          text: {
            en: 'Now build three groups and one pair. Every group stays in one suit, whether it’s a sequence or a triplet.',
            de: 'Bilde nun drei Gruppen und ein Paar. Jede Gruppe besteht aus Steinen einer Farbe, egal ob Sequenz oder Drilling.',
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
            en: 'A full hand has 14 tiles, made up of four groups and one pair. These five parts are called [[blocks|blocks]].',
            de: 'Eine vollständige Hand hat 14 Steine: vier Gruppen und ein Paar. Diese fünf Teile heißen [[blocks|Blöcke]].',
          },
          tiles: ['123p|777p|22p|456s|789s'],
        },
        {
          type: 'blocks',
          text: {
            en: 'Split this hand into its five blocks.',
            de: 'Teile diese Hand in ihre fünf Blöcke auf.',
          },
          tiles: '12355588p234678s',
        },
        {
          type: 'say',
          text: {
            en: 'Two tiles already count as a block if they only need one more tile to become a group.',
            de: 'Auch zwei Steine gelten schon als Block, wenn ihnen nur noch ein Stein zu einer Gruppe fehlt.',
          },
          tiles: ['45p|88s'],
        },
        {
          type: 'blocks',
          text: {
            en: 'This hand is missing one tile. Sort the blocks first, then pick the missing tile.',
            de: 'In dieser Hand fehlt ein Stein. Sortiere zuerst die Blöcke und wähle dann den fehlenden Stein.',
          },
          tiles: '1144478p234678s',
        },
        {
          type: 'say',
          text: {
            en: 'A tile that goes with nothing else is a loose tile. {1m} and {9m} are far apart, so they aren’t a block.',
            de: 'Ein Stein, der zu keinem anderen gehört, heißt Einzelstein. {1m} und {9m} liegen weit auseinander und sind deshalb kein Block.',
          },
          tiles: ['1m|9m'],
        },
        {
          type: 'pick',
          text: {
            en: 'Here you have five blocks and two loose tiles. Which tile do you discard?',
            de: 'Diese Hand hat fünf Blöcke und zwei Einzelsteine. Welchen Stein wirfst du ab?',
          },
          tiles: ['34m|9m|123p|555p|88p|1s|67s'],
          options: [
            { tiles: '9m' },
            {
              tiles: '4m',
              whyNot: {
                en: '{4m} belongs to the block {34m}, which only needs one more tile.',
                de: '{4m} gehört zum Block {34m}, dem nur noch ein Stein fehlt.',
              },
            },
            {
              tiles: '8p',
              whyNot: {
                en: '{8p} belongs to your only pair, and a full hand needs a pair.',
                de: '{8p} gehört zu deinem einzigen Paar, und jede ganze Hand braucht ein Paar.',
              },
            },
          ],
          why: {
            en: '{9m} is a loose tile. {1s} is loose too, so discarding {1s} would be just as good.',
            de: '{9m} ist ein Einzelstein. Das gilt auch für {1s}, den du ebenso abwerfen könntest.',
          },
        },
        {
          type: 'say',
          text: {
            en: 'Some unfinished blocks are easier to finish than others. {45p} is a strong block, because {3p} and {6p} both finish it.',
            de: 'Manche unfertigen Blöcke sind leichter zu vervollständigen als andere. {45p} ist ein starker Block, denn {3p} und {6p} passen beide.',
          },
          tiles: ['345p', '456p'],
        },
        {
          type: 'say',
          text: {
            en: '{46p} is a weak block, because only {5p} fits the gap. {12p} is weak too: no number comes before the 1, so only {3p} fits at this edge.',
            de: '{46p} ist ein schwacher Block, weil nur {5p} in die Lücke passt. Auch {12p} ist schwach: Vor der 1 kommt nichts, am Rand passt nur {3p}.',
          },
          tiles: ['456p', '123p'],
        },
        {
          type: 'say',
          text: {
            en: 'A block at the edge, like {12p}, is the weakest. A block with a gap can still improve: if you draw {7p}, {46p} turns into {67p}.',
            de: 'Am schwächsten ist ein Block am Rand wie {12p}. Ein Block mit Lücke kann noch besser werden: Mit {7p} wird {46p} zu {67p}.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'Which block is the easiest to finish?',
            de: 'Welcher Block lässt sich am leichtesten vervollständigen?',
          },
          options: [
            { tiles: '45p' },
            {
              tiles: '46p',
              whyNot: {
                en: '{46p} has a gap, and only {5p} finishes it. There are only four copies of {5p} in the whole game.',
                de: '{46p} hat eine Lücke, und nur {5p} schließt sie. {5p} gibt es im ganzen Spiel nur viermal.',
              },
            },
            {
              tiles: '12p',
              whyNot: {
                en: '{12p} is at the edge, and only {3p} finishes it. There are only four copies of {3p} in the whole game.',
                de: '{12p} liegt am Rand, und nur {3p} vervollständigt ihn. {3p} gibt es im ganzen Spiel nur viermal.',
              },
            },
          ],
          why: {
            en: '{3p} and {6p} both finish {45p}. The game has four copies of {3p} and four copies of {6p}, so 8 tiles can help you.',
            de: '{45p} wird durch {3p} oder {6p} vollständig. Beide gibt es je viermal im Spiel, also können dir 8 Steine helfen.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You have six blocks but only need five. Which block do you discard?',
            de: 'Du hast sechs Blöcke, brauchst aber nur fünf. Welchen Block wirfst du ab?',
          },
          tiles: ['34m|123p|555p|88p|12s|67s'],
          options: [
            { tiles: '12s' },
            {
              tiles: '67s',
              whyNot: {
                en: '{67s} is one of your strong blocks, because {5s} and {8s} both finish it.',
                de: '{67s} ist ein starker Block, denn {5s} und {8s} vervollständigen ihn.',
              },
            },
            {
              tiles: '88p',
              whyNot: {
                en: '{88p} is your only pair, and a full hand needs a pair.',
                de: '{88p} ist dein einziges Paar, und jede ganze Hand braucht ein Paar.',
              },
            },
          ],
          why: {
            en: '{12s} is at the edge, and only {3s} finishes this block. That makes {12s} your weakest block.',
            de: '{12s} liegt am Rand, und nur {3s} vervollständigt diesen Block. Damit ist {12s} dein schwächster Block.',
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
            de: 'Bilde nun vier Gruppen und ein Paar aus allen drei Farben. Lass dir dabei Zeit.',
          },
          setup: { size: 14, draws: 'numbers' },
        },
        {
          type: 'say',
          text: {
            en: 'You just finished a complete mahjong hand. Now let’s take a closer look at the tiles.',
            de: 'Das war deine erste vollständige Mahjong-Hand. Als Nächstes lernst du die Steine genauer kennen.',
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
          showsNoBlocks: true,
        },
        {
          type: 'pick',
          text: {
            en: 'Which tile fits into the most sequences?',
            de: 'Mit welchem Stein sind die meisten Sequenzen möglich?',
          },
          options: [
            { tiles: '5s' },
            {
              tiles: '9s',
              whyNot: {
                en: '{9s} only fits into one sequence: {789s}.',
                de: 'Mit {9s} ist nur eine Sequenz möglich: {789s}.',
              },
            },
            {
              tiles: '2s',
              whyNot: {
                en: '{2s} only fits into two sequences: {123s} and {234s}.',
                de: 'Mit {2s} sind nur zwei Sequenzen möglich: {123s} und {234s}.',
              },
            },
          ],
          why: {
            en: '{5s} fits into three sequences: {345s}, {456s} and {567s}.',
            de: 'Mit {5s} sind drei Sequenzen möglich: {345s}, {456s} und {567s}.',
          },
        },
        {
          type: 'pick',
          text: {
            en: 'You have these three loose tiles in your hand. Which tile do you discard first?',
            de: 'Du hast diese drei Einzelsteine auf der Hand. Welchen Stein wirfst du zuerst ab?',
          },
          options: [
            { tiles: '1m' },
            {
              tiles: '6p',
              whyNot: {
                en: '{6p} is worth keeping. {4p}, {5p}, {7p} and {8p} would all make a block with it.',
                de: '{6p} lohnt sich noch, denn {4p}, {5p}, {7p} und {8p} ergeben damit einen Block.',
              },
            },
            {
              tiles: '4s',
              whyNot: {
                en: '{4s} is worth keeping. {2s}, {3s}, {5s} and {6s} would all make a block with it.',
                de: '{4s} lohnt sich noch, denn {2s}, {3s}, {5s} und {6s} ergeben damit einen Block.',
              },
            },
          ],
          why: {
            en: '{1m} is the hardest tile to use. For a sequence, only {2m} and {3m} go with it.',
            de: '{1m} ist am wenigsten nützlich. Für eine Sequenz kommen nur {2m} und {3m} infrage.',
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
          tiles: ['1z|2z|3z|4z'],
        },
        {
          type: 'say',
          text: {
            en: 'And there are three [[dragon-tiles|dragons]]: White, Green and Red. The White Dragon is just blank.',
            de: 'Dazu kommen drei [[dragon-tiles|Drachen]]: Weiß, Grün und Rot. Der weiße Drache ist ein leerer Stein.',
          },
          tiles: ['5z|6z|7z'],
        },
        {
          type: 'say',
          text: {
            en: 'Winds and dragons are called [[honor-tiles|honors]]. You can’t make sequences with them, only pairs and triplets.',
            de: 'Winde und Drachen heißen [[honor-tiles|Ehrensteine]]. Aus ihnen lassen sich keine Sequenzen bilden, nur Paare und Drillinge.',
          },
          tiles: ['222z|77z'],
        },
        {
          type: 'pick',
          text: {
            en: 'Which three tiles are a group?',
            de: 'Welche drei Steine bilden eine Gruppe?',
          },
          options: [
            { tiles: '666z' },
            {
              tiles: '567z',
              whyNot: {
                en: 'These are three different dragons, and honors don’t make sequences.',
                de: 'Das sind drei verschiedene Drachen, und Ehrensteine bilden keine Sequenzen.',
              },
            },
            {
              tiles: '123z',
              whyNot: {
                en: 'These are three different winds, and honors don’t make sequences.',
                de: 'Das sind drei verschiedene Winde, und Ehrensteine bilden keine Sequenzen.',
              },
            },
          ],
          why: {
            en: '{666z} is a triplet, the only group you can make with honors.',
            de: '{666z} ist ein Drilling. Nur so lässt sich aus Ehrensteinen eine Gruppe bilden.',
          },
        },
        {
          type: 'pick',
          text: { en: 'Which tile is West?', de: 'Welcher Stein ist der Westwind?' },
          options: [
            { tiles: '3z' },
            {
              tiles: '1z',
              whyNot: {
                en: '{1z} is East. It looks like the sun behind a tree.',
                de: '{1z} ist der Ostwind. Er erinnert an die Sonne hinter einem Baum.',
              },
            },
            {
              tiles: '2z',
              whyNot: {
                en: '{2z} is South. It looks like a house with an antenna.',
                de: '{2z} ist der Südwind. Er erinnert an ein Haus mit Antenne.',
              },
            },
          ],
          why: {
            en: '{3z} is West. It looks like a box on two legs, or a table in a Western.',
            de: '{3z} ist der Westwind. Er sieht aus wie ein Kasten auf zwei Beinen, ähnlich einem Tisch in einem Western.',
          },
        },
      ],
    },
    {
      id: 'tenpai-waits',
      title: { en: 'One tile away', de: 'Nur noch ein Stein' },
      teaches: ['waits'],
      screens: [
        {
          type: 'say',
          text: {
            en: 'When only one tile is missing, you’re in [[tenpai]]. The tiles that would finish your hand are called your wait.',
            de: 'Fehlt dir nur noch ein Stein, bist du in [[tenpai]]. Die Steine, die deine Hand vollenden, heißen Wartesteine.',
          },
          tiles: ['123m|99m|45p|777p|234s'],
        },
        {
          type: 'blocks',
          text: {
            en: 'Sort the blocks of this hand. Which tile is missing?',
            de: 'Sortiere die Blöcke dieser Hand. Welcher Stein fehlt?',
          },
          tiles: '23499m67p345777s',
        },
        {
          type: 'pick',
          text: {
            en: 'Which block can be finished by the most tiles?',
            de: 'Für welchen dieser Blöcke gibt es die meisten Wartesteine?',
          },
          options: [
            { tiles: '67s' },
            {
              tiles: '68s',
              whyNot: {
                en: '{68s} has a gap, and only {7s} finishes it. There are only four copies of {7s} in the whole game.',
                de: '{68s} hat eine Lücke, und nur {7s} schließt sie. {7s} gibt es im ganzen Spiel nur viermal.',
              },
            },
            {
              tiles: '89s',
              whyNot: {
                en: '{89s} is at the edge, and only {7s} finishes it. There are only four copies of {7s} in the whole game.',
                de: '{89s} liegt am Rand, und nur {7s} vervollständigt ihn. {7s} gibt es im ganzen Spiel nur viermal.',
              },
            },
          ],
          why: {
            en: '{5s} and {8s} both finish {67s}. The game has four copies of {5s} and four copies of {8s}, so 8 tiles can help you.',
            de: '{67s} wird durch {5s} oder {8s} vollständig. Beide gibt es je viermal im Spiel, also können dir 8 Steine helfen.',
          },
        },
        {
          type: 'solo',
          text: {
            en: 'Now build a full hand. This time you can draw every kind of tile in the game.',
            de: 'Baue nun eine vollständige Hand. Diesmal kannst du jeden Stein des Spiels ziehen.',
          },
          setup: { size: 14, draws: 'all' },
        },
      ],
    },
  ],
};
