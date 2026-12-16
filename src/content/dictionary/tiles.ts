import type { DictionaryEntry } from './types';

export const tileEntries: DictionaryEntry[] = [
  {
    id: 'mahjong-tiles',
    categories: ['tiles'],
    level: 'essential',
    summary: {
      en: '136 tiles: 34 different ones, four copies of each.',
      de: '136 Steine: 34 verschiedene, jeder viermal.',
    },
    points: [
      { en: 'Man: {123456789m}', de: 'Man: {123456789m}' },
      { en: 'Pin: {123456789p}', de: 'Pin: {123456789p}' },
      { en: 'Sou: {123456789s}', de: 'Sou: {123456789s}' },
      { en: 'Honors: {1234567z}', de: 'Honors: {1234567z}' },
    ],
    related: ['number-tiles', 'honor-tiles', 'reading-tiles'],
  },
  {
    id: 'reading-tiles',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['corner marks', 'kanji', 'learn tiles'],
    summary: {
      en: 'Every tile looks like something. Use these pictures and you can switch the marks off.',
      de: 'Jeder Stein sieht nach etwas aus. Mit diesen Bildern kannst du die Zeichen ausschalten.',
    },
    related: ['mahjong-tiles'],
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
      en: 'Three suits, each from 1 to 9. Only these can form a [[sequence|sequence]].',
      de: 'Drei Farben, jeweils von 1 bis 9. Nur sie können eine [[sequence|Sequence]] bilden.',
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
      en: 'Terminals are the 1s and 9s. Together with the honors they are the hardest tiles to use.',
      de: 'Terminals sind die 1en und 9en. Zusammen mit den Honors sind sie am schwersten zu verwenden.',
    },
    points: [
      { en: 'Terminals: {19m19p19s}', de: 'Terminals: {19m19p19s}' },
      { en: 'Honors: {1234567z}', de: 'Honors: {1234567z}' },
      { en: 'They block [[tanyao]].', de: 'Sie verhindern [[tanyao]].' },
      { en: 'Triplets of them earn more [[fu]].', de: 'Triplets daraus bringen mehr [[fu]].' },
    ],
    related: ['simple-tiles', 'honor-tiles', 'chanta', 'kokushi'],
  },
  {
    id: 'simple-tiles',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['tanyaohai', 'middle tiles'],
    summary: {
      en: 'The numbers 2 to 8. They fit into many sequences, so they are the most useful tiles.',
      de: 'Die Zahlen 2 bis 8. Sie passen in viele Sequences und sind deshalb am nützlichsten.',
    },
    points: [
      { en: 'A hand of only these is [[tanyao]].', de: 'Eine Hand nur daraus ist [[tanyao]].' },
      {
        en: '3 to 7 are the strongest. {5p} fits {345p}, {456p} and {567p}.',
        de: '3 bis 7 sind am stärksten. {5p} passt in {345p}, {456p} und {567p}.',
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
      en: 'Four winds and three dragons. They never form a sequence, only pairs, triplets and quads.',
      de: 'Vier Winds und drei Dragons. Sie bilden nie eine Sequence, nur Paare, Triplets und Quads.',
    },
    points: [
      { en: 'Winds: {1234z}', de: 'Winds: {1234z}' },
      { en: 'Dragons: {567z}', de: 'Dragons: {567z}' },
      {
        en: 'A lone honor is usually the first tile to discard.',
        de: 'Ein einzelner Honor ist meist dein erster Discard.',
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
      en: 'East, South, West, North: {1234z}. A triplet only counts as [[yakuhai]] if the wind is yours or the round’s.',
      de: 'East, South, West, North: {1234z}. Ein Triplet zählt nur als [[yakuhai]], wenn der Wind deiner oder der der Runde ist.',
    },
    points: [
      {
        en: 'Seat wind: the dealer is East, then South, West and North in turn order.',
        de: 'Seat Wind: Der Dealer ist East, danach South, West und North in Zugreihenfolge.',
      },
      {
        en: 'Prevailing wind: East in the East round, South in the South round.',
        de: 'Prevailing Wind: East in der East-Runde, South in der South-Runde.',
      },
      {
        en: 'If both are the same wind, its triplet gives 2 han.',
        de: 'Sind beide derselbe Wind, bringt das Triplet 2 Han.',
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
      de: 'White, Green und Red: {567z}. Ein Triplet aus Dragons ist immer [[yakuhai]].',
    },
    points: [
      { en: 'White is called Haku.', de: 'White heißt Haku.' },
      { en: 'Green is called Hatsu.', de: 'Green heißt Hatsu.' },
      { en: 'Red is called Chun.', de: 'Red heißt Chun.' },
    ],
    related: ['yakuhai', 'shousangen', 'daisangen'],
  },
  {
    id: 'blocks',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['sets', 'melds', 'block theory', 'five blocks', 'groups'],
    summary: {
      en: 'A normal hand is five blocks: four groups of three and one pair.',
      de: 'Eine normale Hand besteht aus fünf Blöcken: vier Dreiergruppen und ein Paar.',
    },
    points: [
      { en: 'Finished: {234p}{777s}{55m}', de: 'Fertig: {234p}{777s}{55m}' },
      { en: 'Unfinished: {45m} or {88p}', de: 'Unfertig: {45m} oder {88p}' },
      {
        en: 'With six blocks, discard the weakest one.',
        de: 'Bei sechs Blöcken wirfst du den schwächsten ab.',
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
      en: 'Three numbers in a row in one suit, such as {456s}.',
      de: 'Drei Zahlen in Folge in einer Farbe, zum Beispiel {456s}.',
    },
    points: [
      {
        en: 'No wrapping: {891m} is not a sequence.',
        de: 'Kein Umlauf: {891m} ist keine Sequence.',
      },
      {
        en: 'No mixing: {2m3p4s} is not one either.',
        de: 'Kein Mischen: {2m3p4s} ist auch keine.',
      },
      { en: 'Honors never form one.', de: 'Honors bilden nie eine.' },
    ],
    related: ['triplet', 'chi', 'pinfu'],
  },
  {
    id: 'triplet',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['triplets', 'ankou', 'minkou', 'three of a kind'],
    summary: {
      en: 'Three identical tiles, such as {777p}.',
      de: 'Drei gleiche Steine, zum Beispiel {777p}.',
    },
    points: [
      { en: 'Drawn yourself, it stays concealed.', de: 'Selbst gezogen bleibt es verdeckt.' },
      { en: 'Called with [[pon]], it is open.', de: 'Mit [[pon]] gecallt ist es offen.' },
      {
        en: 'It earns more [[fu]] than a sequence.',
        de: 'Es bringt mehr [[fu]] als eine Sequence.',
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
      en: 'Four identical tiles, declared with [[kan]]. It still counts as one group.',
      de: 'Vier gleiche Steine, mit [[kan]] angesagt. Sie zählen weiter als eine Gruppe.',
    },
    points: [
      {
        en: 'You draw a replacement tile, so the hand still has enough tiles.',
        de: 'Du ziehst einen Ersatzstein, damit deine Hand vollständig bleibt.',
      },
      {
        en: 'Four in hand without Kan are just a triplet plus one.',
        de: 'Vier auf der Hand ohne Kan sind nur ein Triplet plus ein Stein.',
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
      en: 'Two identical tiles, such as {99m}. A normal hand needs exactly one.',
      de: 'Zwei gleiche Steine, zum Beispiel {99m}. Eine normale Hand braucht genau eins.',
    },
    points: [
      {
        en: 'A second pair can still grow into a triplet.',
        de: 'Ein zweites Paar kann noch ein Triplet werden.',
      },
      {
        en: 'Seven pairs are a hand too: [[chiitoitsu]].',
        de: 'Sieben Paare sind auch eine Hand: [[chiitoitsu]].',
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
      en: 'Two tiles that need one more to become a sequence.',
      de: 'Zwei Steine, denen einer zur Sequence fehlt.',
    },
    points: [
      {
        en: 'Two-sided {45p}: {3p} or {6p}, 8 tiles.',
        de: 'Beidseitig {45p}: {3p} oder {6p}, 8 Steine.',
      },
      { en: 'Middle {46p}: only {5p}, 4 tiles.', de: 'Mitte {46p}: nur {5p}, 4 Steine.' },
      { en: 'Edge {12p}: only {3p}, 4 tiles.', de: 'Rand {12p}: nur {3p}, 4 Steine.' },
    ],
    related: ['blocks', 'tile-efficiency', 'nidouke'],
  },
  {
    id: 'red-tiles',
    categories: ['tiles'],
    level: 'essential',
    aliases: ['red five', 'red fives', 'aka', 'aka dora'],
    summary: {
      en: 'One 5 in each suit is red: {0m0p0s}. Each adds 1 han, but none is a yaku.',
      de: 'Eine 5 pro Farbe ist rot: {0m0p0s}. Jede bringt 1 Han, ist aber kein Yaku.',
    },
    points: [
      { en: 'It plays like any other 5.', de: 'Sie spielt sich wie jede andere 5.' },
      { en: 'If 5 is also dora, it counts twice.', de: 'Ist die 5 auch Dora, zählt sie doppelt.' },
      { en: 'With 3 players only {0p0s} are used.', de: 'Zu dritt gibt es nur {0p0s}.' },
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
      en: 'Extra dora: one more indicator per Kan, and hidden ones for players who win after [[riichi]].',
      de: 'Zusätzliche Dora: ein weiterer Indicator pro Kan, und verdeckte für alle, die nach [[riichi]] gewinnen.',
    },
    points: [
      {
        en: 'Kandora counts for everyone, not only for the player with the Kan.',
        de: 'Kandora zählt für alle, nicht nur für die Person mit dem Kan.',
      },
      {
        en: 'Uradora lies under each indicator and is checked after the win.',
        de: 'Uradora liegt unter jedem Indicator und wird nach dem Sieg aufgedeckt.',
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
      en: '14 tiles at the end of the wall that nobody draws normally. They hold the dora indicators and the replacement tiles.',
      de: '14 Steine am Ende der Wall, die niemand normal zieht. Dort liegen die Dora Indicators und die Ersatzsteine.',
    },
    points: [
      {
        en: 'Five tiles of the upper row are dora indicators. One is open from the start, each [[kan]] opens another.',
        de: 'Fünf Steine der oberen Reihe sind Dora Indicators. Einer ist von Anfang an offen, jedes [[kan]] öffnet einen weiteren.',
      },
      {
        en: 'The five below are for [[uradora]]. Only a win after [[riichi]] turns them over.',
        de: 'Die fünf darunter sind für [[uradora]]. Nur ein Sieg nach [[riichi]] deckt sie auf.',
      },
      {
        en: 'The other four are replacement tiles, drawn after a Kan or Kita. Winning on one is [[rinshan]].',
        de: 'Die anderen vier sind Ersatzsteine, die du nach Kan oder Kita ziehst. Ein Sieg damit ist [[rinshan]].',
      },
      {
        en: 'Each one drawn makes the normal wall one tile shorter.',
        de: 'Jeder gezogene macht die normale Wall um einen Stein kürzer.',
      },
    ],
    related: ['kan', 'kandora-uradora'],
  },
];
