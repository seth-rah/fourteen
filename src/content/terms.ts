import type { Language, Term, Text } from './types';

type TranslatedTerm = Term & { de: string };
type Yaku = Term & { de?: never };

const tiles = {
  'mahjong-tiles': {
    jp: 'Hai',
    en: 'Mahjong Tiles',
    de: 'Mahjong-Steine',
    kanji: '牌',
    leadsWith: 'meaning',
  },
  'reading-tiles': { en: 'Reading Tiles Without Marks', de: 'Steine ohne Zeichen lesen' },
  'number-tiles': {
    jp: 'Suupai',
    en: 'Number Tiles',
    de: 'Zahlensteine',
    kanji: '数牌',
    leadsWith: 'meaning',
  },
  man: { jp: 'Manzu', en: 'Characters', de: 'Schriftzeichen', kanji: '萬子' },
  pin: { jp: 'Pinzu', en: 'Circles', de: 'Kreise', kanji: '筒子' },
  sou: { jp: 'Souzu', en: 'Bamboo', de: 'Bambus', kanji: '索子' },
  'terminals-honors': {
    jp: 'Yaochuuhai',
    en: 'Terminals & Honors',
    de: 'Endsteine & Ehrensteine',
    kanji: '么九牌',
    leadsWith: 'meaning',
  },
  'terminal-tiles': {
    jp: 'Routouhai',
    en: 'Terminal Tiles',
    de: 'Endsteine',
    kanji: '老頭牌',
    leadsWith: 'meaning',
  },
  'simple-tiles': {
    jp: 'Chunchanpai',
    en: 'Simple Tiles',
    de: 'Mittelsteine',
    kanji: '中張牌',
    leadsWith: 'meaning',
  },
  'honor-tiles': {
    jp: 'Jihai',
    en: 'Honor Tiles',
    de: 'Ehrensteine',
    kanji: '字牌',
    leadsWith: 'meaning',
  },
  'wind-tiles': {
    jp: 'Kazehai',
    en: 'Wind Tiles',
    de: 'Windsteine',
    kanji: '風牌',
    leadsWith: 'meaning',
  },
  'prevailing-wind': {
    jp: 'Bakaze',
    en: 'Prevailing Wind',
    de: 'Rundenwind',
    kanji: '場風',
    leadsWith: 'meaning',
  },
  'seat-wind': {
    jp: 'Jikaze',
    en: 'Seat Wind',
    de: 'Platzwind',
    kanji: '自風',
    leadsWith: 'meaning',
  },
  'dragon-tiles': {
    jp: 'Sangenpai',
    en: 'Dragon Tiles',
    de: 'Drachensteine',
    kanji: '三元牌',
    leadsWith: 'meaning',
  },
  blocks: {
    jp: 'Mentsu',
    en: 'Blocks / Groups',
    de: 'Blöcke / Gruppen',
    kanji: '面子',
    leadsWith: 'meaning',
  },
  sequence: { jp: 'Shuntsu', en: 'Sequence', de: 'Sequenz', kanji: '順子', leadsWith: 'meaning' },
  triplet: { jp: 'Koutsu', en: 'Triplet', de: 'Drilling', kanji: '刻子', leadsWith: 'meaning' },
  quad: { jp: 'Kantsu', en: 'Quad', de: 'Vierling', kanji: '槓子', leadsWith: 'meaning' },
  pair: { jp: 'Jantou', en: 'Pair', de: 'Paar', kanji: '雀頭', leadsWith: 'meaning' },
  taatsu: {
    jp: 'Taatsu',
    en: 'Unfinished Block',
    de: 'Unfertiger Block',
    kanji: '塔子',
    leadsWith: 'meaning',
  },
  'red-tiles': {
    jp: 'Akadora',
    en: 'Red Tiles',
    de: 'Rote Steine',
    kanji: '赤ドラ',
    leadsWith: 'meaning',
  },
  dora: { jp: 'Dora', en: 'Bonus Tiles', de: 'Bonus-Steine', kanji: 'ドラ' },
  'dora-indicator': {
    jp: 'Dora Hyoujihai',
    en: 'Dora Indicator',
    de: 'Dora-Anzeiger',
    kanji: 'ドラ表示牌',
    leadsWith: 'meaning',
  },
  kandora: { jp: 'Kandora', en: 'Kan Bonus Tiles', de: 'Kan-Bonus-Steine', kanji: '槓ドラ' },
  uradora: {
    jp: 'Uradora',
    en: 'Hidden Bonus Tiles',
    de: 'Verdeckte Bonus-Steine',
    kanji: '裏ドラ',
  },
  'rinshan-tiles': {
    jp: 'Rinshanhai',
    en: 'Replacement Tiles',
    de: 'Ersatzsteine',
    kanji: '嶺上牌',
    leadsWith: 'meaning',
  },
  'dead-wall': {
    jp: 'Wanpai',
    en: 'Dead Wall',
    de: 'Tote Mauer',
    kanji: '王牌',
    leadsWith: 'meaning',
  },
  'kandora-uradora': {
    jp: 'Kandora & Uradora',
    en: 'Kan & Hidden Bonus Tiles',
    de: 'Kan-Bonus & verdeckte Bonus-Steine',
    kanji: '槓ドラ・裏ドラ',
  },
  'dead-wall-rinshan': { en: 'Dead Wall & Rinshan Tiles', de: 'Tote Mauer & Ersatzsteine' },
} satisfies Record<string, TranslatedTerm>;

