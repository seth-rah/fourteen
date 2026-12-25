import type { Text } from './types';

/** One sentence per yaku, shown while its tiles light up. */
export const yakuCaptions = {
  riichi: {
    en: 'Your hand was closed, only one tile was missing, and you paid 1,000 points to say so.',
    de: 'Deiner geschlossenen Hand fehlte nur noch ein Stein, und du hast das für 1.000 Punkte angesagt.',
  },
  'double-riichi': {
    en: 'You declared Riichi on your very first turn.',
    de: 'Du hast schon in deinem ersten Zug Riichi angesagt.',
  },
  ippatsu: {
    en: 'You won within one turn after Riichi, and nobody called in between.',
    de: 'Du hast spätestens in deinem nächsten Zug nach Riichi gewonnen, und niemand hat dazwischen gerufen.',
  },
  'menzen-tsumo': {
    en: 'Your hand was closed, and you drew the winning tile yourself.',
    de: 'Deine Hand war geschlossen, und du hast den Gewinnstein selbst gezogen.',
  },
  pinfu: {
    en: 'Four sequences, a pair that isn’t dragons, your own wind or the wind of the round, and a last block that is open on both sides.',
    de: 'Vier Sequenzen, ein Paar, das weder aus Drachen noch aus deinem Platzwind oder dem Rundenwind besteht, und ein letzter Block, der nach beiden Seiten offen ist.',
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
    de: 'Zwei verschiedene Sequenzen, jede davon doppelt.',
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
    de: 'Die Zahlen 1 bis 9 in einer Farbe.',
  },
  chanta: {
    en: 'A terminal or honor in every group and in the pair.',
    de: 'In jeder Gruppe und im Paar steckt ein Endstein oder Ehrenstein.',
  },
  junchan: {
    en: 'A terminal in every group and in the pair, but no honors.',
    de: 'In jeder Gruppe und im Paar steckt ein Endstein, Ehrensteine kommen nicht vor.',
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
    de: 'Drei Drillinge, deren Steine du alle selbst gezogen hast.',
  },
  suuankou: {
    en: 'Four triplets where you drew every tile yourself.',
    de: 'Vier Drillinge, deren Steine du alle selbst gezogen hast.',
  },
  'suuankou-tanki': {
    en: 'Four concealed triplets, and the last tile finished the pair.',
    de: 'Vier verdeckte Drillinge, und der letzte Stein hat das Paar vervollständigt.',
  },
  sankantsu: { en: 'Three quads.', de: 'Drei Vierlinge.' },
  suukantsu: { en: 'Four quads.', de: 'Vier Vierlinge.' },
  shousangen: {
    en: 'Two dragon triplets and a pair of the third dragon.',
    de: 'Zwei Drillinge aus Drachen und ein Paar aus dem dritten Drachen.',
  },
  daisangen: {
    en: 'Triplets of all three dragons.',
    de: 'Drillinge aus allen drei Drachen.',
  },
  honitsu: {
    en: 'One suit plus honors.',
    de: 'Nur eine Farbe und Ehrensteine.',
  },
  chinitsu: {
    en: 'All tiles are from one suit, with no honors.',
    de: 'Alle Steine gehören zu einer Farbe, Ehrensteine kommen nicht vor.',
  },
  chiitoitsu: {
    en: 'Seven different pairs.',
    de: 'Sieben verschiedene Paare.',
  },
  kokushi: {
    en: 'One copy of every terminal and honor, and a second copy of one of these tiles.',
    de: 'Jeder Endstein und jeder Ehrenstein einmal, einer davon doppelt.',
  },
  'kokushi-13': {
    en: 'You already had all 13 different terminals and honors, so a second copy of any of these tiles finished the hand.',
    de: 'Du hattest bereits alle 13 verschiedenen Endsteine und Ehrensteine, daher konnte jeder von ihnen die Hand vollenden.',
  },
  shousuushii: {
    en: 'Three wind triplets and a pair of the fourth wind.',
    de: 'Drei Drillinge aus Winden und ein Paar aus dem vierten Wind.',
  },
  daisuushii: {
    en: 'Triplets of all four winds.',
    de: 'Drillinge aus allen vier Winden.',
  },
  tsuuiisou: { en: 'Only honors.', de: 'Nur Ehrensteine.' },
  chinroutou: { en: 'Only terminals.', de: 'Nur Endsteine.' },
  ryuuiisou: {
    en: 'Only tiles that are completely green.',
    de: 'Nur Steine, die vollständig grün sind.',
  },
  chuuren: {
    en: '1112345678999 in one suit, plus one more tile from that suit.',
    de: '1112345678999 in einer Farbe und ein weiterer Stein derselben Farbe.',
  },
  'junsei-chuuren': {
    en: 'You had 1112345678999, so every tile from that suit finished the hand.',
    de: 'Du hattest 1112345678999, daher konnte jeder Stein dieser Farbe die Hand vollenden.',
  },
  haitei: {
    en: 'You won with the last tile of the wall.',
    de: 'Du hast mit dem letzten Stein der Mauer gewonnen.',
  },
  houtei: {
    en: 'You won with the very last discard of the hand.',
    de: 'Du hast mit dem allerletzten Abwurf der Hand gewonnen.',
  },
  rinshan: {
    en: 'You won with the replacement tile you drew after a Kan or Kita.',
    de: 'Du hast mit dem Ersatzstein gewonnen, den du nach Kan oder Kita gezogen hast.',
  },
  chankan: {
    en: 'You won with the tile that someone wanted to add to their Pon for a Kan.',
    de: 'Du hast mit dem Stein gewonnen, den ein Gegner für ein Kan zu seinem Pon legen wollte.',
  },
  tenhou: {
    en: 'The dealer had a finished hand right from the start.',
    de: 'Der Geber hatte schon nach dem Austeilen eine vollständige Hand.',
  },
  chiihou: {
    en: 'Your very first draw finished the hand.',
    de: 'Schon der erste gezogene Stein hat deine Hand vollendet.',
  },
} satisfies Record<string, Text>;

