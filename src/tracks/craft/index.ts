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
                en: 'One, two and three blocks high. Each tile shows just as many circles.',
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
                en: 'Which of these is stairs?',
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
                en: 'Each column is exactly one block higher than the last.',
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
                en: 'It’s one block high, so the tile has one circle.',
                de: 'Die Säulen sind einen Block hoch, also zeigt jeder Stein einen Kreis.',
              },
            },
            {
              type: 'craft',
              text: { en: 'Now a wall.', de: 'Stelle nun eine Mauer her.' },
              recipe: 'wall',
              bag: { cobblestone: 6, planks: 3 },
              becomes: '222p',
              why: {
                en: 'It’s two blocks high, so the tile has two circles.',
                de: 'Die Säulen sind zwei Blöcke hoch, also zeigt jeder Stein zwei Kreise.',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Three columns of the same height are called a [[triplet|triplet]].',
                de: 'Drei gleich hohe Säulen heißen [[triplet|Drilling]].',
              },
              tiles: ['222p|555p'],
            },
            {
              type: 'build',
              themed: true,
              text: {
                en: 'Find three equal columns.',
                de: 'Finde drei gleich hohe Säulen.',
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
                en: 'It’s three blocks high. Count the black strokes at the top.',
                de: 'Die Säulen sind drei Blöcke hoch. Zähle die schwarzen Striche oben auf dem Stein.',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Two equal columns are a [[pair|pair]]. Every house needs exactly one door.',
                de: 'Zwei gleiche Säulen bilden ein [[pair|Paar]]. Jedes Haus braucht genau eine Tür.',
              },
              tiles: ['33m'],
            },
            {
              type: 'build',
              themed: true,
              text: { en: 'Find the door.', de: 'Finde die Tür.' },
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
                en: 'Cobblestone becomes Pin. Count the circles.',
                de: 'Bruchstein wird zu Pin. Zähle die Kreise.',
              },
              tiles: ['123456789p'],
              showsNoBlocks: true,
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Bamboo becomes Sou. Count the sticks, except on the 1, which is a bird.',
                de: 'Bambus wird zu Sou. Zähle die Stäbe, nur auf der 1 ist stattdessen ein Vogel.',
              },
              tiles: ['123456789s'],
              showsNoBlocks: true,
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Oak becomes Man. The number is written at the top.',
                de: 'Eiche wird zu Man. Die Zahl steht oben auf dem Stein.',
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
              why: { en: '{4s} has four sticks.', de: '{4s} zeigt vier Bambusstäbe.' },
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'Stairs have to be made of one material. Which of these works?',
                de: 'Eine Treppe besteht immer aus einem einzigen Material. Welche ist richtig?',
              },
              options: [
                { tiles: '567s' },
                {
                  tiles: '5s6p7m',
                  whyNot: {
                    en: 'The heights fit, but these are three different materials.',
                    de: 'Die Höhen stimmen, aber das sind drei verschiedene Materialien.',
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
                en: 'All three columns are bamboo, and each is one block higher than the last.',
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
        en: 'Put the parts together into a full hand.',
        de: 'Setze die Teile zu einer vollständigen Hand zusammen.',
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
              type: 'blocks',
              themed: true,
              text: {
                en: 'Sort this pile into a house.',
                de: 'Sortiere diesen Haufen zu einem Haus.',
              },
              tiles: '23466m123555p789s',
            },
            {
              type: 'blocks',
              themed: true,
              text: {
                en: 'One column is missing. Sort the pile, then finish the last part.',
                de: 'Hier fehlt eine Säule. Sortiere den Haufen und vervollständige dann das letzte Teil.',
              },
              tiles: '78m22266p234678s',
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'A column that goes with nothing else is just lying around. {1m} and {9m} don’t make a part together.',
                de: 'Eine Säule, die zu keiner anderen gehört, liegt nur herum. {1m} und {9m} ergeben zusammen kein Teil.',
              },
              tiles: ['1m|9m'],
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'You have five parts and two loose columns. Which column can go?',
                de: 'Du hast fünf Teile und zwei lose Säulen. Welche Säule kannst du wegwerfen?',
              },
              tiles: ['1m|9m|67p|123p|555p|34s|88s'],
              options: [
                { tiles: '9m' },
                {
                  tiles: '4s',
                  whyNot: {
                    en: '{4s} belongs to {34s}, and those stairs only need one more column.',
                    de: '{4s} gehört zu {34s}, und dieser Treppe fehlt nur noch eine Säule.',
                  },
                },
                {
                  tiles: '8s',
                  whyNot: {
                    en: '{8s} belongs to your only door, and every house needs one.',
                    de: '{8s} gehört zu deiner einzigen Tür, und die braucht jedes Haus.',
                  },
                },
              ],
              why: {
                en: '{9m} is loose. So is {1m}, and you could drop that one too.',
                de: '{9m} ist eine lose Säule. Das gilt auch für {1m}, die du ebenso wegwerfen könntest.',
              },
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'Now you have six parts, but a house only needs five. Which one can go?',
                de: 'Nun hast du sechs Teile, ein Haus braucht aber nur fünf. Auf welches kannst du verzichten?',
              },
              tiles: ['12m|67p|123p|555p|34s|88s'],
              options: [
                { tiles: '12m' },
                {
                  tiles: '67p',
                  whyNot: {
                    en: '{67p} is better, because {5p} and {8p} both finish those stairs.',
                    de: '{67p} ist besser, denn sowohl {5p} als auch {8p} vervollständigt diese Treppe.',
                  },
                },
                {
                  tiles: '88s',
                  whyNot: {
                    en: '{88s} is your only door, and every house needs one.',
                    de: '{88s} ist deine einzige Tür, und die braucht jedes Haus.',
                  },
                },
              ],
              why: {
                en: '{12m} can only be finished by {3m}. The other stairs each have two columns that fit.',
                de: 'Für {12m} kommt nur {3m} infrage. Bei den anderen unfertigen Treppen helfen jeweils zwei verschiedene Säulen.',
              },
            },
          ],
        },
        {
          id: 'gather',
          title: { en: 'Gather and drop', de: 'Sammeln und Wegwerfen' },
          teaches: ['draw-discard', 'full-hand'],
          screens: [
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Each turn you drop one column and then find a new one. Build one wall or stairs, and a door.',
                de: 'In jedem Zug wirfst du eine Säule weg und findest eine neue. Baue eine Mauer oder Treppe und dazu eine Tür.',
              },
              setup: { size: 5, draws: 'pin' },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'This time you need two walls or stairs.',
                de: 'Diesmal brauchst du zwei Mauern oder Treppen.',
              },
              setup: { size: 8, draws: 'numbers' },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Now you need three walls or stairs, from two materials.',
                de: 'Jetzt brauchst du drei Mauern oder Treppen aus zwei Materialien.',
              },
              setup: { size: 11, draws: 'pin-and-sou' },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'And now build the whole house.',
                de: 'Baue nun das ganze Haus.',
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
                en: 'So far you’ve gathered every column yourself. That’s called a [[closed-hand|closed hand]].',
                de: 'Bisher hast du jede Säule selbst gesammelt. Das heißt [[closed-hand|geschlossene Hand]].',
              },
            },
            {
              type: 'say',
              text: {
                en: 'If only one column is missing then, you can declare [[riichi]]. That’s the first recipe, and it works for almost any house.',
                de: 'Fehlt dir dann nur noch eine Säule, darfst du [[riichi]] ansagen. Dieses erste Rezept eignet sich für fast jedes Haus.',
              },
            },
            {
              type: 'say',
              text: {
                en: 'You declare it on your turn, together with a discard. Press Riichi first, then drop the column you don’t need.',
                de: 'Du sagst Riichi in deinem Zug an, zusammen mit einem Abwurf. Drücke zuerst Riichi und wirf dann die überflüssige Säule ab.',
              },
            },
            {
              type: 'say',
              text: {
                en: 'It costs 1,000 points and locks your house. After that you drop every column you draw, unless it finishes the house.',
                de: 'Die Ansage kostet 1.000 Punkte, und dein Haus steht damit fest. Danach wirfst du jede neue Säule ab, die es nicht vollendet.',
              },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Build until only one column is missing. Then press Riichi and discard.',
                de: 'Baue, bis nur noch eine Säule fehlt. Drücke dann Riichi und wirf eine Säule ab.',
              },
              setup: {
                size: 14,
                draws: 'no-winds',
                hand: '123m456p79s34s55z9p',
                firstDraws: '8s',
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
                en: 'Build it. Throw away every 1, every 9 and the TNT.',
                de: 'Baue dieses Rezept. Wirf dafür jede 1, jede 9 und das TNT weg.',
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
                en: 'Three of the same dragon are already a recipe. It’s called [[yakuhai]].',
                de: 'Drei gleiche Drachen sind bereits ein Rezept. Es heißt [[yakuhai]].',
              },
              tiles: ['666z'],
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'You have two wheat. Find the third and finish the house.',
                de: 'Du hast bereits zwei Weizen. Finde den dritten und stelle das Haus fertig.',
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
