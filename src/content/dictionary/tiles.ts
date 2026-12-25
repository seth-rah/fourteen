import { readWithoutMarks } from '../shortcuts';
import type { DictionaryEntry } from './types';

export const tileEntries: DictionaryEntry[] = [
  {
    id: 'mahjong-tiles',
    categories: ['tiles'],
    level: 'essential',
    summary: {
      en: 'There are 136 tiles: 34 different tiles, and four copies of each tile.',
      de: 'Das Spiel besteht aus 136 Steinen: 34 verschiedene, jeder davon viermal.',
    },
    points: [
      { en: 'Man: {123456789m}', de: 'Man: {123456789m}' },
      { en: 'Pin: {123456789p}', de: 'Pin: {123456789p}' },
      { en: 'Sou: {123456789s}', de: 'Sou: {123456789s}' },
      { en: 'Honors: {1234567z}', de: 'Ehrensteine: {1234567z}' },
    ],
    related: ['number-tiles', 'honor-tiles', 'reading-tiles'],
  },
  {
    id: 'reading-tiles',
    categories: ['tiles'],
    level: 'advanced',
    aliases: ['corner marks', 'kanji', 'learn tiles'],
    summary: {
      en: 'Real tiles have no marks in the corner, but each tile looks like something. Once you know these pictures, you can turn the marks off in the settings.',
      de: 'Echte Steine tragen keine Zeichen in der Ecke, aber jeder erinnert an ein bestimmtes Bild. Kennst du diese Bilder, kannst du die Eckzeichen in den Einstellungen ausschalten.',
    },
    related: ['mahjong-tiles'],
    tryIt: readWithoutMarks,
  },
  {
    id: 'number-tiles',
    categories: ['tiles'],
    level: 'essential',
    topics: ['man', 'pin', 'sou'],
    aliases: [
      'suits',
      'wan',
      'characters',
      'dots',
      'wheels',
      'circles',
      'bams',
      'bamboo',
      'sticks',
    ],
    summary: {
      en: 'There are three suits, each with numbers from 1 to 9. You can only make a [[sequence|sequence]] with these tiles.',
      de: 'Es gibt drei Farben mit Zahlen von 1 bis 9. Nur aus diesen Steinen lässt sich eine [[sequence|Sequenz]] bilden.',
    },
    points: [
      {
        en: 'Man, also called characters: {123456789m}',
        de: 'Man, auch Schriftzeichen genannt: {123456789m}',
      },
      {
        en: 'Pin, also called dots or wheels: {123456789p}',
        de: 'Pin, auch Punkte oder Räder genannt: {123456789p}',
      },
      {
        en: 'Sou, also called bamboo: {123456789s}',
        de: 'Sou, auch Bambus genannt: {123456789s}',
      },
    ],
    related: ['terminals-honors', 'simple-tiles', 'honor-tiles'],
  },
  {
    id: 'terminals-honors',
    categories: ['tiles'],
    level: 'essential',
    topics: ['terminal-tiles'],
    aliases: ['yaochuu', 'orphans'],
    summary: {
      en: 'The 1s and 9s are called terminals. Together with the honors they’re the hardest tiles to use.',
      de: 'Die Steine mit 1 und 9 heißen Endsteine. Zusammen mit den Ehrensteinen sind sie am wenigsten nützlich.',
    },
    points: [
      { en: 'Terminals: {19m19p19s}', de: 'Endsteine: {19m19p19s}' },
      { en: 'Honors: {1234567z}', de: 'Ehrensteine: {1234567z}' },
      {
        en: '[[tanyao]] doesn’t allow any terminals or honors.',
        de: 'Für [[tanyao]] sind Endsteine und Ehrensteine nicht erlaubt.',
      },
      {
        en: 'Triplets of terminals or honors give you more [[fu]].',
        de: 'Drillinge aus Endsteinen oder Ehrensteinen bringen mehr [[fu]].',
      },
    ],
    related: ['simple-tiles', 'honor-tiles', 'chanta', 'kokushi'],
  },
  {
    id: 'simple-tiles',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['tanyaohai', 'middle tiles'],
    summary: {
      en: 'The numbers from 2 to 8. They fit into a lot of sequences, so they’re the most useful tiles.',
      de: 'Die Zahlen von 2 bis 8. Mit ihnen sind viele Sequenzen möglich, deshalb sind sie die nützlichsten Steine.',
    },
    points: [
      {
        en: 'If your hand only has simple tiles, you get [[tanyao]].',
        de: 'Besteht deine Hand nur aus Mittelsteinen, erfüllt sie [[tanyao]].',
      },
      {
        en: 'The numbers 3 to 7 are the most useful. {5p} fits {345p}, {456p} and {567p}.',
        de: 'Am nützlichsten sind 3 bis 7. {5p} ist zum Beispiel Teil von {345p}, {456p} und {567p}.',
      },
    ],
    related: ['terminals-honors', 'tile-efficiency'],
  },
  {
    id: 'honor-tiles',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['tsuupai', 'honours'],
    summary: {
      en: 'There are four winds and three dragons. You can’t make sequences with them, only pairs, triplets and quads.',
      de: 'Es gibt vier Winde und drei Drachen. Aus ihnen lassen sich keine Sequenzen bilden, nur Paare, Drillinge und Vierlinge.',
    },
    points: [
      { en: 'Winds: {1234z}', de: 'Winde: {1234z}' },
      { en: 'Dragons: {567z}', de: 'Drachen: {567z}' },
      {
        en: 'If you only have a single copy of an honor, it’s usually the first tile you discard.',
        de: 'Ein einzelner Ehrenstein ist meist der erste Stein, den du abwirfst.',
      },
    ],
    related: ['wind-tiles', 'dragon-tiles', 'yakuhai'],
  },
  {
    id: 'wind-tiles',
    categories: ['tiles'],
    level: 'essential',
    topics: ['prevailing-wind', 'seat-wind'],
    aliases: ['round wind', 'own wind', 'prevailing winds', 'seat winds', 'ton nan shaa pei'],
    summary: {
      en: 'East, South, West and North: {1234z}. A triplet is only [[yakuhai]] if it’s your own wind or the wind of the round.',
      de: 'Ost, Süd, West und Nord: {1234z}. Ein Drilling zählt nur dann als [[yakuhai]], wenn es dein Platzwind oder der Rundenwind ist.',
    },
    points: [
      {
        en: 'Seat wind: the dealer is East. South, West and North follow in turn order.',
        de: 'Platzwind: Der Geber ist Ost. Süd, West und Nord folgen in Zugreihenfolge.',
      },
      {
        en: 'Prevailing wind: East in the East round, South in the South round.',
        de: 'Rundenwind: Ost in der Ostrunde, Süd in der Südrunde.',
      },
      {
        en: 'If your seat wind and the prevailing wind are the same, a triplet of this wind gives you 2 han.',
        de: 'Sind Platzwind und Rundenwind gleich, bringt ein Drilling aus diesem Wind 2 Han.',
      },
    ],
    related: ['yakuhai', 'round', 'dealer-non-dealer'],
  },
  {
    id: 'dragon-tiles',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['haku', 'hatsu', 'chun', 'white dragon', 'green dragon', 'red dragon'],
    summary: {
      en: 'White, Green and Red: {567z}. A triplet of any dragon is always [[yakuhai]].',
      de: 'Weiß, Grün und Rot: {567z}. Ein Drilling aus Drachen ist immer [[yakuhai]].',
    },
    points: [
      { en: 'White is called Haku.', de: 'Der weiße Drache heißt Haku.' },
      { en: 'Green is called Hatsu.', de: 'Der grüne Drache heißt Hatsu.' },
      { en: 'Red is called Chun.', de: 'Der rote Drache heißt Chun.' },
    ],
    related: ['yakuhai', 'shousangen', 'daisangen'],
  },
  {
    id: 'blocks',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['sets', 'melds', 'block theory', 'five blocks', 'groups'],
    summary: {
      en: 'A normal hand has five blocks: four groups of three and one pair.',
      de: 'Eine normale Hand hat fünf Blöcke: vier Gruppen und ein Paar.',
    },
    points: [
      { en: 'Finished: {234p}{777s}{55m}', de: 'Vollständig: {234p}{777s}{55m}' },
      { en: 'Unfinished: {45m} or {88p}', de: 'Unfertig: {45m} oder {88p}' },
      {
        en: 'If you have six blocks, discard the weakest block.',
        de: 'Hast du sechs Blöcke, löse den schwächsten Block auf.',
      },
    ],
    related: ['sequence', 'triplet', 'pair', 'taatsu'],
  },
  {
    id: 'sequence',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['run', 'straight', 'sequences'],
    summary: {
      en: 'Three numbers in a row from one suit, like {456s}.',
      de: 'Drei aufeinanderfolgende Zahlen einer Farbe, zum Beispiel {456s}.',
    },
    points: [
      {
        en: 'A sequence can’t go past 9, so {891m} isn’t a sequence.',
        de: 'Nach der 9 ist Schluss, {891m} ist also keine Sequenz.',
      },
      {
        en: 'You can’t mix suits, so {2m3p4s} isn’t a sequence either.',
        de: 'Alle drei Steine müssen dieselbe Farbe haben, {2m3p4s} ist also auch keine Sequenz.',
      },
      {
        en: 'Honors can’t form a sequence.',
        de: 'Aus Ehrensteinen lässt sich keine Sequenz bilden.',
      },
    ],
    related: ['triplet', 'chi', 'pinfu'],
  },
  {
    id: 'triplet',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['triplets', 'ankou', 'minkou', 'three of a kind'],
    summary: {
      en: 'Three of the same tile, like {777p}.',
      de: 'Drei gleiche Steine, zum Beispiel {777p}.',
    },
    points: [
      {
        en: 'If you drew all three tiles yourself, the triplet is concealed.',
        de: 'Hast du alle drei Steine selbst gezogen, ist der Drilling verdeckt.',
      },
      {
        en: 'If you called [[pon]] to finish the triplet, the triplet is open.',
        de: 'Hast du für den Drilling [[pon]] gerufen, ist er offen.',
      },
      {
        en: 'A triplet gives you more [[fu]] than a sequence.',
        de: 'Ein Drilling bringt mehr [[fu]] als eine Sequenz.',
      },
    ],
    related: ['sequence', 'quad', 'toitoi'],
  },
  {
    id: 'quad',
    categories: ['tiles'],
    level: 'useful',
    aliases: ['quads', 'four of a kind', 'ankan', 'minkan'],
    summary: {
      en: 'Four of the same tile that you declared with [[kan]]. The four tiles still count as one group.',
      de: 'Vier gleiche Steine, die du mit [[kan]] angesagt hast. Sie zählen weiterhin als eine Gruppe.',
    },
    points: [
      {
        en: 'You draw a replacement tile so that your hand still has enough tiles.',
        de: 'Du ziehst einen Ersatzstein, damit deine Hand vollständig werden kann.',
      },
      {
        en: 'If you have all four tiles but don’t declare Kan, they’re just a triplet and one extra tile.',
        de: 'Ohne die Ansage sind vier gleiche Steine nur ein Drilling und ein einzelner Stein.',
      },
    ],
    related: ['kan', 'kandora-uradora', 'dead-wall-rinshan'],
  },
  {
    id: 'pair',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['pairs', 'head', 'atama', 'eyes'],
    summary: {
      en: 'Two of the same tile, like {99m}. A normal hand needs exactly one pair.',
      de: 'Zwei gleiche Steine, zum Beispiel {99m}. Eine normale Hand braucht genau ein Paar.',
    },
    points: [
      {
        en: 'A second pair can still become a triplet.',
        de: 'Aus einem zweiten Paar kann noch ein Drilling werden.',
      },
      {
        en: 'You can also win with seven pairs, which is called [[chiitoitsu]].',
        de: 'Auch sieben Paare ergeben eine Gewinnhand, genannt [[chiitoitsu]].',
      },
    ],
    related: ['blocks', 'chiitoitsu'],
  },
  {
    id: 'taatsu',
    categories: ['tiles'],
    level: 'useful',
    aliases: ['ryanmen', 'kanchan', 'penchan', 'two-sided', 'protorun', 'incomplete sequence'],
    summary: {
      en: 'Two tiles that only need one more tile to be a sequence.',
      de: 'Zwei Steine, denen nur noch ein Stein zu einer Sequenz fehlt.',
    },
    points: [
      {
        en: '{45p} is open on both sides. {3p} and {6p} finish it. The game has four copies of {3p} and four copies of {6p}, so 8 tiles can help you.',
        de: '{45p} ist nach beiden Seiten offen. {3p} und {6p} vervollständigen den Block. Beide gibt es je viermal im Spiel, also können dir 8 Steine helfen.',
      },
      {
        en: '{46p} has a gap, and only {5p} finishes it. There are only four copies of {5p} in the whole game.',
        de: '{46p} hat eine Lücke, und nur {5p} schließt sie. {5p} gibt es im ganzen Spiel nur viermal.',
      },
      {
        en: '{12p} is at the edge, and only {3p} finishes it. There are only four copies of {3p} in the whole game.',
        de: '{12p} liegt am Rand, und nur {3p} vervollständigt den Block. {3p} gibt es im ganzen Spiel nur viermal.',
      },
      {
        en: 'Five numbers in a row are even better: {23456p} waits for {1p}, {4p} and {7p}.',
        de: 'Noch besser sind fünf aufeinanderfolgende Zahlen: {23456p} wartet auf {1p}, {4p} und {7p}.',
      },
    ],
    related: ['blocks', 'tile-efficiency', 'nidouke'],
  },
  {
    id: 'red-tiles',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['red five', 'red fives', 'aka', 'aka dora'],
    summary: {
      en: 'One 5 in each suit is red: {0m0p0s}. Each red 5 is worth 1 han, but it isn’t a yaku.',
      de: 'In jeder Farbe ist eine 5 rot: {0m0p0s}. Jede rote 5 bringt 1 Han, ist aber kein Yaku.',
    },
    points: [
      {
        en: 'You can use a red 5 in groups and pairs like any other 5.',
        de: 'In Gruppen und Paaren verwendest du eine rote 5 wie jede andere 5.',
      },
      {
        en: 'If the indicator also makes this 5 a dora, the red 5 is worth 2 han.',
        de: 'Macht der Anzeiger diese 5 zusätzlich zur Dora, bringt die rote 5 2 Han.',
      },
      {
        en: 'With 3 players, the only red fives are {0p0s}.',
        de: 'Zu dritt gibt es nur diese roten Fünfen: {0p0s}.',
      },
    ],
    related: ['dora', 'kandora-uradora'],
  },
  {
    id: 'kandora-uradora',
    categories: ['tiles'],
    level: 'useful',
    topics: ['kandora', 'uradora'],
    aliases: ['kan dora', 'ura dora', 'kan ura'],
    summary: {
      en: 'There are two more kinds of dora. Every Kan opens another indicator, and if you win with [[riichi]] you get the hidden dora too.',
      de: 'Es gibt zwei weitere Arten von Dora. Jedes Kan deckt einen neuen Anzeiger auf, und wer mit [[riichi]] gewinnt, bekommt auch die verdeckte Dora.',
    },
    points: [
      {
        en: 'Kandora counts for everyone, not just for the player with the Kan.',
        de: 'Kandora gilt für alle, nicht nur für die Person mit dem Kan.',
      },
      {
        en: 'For Uradora there’s a second indicator under the first indicator. You only look at the second indicator after the win.',
        de: 'Für Uradora liegt unter dem ersten Anzeiger ein zweiter Anzeiger. Er wird erst nach dem Sieg aufgedeckt.',
      },
    ],
    related: ['dora', 'kan', 'riichi'],
  },
  {
    id: 'dead-wall-rinshan',
    categories: ['tiles'],
    level: 'useful',
    topics: ['dead-wall', 'rinshan-tiles'],
    aliases: ['rinshan', 'rinshanpai', 'replacement tile'],
    summary: {
      en: 'The last 14 tiles of the wall, which nobody draws in normal play. The dora indicators and the replacement tiles are part of these 14 tiles.',
      de: 'Die letzten 14 Steine der Mauer, die normalerweise niemand zieht. Dort liegen die Dora-Anzeiger und die Ersatzsteine.',
    },
    points: [
      {
        en: 'Five tiles in the upper row are dora indicators. One is open from the start, and each [[kan]] opens another.',
        de: 'Fünf Steine der oberen Reihe sind Dora-Anzeiger. Einer liegt von Anfang an offen, und jedes [[kan]] deckt einen weiteren auf.',
      },
      {
        en: 'The five tiles below the dora indicators are for [[uradora]]. They’re only turned over if someone wins after [[riichi]].',
        de: 'Die fünf Steine unter den Dora-Anzeigern bestimmen [[uradora]]. Sie werden nur aufgedeckt, wenn jemand nach [[riichi]] gewinnt.',
      },
      {
        en: 'The other four tiles are replacement tiles for a Kan or Kita. If you win with a replacement tile, it’s [[rinshan]].',
        de: 'Die übrigen vier Steine sind Ersatzsteine für Kan oder Kita. Ein Sieg mit einem Ersatzstein heißt [[rinshan]].',
      },
      {
        en: 'Every time a replacement tile is drawn, the normal wall gets one tile shorter.',
        de: 'Mit jedem gezogenen Ersatzstein wird die normale Mauer um einen Stein kürzer.',
      },
    ],
    related: ['kan', 'kandora-uradora'],
  },
];
