import type { Text } from './types';

/** One sentence per yaku, shown while its tiles light up. */
export const yakuCaptions = {
  riichi: {
    en: 'Your hand was closed, only one tile was missing, and you paid 1,000 points to say so.',
    de: 'Deine Hand war geschlossen, nur ein Stein hat gefehlt, und du hast es für 1.000 Punkte angesagt.',
  },
  'double-riichi': {
    en: 'You declared Riichi on your very first turn.',
    de: 'Du hast gleich in deinem ersten Zug Riichi erklärt.',
  },
  ippatsu: {
    en: 'You won within one turn after Riichi, and nobody called in between.',
    de: 'Du hast innerhalb einer Runde nach Riichi gewonnen, und niemand hat dazwischen gerufen.',
  },
  'menzen-tsumo': {
    en: 'Your hand was closed, and you drew the winning tile yourself.',
    de: 'Deine Hand war geschlossen, und du hast den letzten Stein selbst gezogen.',
  },
  pinfu: {
    en: 'Four sequences, a pair that isn’t worth anything and a two-sided wait.',
    de: 'Vier Sequenzen, ein Paar ohne Wert und beidseitiges Warten.',
  },
  tanyao: {
    en: 'Only numbers from 2 to 8, with no terminals or honors.',
    de: 'Nur Zahlen von 2 bis 8, ohne Endsteine und Ehrensteine.',
  },
  iipeikou: {
    en: 'The same sequence twice.',
    de: 'Zweimal dieselbe Sequenz.',
  },
  ryanpeikou: {
    en: 'Two different sequences, and each of them twice.',
    de: 'Zwei verschiedene Sequenzen, und jede davon zweimal.',
  },
  sanshoku: {
    en: 'The same sequence in all three suits.',
    de: 'Dieselbe Sequenz in allen drei Farben.',
  },
  'sanshoku-doukou': {
    en: 'The same triplet in all three suits.',
    de: 'Derselbe Drilling in allen drei Farben.',
  },
  ittsuu: {
    en: '1 to 9 in one suit.',
    de: '1 bis 9 in einer Farbe.',
  },
  chanta: {
    en: 'A terminal or honor in every group and in the pair.',
    de: 'Ein Endstein oder Ehrenstein in jeder Gruppe und im Paar.',
  },
  junchan: {
    en: 'A terminal in every group and in the pair, but no honors.',
    de: 'Ein Endstein in jeder Gruppe und im Paar, aber keine Ehrensteine.',
  },
  honroutou: {
    en: 'Only terminals and honors.',
    de: 'Nur Endsteine und Ehrensteine.',
  },
  toitoi: {
    en: 'Four triplets or quads and no sequences.',
    de: 'Vier Drillinge oder Vierlinge und keine Sequenzen.',
  },
  sanankou: {
    en: 'Three triplets where you drew every tile yourself.',
    de: 'Drei Drillinge, bei denen du jeden Stein selbst gezogen hast.',
  },
  suuankou: {
    en: 'Four triplets where you drew every tile yourself.',
    de: 'Vier Drillinge, bei denen du jeden Stein selbst gezogen hast.',
  },
  'suuankou-tanki': {
    en: 'Four concealed triplets, and the last tile finished the pair.',
    de: 'Vier verdeckte Drillinge, und der letzte Stein hat das Paar vollendet.',
  },
  sankantsu: { en: 'Three quads.', de: 'Drei Vierlinge.' },
  suukantsu: { en: 'Four quads.', de: 'Vier Vierlinge.' },
  shousangen: {
    en: 'Two dragon triplets and a pair of the third dragon.',
    de: 'Zwei Drachen-Drillinge und ein Paar vom dritten Drachen.',
  },
  daisangen: {
    en: 'Triplets of all three dragons.',
    de: 'Drillinge von allen drei Drachen.',
  },
  honitsu: {
    en: 'One suit plus honors.',
    de: 'Eine Farbe plus Ehrensteine.',
  },
  chinitsu: {
    en: 'All tiles are from one suit, with no honors.',
    de: 'Alle Steine haben dieselbe Farbe, und es gibt keine Ehrensteine.',
  },
  chiitoitsu: {
    en: 'Seven different pairs.',
    de: 'Sieben verschiedene Paare.',
  },
  kokushi: {
    en: 'One of every terminal and honor, and one of them twice.',
    de: 'Jeder Endstein und Ehrenstein einmal, einer davon doppelt.',
  },
  'kokushi-13': {
    en: 'You already had all 13, so any of them finished the hand.',
    de: 'Du hattest schon alle 13, also hat jeder davon die Hand fertig gemacht.',
  },
  shousuushii: {
    en: 'Three wind triplets and a pair of the fourth wind.',
    de: 'Drillinge von drei Winden und ein Paar vom vierten.',
  },
  daisuushii: {
    en: 'Triplets of all four winds.',
    de: 'Drillinge von allen vier Winden.',
  },
  tsuuiisou: { en: 'Only honors.', de: 'Nur Ehrensteine.' },
  chinroutou: { en: 'Only terminals.', de: 'Nur Endsteine.' },
  ryuuiisou: {
    en: 'Only tiles that are completely green.',
    de: 'Nur Steine, die ganz grün sind.',
  },
  chuuren: {
    en: '1112345678999 in one suit, plus one more tile from that suit.',
    de: '1112345678999 in einer Farbe, plus ein weiterer Stein dieser Farbe.',
  },
  'junsei-chuuren': {
    en: 'You had 1112345678999, so every tile from that suit finished the hand.',
    de: 'Du hattest 1112345678999, also hat jeder Stein dieser Farbe die Hand fertig gemacht.',
  },
  haitei: {
    en: 'You won with the last tile of the wall.',
    de: 'Du hast mit dem letzten Stein der Mauer gewonnen.',
  },
  houtei: {
    en: 'You won with the very last discard.',
    de: 'Du hast mit dem allerletzten Abwurf gewonnen.',
  },
  rinshan: {
    en: 'You won with the replacement tile.',
    de: 'Du hast mit dem Ersatzstein gewonnen.',
  },
  chankan: {
    en: 'You took the tile someone added to their Pon.',
    de: 'Du hast den Stein genommen, den jemand an sein Pon anlegen wollte.',
  },
  tenhou: {
    en: 'The dealer had a finished hand right from the start.',
    de: 'Der Geber hatte von Anfang an eine fertige Hand.',
  },
  chiihou: {
    en: 'Your very first draw finished the hand.',
    de: 'Schon dein erster gezogener Stein hat die Hand fertig gemacht.',
  },
} satisfies Record<string, Text>;

