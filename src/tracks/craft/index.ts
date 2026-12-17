import type { Track } from '../types';
import { blockSkin } from './blockSkin';
import { craftTexts } from './texts';

export const craftTrack: Track = {
  id: 'craft',
  title: { en: 'Mahjong with blocks', de: 'Mahjong mit Blöcken' },
  intro: {
    en: 'For everyone who already knows how to build stairs.',
    de: 'Für alle, die schon wissen, wie man Treppen baut.',
  },
  skin: blockSkin,
  entry: { path: 'craft/', title: craftTexts.title },
  stages: [
    {
      id: 'recipes',
      title: { en: 'Recipes you know', de: 'Rezepte, die du kennst' },
      goal: {
        en: 'Turn crafting recipes into sets of tiles.',
        de: 'Verwandle Rezepte in Gruppen aus Steinen.',
      },
      lessons: [
        {
          id: 'stairs',
          title: { en: 'Stairs', de: 'Treppen' },
          teaches: ['sequence'],
          screens: [
            {
              type: 'craft',
              text: { en: 'Craft stairs.', de: 'Stell eine Treppe her.' },
              recipe: 'stairs',
              bag: { cobblestone: 6, dirt: 2, stick: 2 },
              becomes: '123p',
              why: {
                en: 'One, two and three blocks high. Each tile shows just as many circles.',
                de: 'Ein, zwei und drei Blöcke hoch. Jeder Stein zeigt genauso viele Kreise.',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'In mahjong, stairs like these are called a [[sequence|sequence]].',
                de: 'In Mahjong heißt so eine Treppe [[sequence|Sequenz]].',
              },
              tiles: ['123p'],
            },
            {
              type: 'build',
              themed: true,
              text: {
                en: 'Stairs can also start higher up. Tap three columns that form stairs.',
                de: 'Eine Treppe darf weiter oben beginnen. Tippe drei Säulen an, die eine bilden.',
              },
              tiles: '1245689p',
              goal: 'sequence',
            },
            {
              type: 'pick',
              themed: true,
              text: { en: 'Which of these is stairs?', de: 'Was davon ist eine Treppe?' },
              options: [{ tiles: '345p' }, { tiles: '335p' }, { tiles: '357p' }],
              why: {
                en: 'Each column is exactly one block higher than the last.',
                de: 'Jede Säule ist genau einen Block höher als die davor.',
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
              text: { en: 'Craft a slab.', de: 'Stell eine Stufe her.' },
              recipe: 'slab',
              bag: { cobblestone: 5, stick: 2 },
              becomes: '111p',
              why: {
                en: 'It’s one block high, so the tile has one circle.',
                de: 'Sie ist einen Block hoch, also hat der Stein einen Kreis.',
              },
            },
            {
              type: 'craft',
              text: { en: 'Now a wall.', de: 'Jetzt eine Mauer.' },
              recipe: 'wall',
              bag: { cobblestone: 6, planks: 3 },
              becomes: '222p',
              why: {
                en: 'It’s two blocks high, so the tile has two circles.',
                de: 'Sie ist zwei Blöcke hoch, also hat der Stein zwei Kreise.',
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
              text: { en: 'Craft a door.', de: 'Stell eine Tür her.' },
              recipe: 'door',
              bag: { planks: 6, cobblestone: 3 },
              becomes: '33m',
              why: {
                en: 'It’s three blocks high. Count the black strokes at the top.',
                de: 'Sie ist drei Blöcke hoch. Zähl die schwarzen Striche oben.',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Two equal columns are a [[pair|pair]]. Every house needs exactly one door.',
                de: 'Zwei gleiche Säulen sind ein [[pair|Paar]]. Jedes Haus braucht genau eine Tür.',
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
                de: 'Bruchstein wird zu Pin. Zähl die Kreise.',
              },
              tiles: ['123456789p'],
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Bamboo becomes Sou. Count the sticks, except on the 1, which is a bird.',
                de: 'Bambus wird zu Sou. Zähl die Stäbe, nur die 1 ist ein Vogel.',
              },
              tiles: ['123456789s'],
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Oak becomes Man. The number is written at the top.',
                de: 'Eiche wird zu Man. Die Zahl steht oben.',
              },
              tiles: ['123456789m'],
            },
            {
              type: 'pick',
              text: {
                en: 'Which tile is a column of 4 bamboo?',
                de: 'Welcher Stein ist eine Säule aus 4 Bambus?',
              },
              options: [{ tiles: '4s' }, { tiles: '4p' }, { tiles: '5s' }],
              why: { en: '{4s} has four sticks.', de: '{4s} hat vier Stäbe.' },
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'Stairs have to be made of one material. Which of these works?',
                de: 'Eine Treppe muss aus einem einzigen Material sein. Welche geht?',
              },
              options: [{ tiles: '567s' }, { tiles: '5s6p7m' }, { tiles: '56p7s' }],
              why: {
                en: 'You can’t mix materials in a group.',
                de: 'In einer Gruppe darfst du keine Materialien mischen.',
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
        de: 'Setze die Teile zu einer ganzen Hand zusammen.',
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
                de: 'Ein Haus hat vier Mauern oder Treppen und eine Tür. Das ist eine ganze Mahjong-Hand mit 14 Steinen.',
              },
              tiles: ['123p|555p|234m|789s|66m'],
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
                de: 'Eine Säule fehlt. Sortiere den Haufen und bau dann das letzte Teil fertig.',
              },
              tiles: '45678s222p345m66p',
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'You have six parts, but a house only needs five. Which one can go?',
                de: 'Du hast sechs Teile, aber ein Haus braucht nur fünf. Welches kann weg?',
              },
              tiles: ['123p|555p|88s|67p|34s|1m9m'],
              options: [{ tiles: '1m9m' }, { tiles: '67p' }, { tiles: '123p' }],
              why: {
                en: 'Columns of 1 and 9 can’t go together. The other parts are done or nearly done.',
                de: 'Säulen mit 1 und 9 passen nicht zusammen. Die anderen Teile sind fertig oder fast fertig.',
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
                de: 'In jedem Zug wirfst du eine Säule weg und findest dann eine neue. Baue eine Mauer oder Treppe und eine Tür.',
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
                de: 'Jetzt brauchst du drei Mauern oder Treppen, aus zwei Materialien.',
              },
              setup: { size: 11, draws: 'pin-and-sou' },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'And now build the whole house.',
                de: 'Und jetzt baust du das ganze Haus.',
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
        de: 'Lerne die Muster, die eine Hand zum Gewinnen braucht.',
      },
      lessons: [
        {
          id: 'recipe-tanyao',
          title: { en: 'The first recipe', de: 'Das erste Rezept' },
          teaches: ['needs-yaku', 'tanyao'],
          screens: [
            {
              type: 'say',
              text: {
                en: 'A finished house only counts if it’s in the recipe book. A recipe is called a [[yaku]].',
                de: 'Ein fertiges Haus zählt nur, wenn es im Rezeptbuch steht. So ein Rezept heißt [[yaku]].',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'For [[tanyao]] you can only use columns that are 2 to 8 high.',
                de: 'Für [[tanyao]] darfst du nur Säulen mit 2 bis 8 Blöcken nehmen.',
              },
              tiles: ['234m|678m|345p|666s|88p'],
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Build it. Throw away every 1, every 9 and the TNT.',
                de: 'Baue es. Wirf jede 1, jede 9 und das TNT weg.',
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
                de: 'Wolle, Weizen und TNT werden zu [[dragon-tiles|Drachen]]. Sie haben keine Höhe, also kannst du damit keine Treppe bauen.',
              },
              tiles: ['567z'],
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Three of the same are already a recipe. It’s called [[yakuhai]].',
                de: 'Drei gleiche sind schon ein Rezept. Es heißt [[yakuhai]].',
              },
              tiles: ['666z'],
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'You have two wheat. Find the third and finish the house.',
                de: 'Du hast zweimal Weizen. Finde den dritten und bau das Haus fertig.',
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
        {
          id: 'recipe-riichi',
          title: { en: 'Built alone', de: 'Allein gebaut' },
          teaches: ['riichi'],
          screens: [
            {
              type: 'say',
              text: {
                en: 'You gathered every column yourself. That’s called a [[closed-hand|closed hand]].',
                de: 'Du hast jede Säule selbst gesammelt. Das nennt man eine [[closed-hand|geschlossene Hand]].',
              },
            },
            {
              type: 'say',
              text: {
                en: 'If only one column is missing, you can declare [[riichi]]. This recipe works with every house you built alone.',
                de: 'Fehlt nur noch eine Säule, kannst du [[riichi]] erklären. Das Rezept geht mit jedem Haus, das du allein gebaut hast.',
              },
            },
            {
              type: 'say',
              text: {
                en: 'It costs 1,000 points, and you can’t change your house any more. After that you can only wait.',
                de: 'Das kostet 1.000 Punkte, und du kannst dein Haus nicht mehr ändern. Danach kannst du nur noch warten.',
              },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Build until only one column is missing. Then turn on Riichi and discard.',
                de: 'Bau, bis nur noch eine Säule fehlt. Schalte dann Riichi ein und wirf ab.',
              },
              setup: {
                size: 14,
                draws: 'no-winds',
                hand: '123m456p79s34s55z9p',
                firstDraws: '8s',
                riichiAllowed: true,
              },
              explainWin: true,
            },
          ],
        },
      ],
    },
  ],
};