const match = {
  yaku: { jp: 'Yaku', en: 'Winning Patterns', de: 'Gewinnmuster', kanji: '役' },
  'no-yaku': {
    jp: 'Yakunashi',
    en: 'Having Yaku & No Yaku',
    de: 'Mit und ohne Yaku',
    kanji: '役無し',
    leadsWith: 'meaning',
  },
  'winning-hand': {
    jp: 'Agari',
    en: 'Winning Hand',
    de: 'Gewinnhand',
    kanji: '和了',
    leadsWith: 'meaning',
  },
  furiten: { jp: 'Furiten', en: 'Blocked From Ron', de: 'Für Ron gesperrt', kanji: '振聴' },
  sanma: {
    jp: 'Sanma',
    en: '3-Player Mahjong',
    de: 'Mahjong zu dritt',
    kanji: '三麻',
    leadsWith: 'meaning',
  },
  kita: { jp: 'Kita', en: 'North Bonus', de: 'Nordwind-Bonus', kanji: '北抜き' },
  round: { jp: 'Kyoku', en: 'Round', de: 'Gespielte Hand', kanji: '局', leadsWith: 'meaning' },
  honba: { jp: 'Honba', en: 'Repeat Counter', de: 'Wiederholungszähler', kanji: '本場' },
  'match-length': {
    jp: 'Tonpuusen & Hanchan',
    en: 'East Only & East-South',
    de: 'Nur Ostrunde & Ost-Süd-Spiel',
    kanji: '東風戦・半荘',
    leadsWith: 'meaning',
  },
  'dealer-non-dealer': {
    jp: 'Oya & Ko',
    en: 'Dealer & Non-Dealer',
    de: 'Geber & Nichtgeber',
    kanji: '親・子',
    leadsWith: 'meaning',
  },
  dealer: { jp: 'Oya', en: 'Dealer, Parent', de: 'Geber', kanji: '親', leadsWith: 'meaning' },
  'non-dealer': {
    jp: 'Ko',
    en: 'Non-Dealer, Child',
    de: 'Nichtgeber',
    kanji: '子',
    leadsWith: 'meaning',
  },
  'renchan-rinchan': {
    jp: 'Renchan & Rinchan',
    en: 'Dealer Stays or Moves On',
    de: 'Geber bleibt oder wechselt',
    kanji: '連荘・輪荘',
  },
  renchan: { jp: 'Renchan', en: 'Dealer Repeat', de: 'Geber bleibt', kanji: '連荘' },
  rinchan: { jp: 'Rinchan', en: 'Dealer Moves On', de: 'Geber wechselt', kanji: '輪荘' },
  pon: { jp: 'Pon', en: 'Call a Triplet', de: 'Drilling rufen', kanji: 'ポン' },
  chi: { jp: 'Chi', en: 'Call a Sequence', de: 'Sequenz rufen', kanji: 'チー' },
  kan: { jp: 'Kan', en: 'Declare a Quad', de: 'Vierling ansagen', kanji: 'カン' },
  kuikae: {
    jp: 'Kuikae',
    en: 'Swap Calling',
    de: 'Tauschruf',
    kanji: '喰い替え',
    leadsWith: 'meaning',
  },
  calling: {
    jp: 'Fuuro',
    en: 'Calling Tiles',
    de: 'Steine rufen',
    kanji: '副露',
    leadsWith: 'meaning',
  },
  tenpai: {
    jp: 'Tenpai',
    en: 'One Tile From Winning',
    de: 'Ein Stein bis zum Sieg',
    kanji: '聴牌',
  },
  'closed-hand': {
    jp: 'Menzenchin',
    en: 'Closed Hand',
    de: 'Geschlossene Hand',
    kanji: '門前清',
    leadsWith: 'meaning',
  },
  'open-hand': { en: 'Open Hand', de: 'Offene Hand' },
  ron: { jp: 'Ron', en: 'Win on a Discard', de: 'Sieg mit abgeworfenem Stein', kanji: 'ロン' },
  tsumo: { jp: 'Tsumo', en: 'Win by Own Draw', de: 'Sieg mit gezogenem Stein', kanji: 'ツモ' },
  ryuukyoku: {
    jp: 'Ryuukyoku',
    en: 'Draw',
    de: 'Unentschieden',
    kanji: '流局',
    leadsWith: 'meaning',
  },
  'exhaustive-draw': {
    jp: 'Kouhai Ryuukyoku',
    en: 'Exhaustive Draw',
    de: 'Unentschieden bei leerer Mauer',
    kanji: '荒牌流局',
    leadsWith: 'meaning',
  },
  'nagashi-mangan': {
    jp: 'Nagashi Mangan',
    en: 'Terminal Discard Mangan',
    de: 'Mangan für besondere Abwürfe',
    kanji: '流し満貫',
  },
  'abortive-draw': {
    jp: 'Tochuu Ryuukyoku',
    en: 'Abortive Draw',
    de: 'Abbruch der Hand',
    kanji: '途中流局',
    leadsWith: 'meaning',
  },
  'kyuushu-kyuuhai': {
    jp: 'Kyuushu Kyuuhai',
    en: 'Nine Different Terminals & Honors',
    de: 'Neun verschiedene End- & Ehrensteine',
    kanji: '九種九牌',
    leadsWith: 'meaning',
  },
  'four-winds': {
    jp: 'Suufon Renda',
    en: 'Four Same Winds',
    de: 'Vier gleiche Winde',
    kanji: '四風連打',
    leadsWith: 'meaning',
  },
  'four-riichi': {
    jp: 'Suucha Riichi',
    en: 'Four Riichi',
    de: 'Vier Riichi',
    kanji: '四家立直',
    leadsWith: 'meaning',
  },
  'four-kans': {
    jp: 'Suukaikan',
    en: 'Four Kans',
    de: 'Vier Kans',
    kanji: '四開槓',
    leadsWith: 'meaning',
  },
  'deal-in': {
    jp: 'Houjuu',
    en: 'Deal-in',
    de: 'Den Gewinnstein abwerfen',
    kanji: '放銃',
    leadsWith: 'meaning',
  },
  deposit: { jp: 'Kyoutaku', en: 'Deposit', de: 'Einsatz', kanji: '供託', leadsWith: 'meaning' },
} satisfies Record<string, TranslatedTerm>;