export const yakuhaiCaptions = {
  haku: { en: 'A triplet of White Dragon.', de: 'Ein Drilling vom weißen Drachen.' },
  hatsu: { en: 'A triplet of Green Dragon.', de: 'Ein Drilling vom grünen Drachen.' },
  chun: { en: 'A triplet of Red Dragon.', de: 'Ein Drilling vom roten Drachen.' },
  'round-wind': {
    en: 'A triplet of the prevailing wind.',
    de: 'Ein Drilling vom Rundenwind.',
  },
  'seat-wind': { en: 'A triplet of your own wind.', de: 'Ein Drilling von deinem Platzwind.' },
} satisfies Record<string, Text>;

export const bonusCaptions = {
  dora: {
    en: 'The dora is the tile after the indicator. Each one is worth 1 han.',
    de: 'Dora ist der Stein nach dem Anzeiger. Jeder davon bringt 1 Han.',
  },
  kandora: {
    en: 'Every Kan reveals one more indicator.',
    de: 'Jedes Kan deckt einen weiteren Anzeiger auf.',
  },
  uradora: {
    en: 'After Riichi, the tile under the indicator is an indicator too.',
    de: 'Nach Riichi ist auch der Stein unter dem Anzeiger ein Anzeiger.',
  },
  'red-tiles': {
    en: 'Each red five adds 1 han.',
    de: 'Jede rote Fünf bringt 1 Han.',
  },
  kita: {
    en: 'Each North set aside adds 1 han.',
    de: 'Jeder abgelegte Nordwind bringt 1 Han.',
  },
} satisfies Record<string, Text>;

export const fuCaptions = {
  base: { en: 'Every hand', de: 'Jede Hand' },
  chiitoitsu: { en: 'Seven Pairs, always 25', de: 'Chiitoitsu, immer 25' },
  triplet: { en: 'Triplet', de: 'Drilling' },
  quad: { en: 'Quad', de: 'Vierling' },
  pair: { en: 'Value pair', de: 'Wertvolles Paar' },
  'pair-wait': { en: 'Pair wait', de: 'Warten auf das Paar' },
  'closed-wait': { en: 'Middle wait', de: 'Warten auf die Mitte' },
  'edge-wait': { en: 'Edge wait', de: 'Warten am Rand' },
  'closed-ron': { en: 'Closed hand with Ron', de: 'Geschlossene Hand mit Ron' },
  tsumo: { en: 'Tsumo', de: 'Tsumo' },
} satisfies Record<string, Text>;

export const badgeLabels = {
  'riichi-stick': { en: 'Riichi stick', de: 'Riichi-Stab' },
  'one-turn': { en: 'Within one turn', de: 'Innerhalb einer Runde' },
  'own-draw': { en: 'From the wall', de: 'Aus der Mauer' },
  concealed: { en: 'Drawn yourself', de: 'Selbst gezogen' },
  'last-tile': { en: 'Last tile', de: 'Letzter Stein' },
  'dead-wall': { en: 'From the dead wall', de: 'Aus der Toten Mauer' },
  'robbed-kan': { en: 'Taken from a Kan', de: 'Aus einem Kan' },
  'first-turn': { en: 'First turn', de: 'Erster Zug' },
} satisfies Record<string, Text>;

export type Badge = keyof typeof badgeLabels;