export const yakuhaiCaptions = {
  haku: { en: 'A triplet of White Dragon.', de: 'Ein Drilling aus weißen Drachen.' },
  hatsu: { en: 'A triplet of Green Dragon.', de: 'Ein Drilling aus grünen Drachen.' },
  chun: { en: 'A triplet of Red Dragon.', de: 'Ein Drilling aus roten Drachen.' },
  'round-wind': {
    en: 'A triplet of the prevailing wind.',
    de: 'Ein Drilling aus dem Rundenwind.',
  },
  'seat-wind': { en: 'A triplet of your own wind.', de: 'Ein Drilling aus deinem Platzwind.' },
} satisfies Record<string, Text>;

export const bonusCaptions = {
  dora: {
    en: 'The dora is the tile after the indicator. Each dora is worth 1 han.',
    de: 'Dora ist der Stein, der auf den Anzeiger folgt. Jede Dora bringt 1 Han.',
  },
  kandora: {
    en: 'Every Kan reveals one more indicator.',
    de: 'Jedes Kan deckt einen weiteren Anzeiger auf.',
  },
  uradora: {
    en: 'After Riichi, the tile under the indicator is an indicator too.',
    de: 'Nach Riichi zählt auch der verdeckte Stein unter dem Anzeiger als Anzeiger.',
  },
  'red-tiles': {
    en: 'Each red five adds 1 han.',
    de: 'Jede rote Fünf bringt 1 Han.',
  },
  kita: {
    en: 'Each North set aside adds 1 han.',
    de: 'Jeder beiseitegelegte Nordwind bringt 1 Han.',
  },
} satisfies Record<string, Text>;

export const fuCaptions = {
  base: { en: 'Start for every hand', de: 'Grundwert jeder Hand' },
  chiitoitsu: { en: 'Seven Pairs, always 25 fu', de: 'Chiitoitsu, immer 25 Fu' },
  triplet: { en: 'Triplet', de: 'Drilling' },
  quad: { en: 'Quad', de: 'Vierling' },
  pair: { en: 'Pair that gives fu', de: 'Paar, das Fu bringt' },
  'pair-wait': { en: 'Waiting for the pair', de: 'Warten auf das Paar' },
  'closed-wait': { en: 'Waiting for a gap', de: 'Warten auf eine Lücke' },
  'edge-wait': { en: 'Waiting at the edge', de: 'Warten am Rand' },
  'closed-ron': { en: 'Closed hand with Ron', de: 'Geschlossene Hand mit Ron' },
  tsumo: { en: 'Tsumo', de: 'Tsumo' },
} satisfies Record<string, Text>;

export const badgeLabels = {
  'riichi-stick': { en: 'Riichi stick', de: 'Riichi-Stab' },
  'one-turn': { en: 'Within one turn', de: 'Gleich nach Riichi' },
  'own-draw': { en: 'From the wall', de: 'Aus der Mauer' },
  concealed: { en: 'Drawn yourself', de: 'Selbst gezogen' },
  'last-tile': { en: 'Last tile', de: 'Letzter Stein' },
  'dead-wall': { en: 'From the dead wall', de: 'Aus der Toten Mauer' },
  'robbed-kan': { en: 'Taken from a Kan', de: 'Aus einem Kan' },
  'first-turn': { en: 'First turn', de: 'Erster Zug' },
} satisfies Record<string, Text>;

export type Badge = keyof typeof badgeLabels;
