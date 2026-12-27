import type { Track } from '../types';
import { blockSkin } from './blockSkin';
import { craftTexts } from './texts';

export const craftTrack: Track = {
  id: 'craft',
  title: { en: 'Mahjong with blocks', de: 'Mahjong mit Blöcken' },
  intro: {
    en: 'For everyone who already knows how to build stairs.',
    de: 'Für alle, die schon wissen, wie man eine Treppe baut.',
  },
  skin: blockSkin,
  entry: { path: 'craft/', title: craftTexts.title },
  ending: {
    title: {
      en: 'You’ve finished all the lessons with blocks!',
      de: 'Du hast alle Lektionen mit Blöcken abgeschlossen!',
    },
    text: [
      {
        en: 'You can now build a hand and win with it. What you haven’t learned yet is how to play against others.',
        de: 'Du kannst jetzt eine Hand bauen und damit gewinnen. Wie man gegen andere spielt, hast du aber noch nicht gelernt.',
      },
      {
        en: 'You should really do the main tutorial next. It goes over the basics again with tiles instead of blocks, then takes you all the way to your first full game.',
        de: 'Als Nächstes solltest du unbedingt das eigentliche Tutorial machen. Es wiederholt die Grundlagen mit Steinen statt Blöcken und führt dich dann bis zu deiner ersten ganzen Partie.',
      },
    ],
  },
  stages: [
    {
      id: 'recipes',
      title: { en: 'Recipes you know', de: 'Rezepte, die du kennst' },
      goal: {
        en: 'Turn crafting recipes into sets of tiles.',
        de: 'Verwandle bekannte Rezepte in Gruppen aus Steinen.',
      },
      lessons: [
        {
          id: 'stairs',
          title: { en: 'Stairs', de: 'Treppen' },
          teaches: ['sequence'],
          screens: [
            {
              type: 'craft',
              text: { en: 'Craft stairs.', de: 'Stelle eine Treppe her.' },
              recipe: 'stairs',
              bag: { cobblestone: 6, dirt: 2, stick: 2 },
              becomes: '123p',
              why: {
                en: 'The columns are one, two and three blocks high. Each tile shows just as many circles.',
                de: 'Die Säulen sind ein, zwei und drei Blöcke hoch. Jeder Stein zeigt ebenso viele Kreise.',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'In mahjong, stairs like these are called a [[sequence|sequence]].',
                de: 'Beim Mahjong heißt eine solche Treppe [[sequence|Sequenz]].',
              },
              tiles: ['123p'],
            },
            {
              type: 'build',
              themed: true,
              text: {
                en: 'Stairs can also start higher up. Tap three columns that form stairs.',
                de: 'Eine Treppe kann auch weiter oben beginnen. Tippe drei Säulen an, die eine Treppe bilden.',
              },
              tiles: '1245689p',
              goal: 'sequence',
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'Which three columns are stairs?',
                de: 'Welche drei Säulen bilden eine Treppe?',
              },
              options: [
                { tiles: '345p' },
                {
                  tiles: '335p',
                  whyNot: {
                    en: '{335p} has two columns of the same height, and the 4 is missing.',
                    de: 'In {335p} sind zwei Säulen gleich hoch, und die 4 fehlt.',
                  },
                },
                {
                  tiles: '357p',
                  whyNot: {
                    en: 'In {357p} each step is two blocks high, so nobody can climb it.',
                    de: 'In {357p} ist jede Stufe zwei Blöcke hoch. Das ist keine Treppe.',
                  },
                },
              ],
              why: {
                en: 'Each column is exactly one block higher than the column before it.',
                de: 'Jede Säule ist genau einen Block höher als die vorherige.',
              },
            },
          ],
        },
        {
          id: 'slabs-walls',
          title: { en: 'Slabs and walls', de: 'Stufen und Mauern' },
          teaches: ['triplet'],
          screens: [
            {
              type: 'craft',
              text: { en: 'Craft a slab.', de: 'Stelle eine Stufe her.' },
              recipe: 'slab',
              bag: { cobblestone: 5, stick: 2 },
              becomes: '111p',
              why: {
                en: 'The slab is one block high, so each tile has one circle.',
                de: 'Die Säulen sind einen Block hoch, also zeigt jeder Stein einen Kreis.',
              },
            },
            {
              type: 'craft',
              text: { en: 'Now craft a wall.', de: 'Stelle nun eine Mauer her.' },
              recipe: 'wall',
              bag: { cobblestone: 6, planks: 3 },
              becomes: '222p',
              why: {
                en: 'The wall is two blocks high, so each tile has two circles.',
                de: 'Die Säulen sind zwei Blöcke hoch, also zeigt jeder Stein zwei Kreise.',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Your slab and your wall both have three columns of the same height. In mahjong that’s called a [[triplet|triplet]].',
                de: 'Deine Stufe und deine Mauer haben beide drei gleich hohe Säulen. Im Mahjong heißt das [[triplet|Drilling]].',
              },
              tiles: ['111p|222p'],
            },
            {
              type: 'build',
              themed: true,
              text: {
                en: 'Tap three columns of the same height.',
                de: 'Tippe drei gleich hohe Säulen an.',
              },
              tiles: '2244468p',
              goal: 'triplet',
            },
          ],
        },
        {
          id: 'door',
          title: { en: 'The door', de: 'Die Tür' },
          teaches: ['pair'],
          screens: [
            {
              type: 'craft',
              text: { en: 'Craft a door.', de: 'Stelle eine Tür her.' },
              recipe: 'door',
              bag: { planks: 6, cobblestone: 3 },
              becomes: '33m',
              why: {
                en: 'The door is three blocks high. Count the black strokes at the top of the tile.',
                de: 'Die Säulen sind drei Blöcke hoch. Zähle die schwarzen Striche oben auf dem Stein.',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Your door has two columns of the same height, and that’s called a [[pair|pair]]. Every house needs exactly one door.',
                de: 'Deine Tür besteht aus zwei gleich hohen Säulen. Das heißt [[pair|Paar]], und jedes Haus braucht genau eine Tür.',
              },
              tiles: ['33m'],
            },
            {
              type: 'build',
              themed: true,
              text: {
                en: 'Tap the two columns that make a door.',
                de: 'Tippe die zwei Säulen an, die eine Tür bilden.',
              },
              tiles: '1245589m',
              goal: 'pair',
            },
          ],
        },
        {
          id: 'materials',
          title: { en: 'Three materials', de: 'Drei Materialien' },
          teaches: ['pin', 'all-suits'],
          screens: [
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Columns of cobblestone become Pin tiles. The number of circles is the height of the column.',
                de: 'Säulen aus Bruchstein werden zu Pin-Steinen. Die Anzahl der Kreise gibt die Höhe der Säule an.',
              },
              tiles: ['123456789p'],
              showsNoBlocks: true,
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Columns of bamboo become Sou tiles. The number of sticks is the height, except on the 1, which shows a bird.',
                de: 'Säulen aus Bambus werden zu Sou-Steinen. Die Anzahl der Stäbe gibt die Höhe an, nur auf der 1 ist stattdessen ein Vogel.',
              },
              tiles: ['123456789s'],
              showsNoBlocks: true,
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Columns of oak become Man tiles. The height is written at the top of the tile, in Japanese.',
                de: 'Säulen aus Eiche werden zu Man-Steinen. Die Höhe steht oben auf dem Stein, und zwar auf Japanisch.',
              },
              tiles: ['123456789m'],
              showsNoBlocks: true,
            },
            {
              type: 'pick',
              text: {
                en: 'Which tile is a column of 4 bamboo?',
                de: 'Welcher Stein steht für eine Säule aus 4 Bambus?',
              },
              options: [
                { tiles: '4s' },
                {
                  tiles: '4p',
                  whyNot: {
                    en: '{4p} has four circles, so it’s made of cobblestone.',
                    de: '{4p} zeigt vier Kreise und steht deshalb für Bruchstein.',
                  },
                },
                {
                  tiles: '5s',
                  whyNot: {
                    en: '{5s} is bamboo, but it has five sticks.',
                    de: '{5s} ist zwar Bambus, zeigt aber fünf Stäbe.',
                  },
                },
              ],
              why: {
                en: '{4s} has four sticks, so it’s a column of 4 bamboo.',
                de: '{4s} zeigt vier Bambusstäbe und steht deshalb für eine Säule aus 4 Bambus.',
              },
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'Stairs have to be made of one material. Which three columns are real stairs?',
                de: 'Eine Treppe besteht immer aus einem einzigen Material. Welche drei Säulen bilden eine Treppe?',
              },
              options: [
                { tiles: '567s' },
                {
                  tiles: '5s6p7m',
                  whyNot: {
                    en: 'The heights are right, but the three columns are made of different materials.',
                    de: 'Die Höhen stimmen, aber die drei Säulen sind aus verschiedenen Materialien.',
                  },
                },
                {
                  tiles: '56p7s',
                  whyNot: {
                    en: 'Two columns are cobblestone and the third is bamboo.',
                    de: 'Zwei Säulen sind aus Bruchstein, die dritte ist aus Bambus.',
                  },
                },
              ],
              why: {
                en: 'All three columns are bamboo, and each column is one block higher than the column before it.',
                de: 'Alle drei Säulen sind aus Bambus, und jede ist einen Block höher als die vorherige.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'building',
      title: { en: 'Build a house', de: 'Bau ein Haus' },
      goal: {
        en: 'Put stairs, walls and a door together into a full hand.',
        de: 'Setze Treppen, Mauern und eine Tür zu einer vollständigen Hand zusammen.',
      },
      lessons: [
        {
          id: 'house',
          title: { en: 'The house', de: 'Das Haus' },
          teaches: ['blocks'],
          screens: [
            {
              type: 'say',
              themed: true,
              text: {
                en: 'A house has four walls or stairs and one door. That’s a full mahjong hand with 14 tiles.',
                de: 'Ein Haus besteht aus vier Mauern oder Treppen und einer Tür. Das entspricht einer vollständigen Mahjong-Hand mit 14 Steinen.',
              },
              tiles: ['234m|66m|123p|555p|789s'],
            },
            {
              type: 'say',
              text: {
                en: 'In mahjong, stairs are a [[sequence|sequence]], a wall is a [[triplet|triplet]] and a door is a [[pair|pair]].',
                de: 'Im Mahjong heißt eine Treppe [[sequence|Sequenz]], eine Mauer [[triplet|Drilling]] und eine Tür [[pair|Paar]].',
              },
              tiles: ['123p|555p|66m'],
            },
            {
              type: 'pick',
              text: {
                en: 'What is a wall called in mahjong?',
                de: 'Wie heißt eine Mauer im Mahjong?',
              },
              tiles: ['555p'],
              options: [
                { label: { en: 'Triplet', de: 'Drilling' } },
                {
                  label: { en: 'Sequence', de: 'Sequenz' },
                  whyNot: {
                    en: 'A sequence is stairs, and in stairs every column has a different height.',
                    de: 'Eine Sequenz ist eine Treppe, und bei einer Treppe ist jede Säule verschieden hoch.',
                  },
                },
                {
                  label: { en: 'Pair', de: 'Paar' },
                  whyNot: {
                    en: 'A pair is a door, and a door only has two columns.',
                    de: 'Ein Paar ist eine Tür, und eine Tür hat nur zwei Säulen.',
                  },
                },
              ],
              why: {
                en: 'A wall has three columns of the same height, and that’s a triplet.',
                de: 'Eine Mauer besteht aus drei gleich hohen Säulen, also aus einem Drilling.',
              },
            },
            {
              type: 'blocks',
              themed: true,
              text: {
                en: 'Sort these columns into a house: four walls or stairs, and one door.',
                de: 'Sortiere diese Säulen zu einem Haus: vier Mauern oder Treppen und eine Tür.',
              },
              tiles: '23466m123555p789s',
            },
            {
              type: 'blocks',
              themed: true,
              text: {
                en: 'This house is missing one column. Sort the columns, then pick the column that finishes the last part.',
                de: 'Diesem Haus fehlt eine Säule. Sortiere die Säulen und wähle dann die Säule, die das letzte Teil vervollständigt.',
              },
              tiles: '78m22266p234678s',
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'A column that goes with no other column is a loose column. {1m} and {9m} don’t make a wall, stairs or a door together.',
                de: 'Eine Säule, die zu keiner anderen passt, heißt lose Säule. {1m} und {9m} ergeben zusammen weder Mauer noch Treppe noch Tür.',
              },
              tiles: ['1m|9m'],
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'You have the five parts of a house and two loose columns. Which column do you discard?',
                de: 'Du hast die fünf Teile eines Hauses und zwei lose Säulen. Welche Säule wirfst du ab?',
              },
              tiles: ['1m|9m|67p|123p|555p|34s|88s'],
              options: [
                { tiles: '9m' },
                {
                  tiles: '4s',
                  whyNot: {
                    en: '{4s} belongs to {34s}, and these stairs only need one more column.',
                    de: '{4s} gehört zu {34s}, und dieser Treppe fehlt nur noch eine Säule.',
                  },
                },
                {
                  tiles: '8s',
                  whyNot: {
                    en: '{8s} belongs to your only door, and every house needs a door.',
                    de: '{8s} gehört zu deiner einzigen Tür, und jedes Haus braucht eine Tür.',
                  },
                },
              ],
              why: {
                en: '{9m} is a loose column. {1m} is loose too, so discarding {1m} would be just as good.',
                de: '{9m} ist eine lose Säule. Das gilt auch für {1m}, die du ebenso abwerfen könntest.',
              },
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'Now you have six parts, but a house only needs five. Which part do you discard?',
                de: 'Nun hast du sechs Teile, ein Haus braucht aber nur fünf. Welches Teil wirfst du ab?',
              },
              tiles: ['12m|67p|123p|555p|34s|88s'],
              options: [
                { tiles: '12m' },
                {
                  tiles: '67p',
                  whyNot: {
                    en: 'Keep {67p}, because {5p} and {8p} both finish these stairs.',
                    de: 'Behalte {67p}, denn sowohl {5p} als auch {8p} vervollständigt diese Treppe.',
                  },
                },
                {
                  tiles: '88s',
                  whyNot: {
                    en: '{88s} is your only door, and every house needs a door.',
                    de: '{88s} ist deine einzige Tür, und jedes Haus braucht eine Tür.',
                  },
                },
              ],
              why: {
                en: 'Only {3m} finishes {12m}. The other unfinished stairs can each be finished by two different columns.',
                de: 'Nur {3m} vervollständigt {12m}. Bei den anderen unfertigen Treppen sind jeweils zwei verschiedene Säulen möglich.',
              },
            },
          ],
        },
        {
          id: 'gather',
          title: { en: 'Gather and discard', de: 'Sammeln und Abwerfen' },
          teaches: ['draw-discard', 'full-hand'],
          screens: [
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Each turn you discard a column and then find a new column. Build one wall or stairs, and a door.',
                de: 'In jedem Zug wirfst du eine Säule ab und findest eine neue Säule. Baue eine Mauer oder Treppe und dazu eine Tür.',
              },
              setup: { size: 5, draws: 'pin' },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'This time you need two walls or stairs, and a door.',
                de: 'Diesmal brauchst du zwei Mauern oder Treppen und dazu eine Tür.',
              },
              setup: { size: 8, draws: 'numbers' },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Now you need three walls or stairs, and a door. The columns come in two materials.',
                de: 'Jetzt brauchst du drei Mauern oder Treppen und eine Tür. Die Säulen bestehen aus zwei Materialien.',
              },
              setup: { size: 11, draws: 'pin-and-sou' },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Now build the whole house: four walls or stairs, and a door.',
                de: 'Baue nun das ganze Haus: vier Mauern oder Treppen und eine Tür.',
              },
              setup: { size: 14, draws: 'numbers' },
            },
          ],
        },
      ],
    },
    {
      id: 'recipe-book',
      title: { en: 'The recipe book', de: 'Das Rezeptbuch' },
      goal: {
        en: 'Learn the patterns a hand needs to win.',
        de: 'Lerne die Muster kennen, die eine Hand zum Gewinnen braucht.',
      },
      lessons: [
        {
          id: 'recipe-riichi',
          title: { en: 'The first recipe', de: 'Das erste Rezept' },
          teaches: ['needs-yaku', 'riichi'],
          screens: [
            {
              type: 'say',
              text: {
                en: 'A finished house only counts if it matches a recipe from the recipe book. A recipe like that is called a [[yaku]].',
                de: 'Ein fertiges Haus zählt nur, wenn es einem Rezept aus dem Rezeptbuch entspricht. Ein solches Rezept heißt [[yaku]].',
              },
            },
            {
              type: 'say',
              text: {
                en: 'So far you’ve gathered every column yourself. A hand like that is called a [[closed-hand|closed hand]].',
                de: 'Bisher hast du jede Säule selbst gesammelt. Eine solche Hand heißt [[closed-hand|geschlossen]].',
              },
            },
            {
              type: 'say',
              text: {
                en: 'If your hand is closed and only one column is missing, you can declare [[riichi]]. This recipe works for almost any house.',
                de: 'Fehlt deiner geschlossenen Hand nur noch eine Säule, darfst du [[riichi]] ansagen. Dieses Rezept passt zu fast jedem Haus.',
              },
            },
            {
              type: 'say',
              text: {
                en: 'You declare Riichi on your turn, together with a discard. Press Riichi first, then discard the column you don’t need.',
                de: 'Du sagst Riichi in deinem Zug an, zusammen mit einem Abwurf. Drücke zuerst Riichi und wirf dann die überflüssige Säule ab.',
              },
            },
            {
              type: 'say',
              text: {
                en: 'Riichi costs 1,000 points, and you can’t change your house any more. You discard every column you draw, unless it finishes the house.',
                de: 'Riichi kostet 1.000 Punkte, und danach darfst du dein Haus nicht mehr ändern. Du wirfst jede neue Säule ab, die es nicht vollendet.',
              },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Build until only one column is missing. Then press Riichi and discard a column you don’t need.',
                de: 'Baue, bis nur noch eine Säule fehlt. Drücke dann Riichi und wirf eine überflüssige Säule ab.',
              },
              setup: {
                size: 14,
                draws: 'no-winds',
                hand: '1239m46p79s34s55z9p',
                firstDraws: '1p5p8s',
                goal: 'riichi',
              },
              explainWin: true,
            },
          ],
        },
        {
          id: 'recipe-tanyao',
          title: { en: 'Not too low, not too high', de: 'Nicht zu niedrig, nicht zu hoch' },
          teaches: ['tanyao'],
          screens: [
            {
              type: 'say',
              themed: true,
              text: {
                en: 'For [[tanyao]] you can only use columns that are 2 to 8 high.',
                de: 'Für [[tanyao]] sind nur Säulen erlaubt, die 2 bis 8 Blöcke hoch sind.',
              },
              tiles: ['234m|678m|345p|666s|88p'],
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Build a house for this recipe. Discard every 1, every 9 and the TNT.',
                de: 'Baue ein Haus nach diesem Rezept. Wirf dafür jede 1, jede 9 und das TNT ab.',
              },
              setup: { size: 14, draws: 'simples', hand: '19m1p34567p678s7z', goal: 'tanyao' },
              explainWin: true,
            },
          ],
        },
        {
          id: 'recipe-yakuhai',
          title: { en: 'Special items', de: 'Besondere Gegenstände' },
          teaches: ['yakuhai'],
          screens: [
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Wool, wheat and TNT become the [[dragon-tiles|dragons]]. They have no height, so you can’t make stairs with them.',
                de: 'Wolle, Weizen und TNT werden zu [[dragon-tiles|Drachen]]. Sie haben keine Höhe, deshalb lässt sich daraus keine Treppe bauen.',
              },
              tiles: ['5z|6z|7z'],
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Three of the same dragon are already a recipe. This recipe is called [[yakuhai]].',
                de: 'Drei gleiche Drachen sind bereits ein Rezept. Dieses Rezept heißt [[yakuhai]].',
              },
              tiles: ['666z'],
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'You already have two wheat. Find a third wheat and finish the house.',
                de: 'Du hast bereits zwei Weizen. Finde einen dritten Weizen und stelle das Haus fertig.',
              },
              setup: {
                size: 14,
                draws: 'no-winds',
                hand: '1123m45p789p68s66z',
                firstDraws: '7z6z',
                goal: 'yakuhai',
              },
              explainWin: true,
            },
          ],
        },
      ],
    },
  ],
};