const scoring = {
  'hand-scoring': {
    jp: 'Tensuu Keisan',
    en: 'Hand Scoring',
    de: 'Wertung der Hand',
    kanji: '点数計算',
    leadsWith: 'meaning',
  },
  han: { jp: 'Han', en: 'Doubles', de: 'Verdopplungen', kanji: '飜' },
  fu: { jp: 'Fu', en: 'Minipoints', de: 'Minipunkte', kanji: '符' },
  'point-payments': { en: 'Point Payments', de: 'Wer wie viel zahlt' },
  'match-result': { en: 'Match Result', de: 'Spielergebnis' },
  'high-score-rule': {
    jp: 'Koutenhou',
    en: 'High Score Rule',
    de: 'Regel der höchsten Wertung',
    kanji: '高点法',
    leadsWith: 'meaning',
  },
} satisfies Record<string, TranslatedTerm>;

const strategy = {
  statistics: { en: 'Statistics', de: 'Statistik' },
  'tile-efficiency': {
    jp: 'Hai Kouritsu',
    en: 'Tile Efficiency',
    de: 'Steineffizienz',
    kanji: '牌効率',
    leadsWith: 'meaning',
  },
  tesuji: {
    jp: 'Tesuji',
    en: 'Handy Techniques',
    de: 'Nützliche Kniffe',
    kanji: '手筋',
    leadsWith: 'meaning',
  },
  defense: { jp: 'Shubi', en: 'Defense', de: 'Verteidigung', kanji: '守備', leadsWith: 'meaning' },
  'reading-discards': {
    jp: 'Kawa Yomi',
    en: 'Reading Discards',
    de: 'Abwürfe lesen',
    kanji: '河読み',
    leadsWith: 'meaning',
  },
  dama: { jp: 'Dama', en: 'Silent Tenpai', de: 'Stilles Tenpai', kanji: 'ダマ' },
  mawashiuchi: {
    jp: 'Mawashiuchi',
    en: 'Playing Around',
    de: 'Ausweichend weiterspielen',
    kanji: '回し打ち',
    leadsWith: 'meaning',
  },
  semegaeshi: {
    jp: 'Semegaeshi',
    en: 'Counterattack',
    de: 'Gegenangriff',
    kanji: '攻め返し',
    leadsWith: 'meaning',
  },
  minogashi: {
    jp: 'Minogashi',
    en: 'Passing on a Win',
    de: 'Einen Sieg auslassen',
    kanji: '見逃し',
    leadsWith: 'meaning',
  },
  'hand-phases': { en: 'Phases of a Hand', de: 'Phasen einer Hand' },
  'early-turns': {
    jp: 'Joban',
    en: 'Early Turns',
    de: 'Frühe Züge',
    kanji: '序盤',
    leadsWith: 'meaning',
  },
  'middle-turns': {
    jp: 'Chuuban',
    en: 'Middle Turns',
    de: 'Mittlere Züge',
    kanji: '中盤',
    leadsWith: 'meaning',
  },
  'late-turns': {
    jp: 'Shuuban',
    en: 'Late Turns',
    de: 'Späte Züge',
    kanji: '終盤',
    leadsWith: 'meaning',
  },
  'tsumogiri-tedashi': {
    jp: 'Tsumogiri & Tedashi',
    en: 'Drawn Tile or From the Hand',
    de: 'Gezogen oder aus der Hand abgeworfen',
    kanji: 'ツモ切り・手出し',
  },
  tsumogiri: {
    jp: 'Tsumogiri',
    en: 'Discarding the Drawn Tile',
    de: 'Den gezogenen Stein abwerfen',
    kanji: 'ツモ切り',
  },
  tedashi: {
    jp: 'Tedashi',
    en: 'Discarding From the Hand',
    de: 'Aus der Hand abwerfen',
    kanji: '手出し',
  },
  awaseuchi: {
    jp: 'Awaseuchi',
    en: 'Matching Discard',
    de: 'Den gleichen Stein nachwerfen',
    kanji: '合わせ打ち',
    leadsWith: 'meaning',
  },
  betaori: { jp: 'Betaori', en: 'Full Fold', de: 'Vollständig aussteigen', kanji: 'ベタオリ' },
  zentsuppa: {
    jp: 'Zentsuppa',
    en: 'All-Out Attack',
    de: 'Voller Angriff',
    kanji: '全ツッパ',
    leadsWith: 'meaning',
  },
  sokkou: {
    jp: 'Sokkou',
    en: 'Fast Attack',
    de: 'Schneller Angriff',
    kanji: '速攻',
    leadsWith: 'meaning',
  },
  genbutsu: {
    jp: 'Genbutsu',
    en: 'Safe Tiles',
    de: 'Sichere Steine',
    kanji: '現物',
    leadsWith: 'meaning',
  },
  suji: { jp: 'Suji', en: 'Suji Tiles', de: 'Suji-Steine', kanji: '筋' },
  nakasuji: { jp: 'Nakasuji', en: 'Middle Suji', de: 'Mittleres Suji', kanji: '中筋' },
  hikkake: {
    jp: 'Hikkake',
    en: 'Suji Trap',
    de: 'Suji-Falle',
    kanji: '引っ掛け',
    leadsWith: 'meaning',
  },
  'early-suji-trap': { en: 'Early Suji Trap', de: 'Frühe Suji-Falle' },
  'late-suji-trap': { en: 'Late Suji Trap', de: 'Späte Suji-Falle' },
  urasuji: { jp: 'Urasuji', en: 'Reverse Suji', de: 'Umgekehrtes Suji', kanji: '裏筋' },
  tobi: { jp: 'Tobi', en: 'Going Bust', de: 'Pleite', kanji: '飛び' },
  yakitori: {
    jp: 'Yakitori',
    en: 'No-Win Penalty',
    de: 'Strafe für Spieler ohne Sieg',
    kanji: '焼き鳥',
    leadsWith: 'meaning',
  },
  chance: { en: 'One Chance & No Chance', de: 'Drei oder vier Steine sichtbar' },
  'one-chance': { en: 'One Chance', de: 'Drei von vier sichtbar' },
  'no-chance': { en: 'No Chance', de: 'Alle vier sichtbar' },
  sashikomi: {
    jp: 'Sashikomi',
    en: 'Deliberate Deal-in',
    de: 'Absichtlich den Gewinnstein abwerfen',
    kanji: '差し込み',
    leadsWith: 'meaning',
  },
  shibori: {
    jp: 'Shibori',
    en: 'Holding Tiles Back',
    de: 'Steine zurückhalten',
    kanji: '絞り',
    leadsWith: 'meaning',
  },
  nidouke: {
    jp: 'Nidouke',
    en: 'Double Wait on One Tile',
    de: 'Doppelt auf einen Stein warten',
    kanji: '二度受け',
    leadsWith: 'meaning',
  },
  mentanpin: {
    jp: 'Mentanpin',
    en: 'Riichi, Tanyao, Pinfu',
    de: 'Riichi, Tanyao, Pinfu',
    kanji: 'メンタンピン',
  },
  'tanpin-sanshoku': {
    jp: 'Tanpin Sanshoku',
    en: 'Tanyao, Pinfu, Sanshoku',
    de: 'Tanyao, Pinfu, Sanshoku',
    kanji: 'タンピン三色',
  },
} satisfies Record<string, TranslatedTerm>;

