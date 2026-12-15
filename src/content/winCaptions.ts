import type { Text } from './types';

/** One sentence per yaku, shown while its tiles light up. */
export const yakuCaptions = {
  riichi: {
    en: 'Closed hand, one tile away, 1,000 points on the table.',
    de: 'Geschlossene Hand, ein Stein fehlt, 1.000 Punkte auf dem Tisch.',
  },
  'double-riichi': {
    en: 'Riichi on your very first turn.',
    de: 'Riichi gleich in deinem ersten Zug.',
  },
  ippatsu: {
    en: 'Won within one turn after Riichi, with no calls in between.',
    de: 'Innerhalb einer Runde nach Riichi gewonnen, ohne Calls dazwischen.',
  },
  'menzen-tsumo': {
    en: 'Closed hand, and you drew the winning tile yourself.',
    de: 'Geschlossene Hand, und du hast den letzten Stein selbst gezogen.',
  },
  pinfu: {
    en: 'Four sequences, a worthless pair and a two-sided wait.',
    de: 'Vier Sequences, ein wertloses Paar und ein beidseitiger Wait.',
  },
  tanyao: {
    en: 'Only 2 to 8. No terminals, no honors.',
    de: 'Nur 2 bis 8. Keine Terminals, keine Honors.',
  },
  iipeikou: {
    en: 'The same sequence twice.',
    de: 'Zweimal dieselbe Sequence.',
  },
  ryanpeikou: {
    en: 'Two different twin sequences.',
    de: 'Zwei verschiedene doppelte Sequences.',
  },
  sanshoku: {
    en: 'The same sequence in all three suits.',
    de: 'Dieselbe Sequence in allen drei Farben.',
  },
  'sanshoku-doukou': {
    en: 'The same triplet in all three suits.',
    de: 'Dasselbe Triplet in allen drei Farben.',
  },
  ittsuu: {
    en: '1 to 9 in one suit.',
    de: '1 bis 9 in einer Farbe.',
  },
  chanta: {
    en: 'A terminal or honor in every group and in the pair.',
    de: 'Ein Terminal oder Honor in jeder Gruppe und im Paar.',
  },
  junchan: {
    en: 'A terminal in every group and in the pair. No honors.',
    de: 'Ein Terminal in jeder Gruppe und im Paar. Keine Honors.',
  },
  honroutou: {
    en: 'Only terminals and honors.',
    de: 'Nur Terminals und Honors.',
  },
  toitoi: {
    en: 'Four triplets or quads. No sequences.',
    de: 'Vier Triplets oder Quads. Keine Sequences.',
  },
  sanankou: {
    en: 'Three triplets you drew entirely yourself.',
    de: 'Drei Triplets, die du komplett selbst gezogen hast.',
  },
  suuankou: {
    en: 'Four triplets you drew entirely yourself.',
    de: 'Vier Triplets, die du komplett selbst gezogen hast.',
  },
  'suuankou-tanki': {
    en: 'Four concealed triplets, and the last tile finished the pair.',
    de: 'Vier verdeckte Triplets, und der letzte Stein hat das Paar vollendet.',
  },
  sankantsu: { en: 'Three quads.', de: 'Drei Quads.' },
  suukantsu: { en: 'Four quads.', de: 'Vier Quads.' },
  shousangen: {
    en: 'Two dragon triplets and a pair of the third dragon.',
    de: 'Zwei Dragon-Triplets und ein Paar vom dritten Dragon.',
  },
  daisangen: {
    en: 'Triplets of all three dragons.',
    de: 'Triplets von allen drei Dragons.',
  },
  honitsu: {
    en: 'One suit plus honors.',
    de: 'Eine Farbe plus Honors.',
  },
  chinitsu: {
    en: 'One suit only. No honors.',
    de: 'Nur eine Farbe. Keine Honors.',
  },
  chiitoitsu: {
    en: 'Seven different pairs.',
    de: 'Sieben verschiedene Paare.',
  },
  kokushi: {
    en: 'One of every terminal and honor, plus one double.',
    de: 'Jeder Terminal und Honor einmal, einer davon doppelt.',
  },
  'kokushi-13': {
    en: 'All 13 were there already, so any of them completed the hand.',
    de: 'Alle 13 waren schon da, also hat jeder davon die Hand vollendet.',
  },
  shousuushii: {
    en: 'Three wind triplets and a pair of the fourth wind.',
    de: 'Drei Wind-Triplets und ein Paar vom vierten Wind.',
  },
  daisuushii: {
    en: 'Triplets of all four winds.',
    de: 'Triplets von allen vier Winds.',
  },
  tsuuiisou: { en: 'Only honors.', de: 'Nur Honors.' },
  chinroutou: { en: 'Only terminals.', de: 'Nur Terminals.' },
  ryuuiisou: {
    en: 'Only tiles that are completely green.',
    de: 'Nur Steine, die ganz grün sind.',
  },
  chuuren: {
    en: '1112345678999 in one suit, plus any one more of that suit.',
    de: '1112345678999 in einer Farbe, plus ein weiterer Stein dieser Farbe.',
  },
  'junsei-chuuren': {
    en: 'You held 1112345678999, so all nine tiles of the suit completed it.',
    de: 'Du hattest 1112345678999, also haben alle neun Steine der Farbe gepasst.',
  },
  haitei: {
    en: 'You drew the winning tile as the last tile of the wall.',
    de: 'Dein Gewinnstein war der letzte Stein der Wall.',
  },
  houtei: {
    en: 'You won on the very last discard.',
    de: 'Du hast mit dem allerletzten Discard gewonnen.',
  },
  rinshan: {
    en: 'The replacement tile completed your hand.',
    de: 'Der Ersatzstein hat deine Hand vollendet.',
  },
  chankan: {
    en: 'You took the tile someone added to their Pon.',
    de: 'Du hast den Stein genommen, den jemand an sein Pon anlegen wollte.',
  },
  tenhou: {
    en: 'The dealer was dealt a complete hand.',
    de: 'Der Dealer hatte von Anfang an eine fertige Hand.',
  },
  chiihou: {
    en: 'Your very first draw completed the hand.',
    de: 'Dein allererster Stein hat die Hand vollendet.',
  },
} satisfies Record<string, Text>;

