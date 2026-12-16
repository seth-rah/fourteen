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
                en: 'One, two, three blocks high. Each tile shows as many circles.',
                de: 'Ein, zwei, drei Blöcke hoch. Jeder Stein zeigt genauso viele Kreise.',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'One, two, three blocks. In mahjong, stairs are a [[sequence|sequence]].',
                de: 'Ein, zwei, drei Blöcke. In Mahjong ist eine Treppe eine [[sequence|Sequence]].',
              },
              tiles: ['123p'],
            },
            {
              type: 'build',
              themed: true,
              text: {
                en: 'Stairs may start higher up. Tap three columns that form stairs.',
                de: 'Eine Treppe darf weiter oben beginnen. Tippe drei Säulen an, die eine bilden.',
              },
              tiles: '1245689p',
              goal: 'sequence',
            },
            {
              type: 'pick',
              themed: true,
              text: { en: 'Which one is stairs?', de: 'Was ist eine Treppe?' },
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
              why: { en: 'One block high, so one circle.', de: 'Ein Block hoch, also ein Kreis.' },
            },
            {
              type: 'craft',
              text: { en: 'Now a wall.', de: 'Jetzt eine Mauer.' },
              recipe: 'wall',
              bag: { cobblestone: 6, planks: 3 },
              becomes: '222p',
              why: {
                en: 'Two blocks high, so two circles.',
                de: 'Zwei Blöcke hoch, also zwei Kreise.',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Three columns of the same height. That is a [[triplet|triplet]].',
                de: 'Drei gleich hohe Säulen. Das ist ein [[triplet|Triplet]].',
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
                en: 'Three blocks high. Count the black strokes at the top.',
                de: 'Drei Blöcke hoch. Zähl die schwarzen Striche oben.',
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
                en: 'Bamboo becomes Sou. Count the sticks, only the 1 is a bird.',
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
              why: { en: '{4s}: four sticks.', de: '{4s}: vier Stäbe.' },
            },
            {
              type: 'pick',
              themed: true,
              text: {
                en: 'Stairs need a single material. Which one works?',
                de: 'Eine Treppe braucht ein einziges Material. Welche geht?',
              },
              options: [{ tiles: '567s' }, { tiles: '5s6p7m' }, { tiles: '56p7s' }],
              why: {
                en: 'Mixed materials never form a group.',
                de: 'Gemischte Materialien bilden nie eine Gruppe.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'building',
      title: { en: 'Build a house', de: 'Bau ein Haus' },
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
                en: 'A house has four walls or stairs, and one door. That is a full mahjong hand: 14 tiles.',
                de: 'Ein Haus hat vier Mauern oder Treppen und eine Tür. Das ist eine ganze Mahjong-Hand: 14 Steine.',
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
                en: 'Six parts, but a house only has five. Which one goes?',
                de: 'Sechs Teile, aber ein Haus hat nur fünf. Welches kommt weg?',
              },
              tiles: ['123p|555p|88s|67p|34s|1m9m'],
              options: [{ tiles: '1m9m' }, { tiles: '67p' }, { tiles: '123p' }],
              why: {
                en: 'Columns of 1 and 9 never fit together. The others are done or nearly done.',
                de: 'Säulen mit 1 und 9 passen nie zusammen. Die anderen sind fertig oder fast fertig.',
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
                en: 'Each turn you drop one column, then you find a new one. Build one wall or stairs, and a door.',
                de: 'In jedem Zug wirfst du eine Säule weg und findest dann eine neue. Baue eine Mauer oder Treppe und eine Tür.',
              },
              setup: { size: 5, draws: 'pin' },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Now with two walls or stairs.',
                de: 'Jetzt mit zwei Mauern oder Treppen.',
              },
              setup: { size: 8, draws: 'numbers' },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'And now the whole house.',
                de: 'Und jetzt das ganze Haus.',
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
      lessons: [
        {
          id: 'recipe-tanyao',
          title: { en: 'First recipe', de: 'Das erste Rezept' },
          teaches: ['needs-yaku', 'tanyao'],
          screens: [
            {
              type: 'say',
              text: {
                en: 'A finished house only counts if it matches the recipe book. Each recipe is called a [[yaku]].',
                de: 'Ein fertiges Haus zählt nur, wenn es im Rezeptbuch steht. Jedes Rezept heißt [[yaku]].',
              },
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: '[[tanyao]]: only columns from 2 to 8 high.',
                de: '[[tanyao]]: nur Säulen mit 2 bis 8 Blöcken.',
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
                en: 'Wool, wheat and TNT become the [[dragon-tiles|dragons]]. They have no height, so they never form stairs.',
                de: 'Wolle, Weizen und TNT werden zu [[dragon-tiles|Dragons]]. Sie haben keine Höhe und bilden nie eine Treppe.',
              },
              tiles: ['567z'],
            },
            {
              type: 'say',
              themed: true,
              text: {
                en: 'Three of the same are a recipe on their own: [[yakuhai]].',
                de: 'Drei gleiche sind allein schon ein Rezept: [[yakuhai]].',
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
                en: 'You gathered every column yourself. That is a [[closed-hand|closed hand]].',
                de: 'Du hast jede Säule selbst gesammelt. Das ist eine [[closed-hand|geschlossene Hand]].',
              },
            },
            {
              type: 'say',
              text: {
                en: 'One column short? Declare [[riichi]], a recipe for every closed house.',
                de: 'Eine Säule fehlt noch? Erkläre [[riichi]], ein Rezept für jedes allein gebaute Haus.',
              },
            },
            {
              type: 'say',
              text: {
                en: 'It costs 1,000 points and locks your plan. After that you can only wait.',
                de: 'Es kostet 1.000 Punkte und legt deinen Plan fest. Danach kannst du nur noch warten.',
              },
            },
            {
              type: 'solo',
              themed: true,
              text: {
                en: 'Get one column away, turn on Riichi, then discard.',
                de: 'Bring das Haus auf eine Säule, schalte Riichi ein und wirf dann ab.',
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