const yaku = {
  riichi: { jp: 'Riichi', en: 'Ready Declaration', kanji: '立直' },
  'double-riichi': { jp: 'Double Riichi', en: 'First-Turn Riichi', kanji: 'ダブル立直' },
  ippatsu: { jp: 'Ippatsu', en: 'One-Shot Win', kanji: '一発' },
  'menzen-tsumo': { jp: 'Menzen Tsumo', en: 'Closed Hand Tsumo', kanji: '門前清自摸和' },
  pinfu: { jp: 'Pinfu', en: 'All Sequences', kanji: '平和' },
  tanyao: { jp: 'Tanyao', en: 'All Simples', kanji: '断幺九' },
  yakuhai: { jp: 'Yakuhai', en: 'Value Tiles', kanji: '役牌' },
  iipeikou: { jp: 'Iipeikou', en: 'Twin Sequences', kanji: '一盃口' },
  haitei: { jp: 'Haitei', en: 'Last Tile Draw', kanji: '海底摸月' },
  houtei: { jp: 'Houtei', en: 'Last Tile Discard', kanji: '河底撈魚' },
  rinshan: { jp: 'Rinshan Kaihou', en: 'Win After a Kan', kanji: '嶺上開花' },
  chankan: { jp: 'Chankan', en: 'Robbing a Kan', kanji: '槍槓', leadsWith: 'meaning' },
  chiitoitsu: { jp: 'Chiitoitsu', en: 'Seven Pairs', kanji: '七対子' },
  sanshoku: { jp: 'Sanshoku Doujun', en: 'Three-Suit Sequences', kanji: '三色同順' },
  ittsuu: { jp: 'Ittsuu', en: 'Full Straight', kanji: '一気通貫' },
  chanta: { jp: 'Chanta', en: 'Terminal or Honor in Every Group', kanji: '混全帯幺九' },
  toitoi: { jp: 'Toitoi', en: 'All Triplets', kanji: '対々和' },
  sanankou: { jp: 'Sanankou', en: 'Three Concealed Triplets', kanji: '三暗刻' },
  'sanshoku-doukou': { jp: 'Sanshoku Doukou', en: 'Three-Suit Triplets', kanji: '三色同刻' },
  sankantsu: { jp: 'Sankantsu', en: 'Three Quads', kanji: '三槓子' },
  honroutou: { jp: 'Honroutou', en: 'All Terminals & Honors', kanji: '混老頭' },
  shousangen: { jp: 'Shousangen', en: 'Little Three Dragons', kanji: '小三元' },
  ryanpeikou: { jp: 'Ryanpeikou', en: 'Two Twin Sequences', kanji: '二盃口' },
  junchan: { jp: 'Junchan', en: 'Terminal in Every Group', kanji: '純全帯么九' },
  honitsu: { jp: 'Honitsu', en: 'Half Flush', kanji: '混一色' },
  chinitsu: { jp: 'Chinitsu', en: 'Full Flush', kanji: '清一色' },
  kokushi: { jp: 'Kokushi Musou', en: 'Thirteen Orphans', kanji: '国士無双' },
  suuankou: { jp: 'Suuankou', en: 'Four Concealed Triplets', kanji: '四暗刻' },
  daisangen: { jp: 'Daisangen', en: 'Big Three Dragons', kanji: '大三元' },
  shousuushii: { jp: 'Shousuushii', en: 'Little Four Winds', kanji: '小四喜' },
  tsuuiisou: { jp: 'Tsuuiisou', en: 'All Honors', kanji: '字一色' },
  chinroutou: { jp: 'Chinroutou', en: 'All Terminals', kanji: '清老頭' },
  ryuuiisou: { jp: 'Ryuuiisou', en: 'All Green', kanji: '緑一色' },
  chuuren: { jp: 'Chuuren Poutou', en: 'Nine Gates', kanji: '九蓮宝燈' },
  suukantsu: { jp: 'Suukantsu', en: 'Four Quads', kanji: '四槓子' },
  tenhou: { jp: 'Tenhou', en: 'Blessing of Heaven', kanji: '天和' },
  chiihou: { jp: 'Chiihou', en: 'Blessing of Earth', kanji: '地和' },
  'kazoe-yakuman': { jp: 'Kazoe Yakuman', en: 'Counted Yakuman', kanji: '数え役満' },
  'kokushi-13': {
    jp: 'Kokushi Musou Juusanmen',
    en: 'Thirteen-Wait Thirteen Orphans',
    kanji: '国士無双十三面',
  },
  'suuankou-tanki': {
    jp: 'Suuankou Tanki',
    en: 'Four Concealed Triplets, Pair Wait',
    kanji: '四暗刻単騎',
  },
  'junsei-chuuren': { jp: 'Junsei Chuuren Poutou', en: 'Pure Nine Gates', kanji: '純正九蓮宝燈' },
  daisuushii: { jp: 'Daisuushii', en: 'Big Four Winds', kanji: '大四喜' },
} satisfies Record<string, Yaku>;

const allTerms = { ...tiles, ...match, ...scoring, ...strategy, ...yaku };

export type TermId = keyof typeof allTerms;

export const terms: Record<TermId, Term> = allTerms;

export const isTermId = (id: string): id is TermId => Object.hasOwn(terms, id);

/** The meaning in the reader's language. Yaku are only explained in English. */
export const meaningOf = ({ en, de = en }: Term): Text => ({ en, de });

export const isYaku = (id: TermId): boolean => Object.hasOwn(yaku, id);

/** The name players use, which comes first wherever a term is shown. */
export function leadingName({ jp, en, de, leadsWith }: Term): Text {
  if (!jp) return { en, de: de ?? en };
  return leadsWith === 'meaning' ? { en, de: de ?? jp } : { en: jp, de: jp };
}

/** Both names of a term, such as "Tanyao (All Simples)". */
export function fullName(id: TermId): Text {
  const { jp } = terms[id];
  const name = leadingName(terms[id]);
  const meaning = meaningOf(terms[id]);
  const inFull = (language: Language): string => {
    const otherName = name[language] === meaning[language] ? jp : meaning[language];
    return otherName ? `${name[language]} (${otherName})` : name[language];
  };
  return { en: inFull('en'), de: inFull('de') };
}