export const yakuhaiCaptions = {
  haku: { en: 'A triplet of White Dragon.', de: 'Ein Triplet White Dragon.' },
  hatsu: { en: 'A triplet of Green Dragon.', de: 'Ein Triplet Green Dragon.' },
  chun: { en: 'A triplet of Red Dragon.', de: 'Ein Triplet Red Dragon.' },
  'round-wind': {
    en: 'A triplet of the prevailing wind.',
    de: 'Ein Triplet vom Prevailing Wind.',
  },
  'seat-wind': { en: 'A triplet of your own wind.', de: 'Ein Triplet von deinem Seat Wind.' },
} satisfies Record<string, Text>;

export const bonusCaptions = {
  dora: {
    en: 'The indicator points at the next tile. Each one adds 1 han.',
    de: 'Der Indicator zeigt auf den nächsten Stein. Jeder bringt 1 Han.',
  },
  kandora: {
    en: 'Every Kan reveals one more indicator.',
    de: 'Jedes Kan deckt einen weiteren Indicator auf.',
  },
  uradora: {
    en: 'After Riichi, the tile under the indicator counts too.',
    de: 'Nach Riichi zählt auch der Stein unter dem Indicator.',
  },
  'red-tiles': {
    en: 'Each red five adds 1 han.',
    de: 'Jede rote Fünf bringt 1 Han.',
  },
  kita: {
    en: 'Each North set aside adds 1 han.',
    de: 'Jeder abgelegte North bringt 1 Han.',
  },
} satisfies Record<string, Text>;

export const fuCaptions = {
  base: { en: 'Every hand', de: 'Jede Hand' },
  chiitoitsu: { en: 'Seven Pairs, always 25', de: 'Seven Pairs, immer 25' },
  triplet: { en: 'Triplet', de: 'Triplet' },
  quad: { en: 'Quad', de: 'Quad' },
  pair: { en: 'Value pair', de: 'Wertvolles Paar' },
  'pair-wait': { en: 'Pair wait', de: 'Wait auf das Paar' },
  'closed-wait': { en: 'Middle wait', de: 'Wait auf die Mitte' },
  'edge-wait': { en: 'Edge wait', de: 'Wait am Rand' },
  'closed-ron': { en: 'Closed hand with Ron', de: 'Geschlossene Hand mit Ron' },
  tsumo: { en: 'Tsumo', de: 'Tsumo' },
} satisfies Record<string, Text>;

export const badgeLabels = {
  'riichi-stick': { en: 'Riichi stick', de: 'Riichi-Stab' },
  'one-turn': { en: 'Within one turn', de: 'Innerhalb einer Runde' },
  'own-draw': { en: 'From the wall', de: 'Aus der Wall' },
  concealed: { en: 'Drawn yourself', de: 'Selbst gezogen' },
  'last-tile': { en: 'Last tile', de: 'Letzter Stein' },
  'dead-wall': { en: 'From the dead wall', de: 'Aus der Dead Wall' },
  'robbed-kan': { en: 'Taken from a Kan', de: 'Aus einem Kan' },
  'first-turn': { en: 'First turn', de: 'Erster Zug' },
} satisfies Record<string, Text>;

export type Badge = keyof typeof badgeLabels;
