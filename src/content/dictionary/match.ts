import { playWithThree } from '../shortcuts';
import type { DictionaryEntry } from './types';

export const matchEntries: DictionaryEntry[] = [
  {
    id: 'yaku',
    categories: ['faq'],
    level: 'essential',
    aliases: ['pattern', 'winning condition'],
    summary: {
      en: 'A pattern that allows a hand to win. You need at least one.',
      de: 'Ein Muster, mit dem eine Hand gewinnen darf. Du brauchst mindestens einen.',
    },
    points: [
      {
        en: 'Each yaku is worth [[han]]. Several add up.',
        de: 'Jeder Yaku bringt [[han]]. Mehrere werden addiert.',
      },
      {
        en: 'Good first ones: [[riichi]], [[tanyao]], [[yakuhai]].',
        de: 'Gut für den Anfang: [[riichi]], [[tanyao]], [[yakuhai]].',
      },
      {
        en: '[[dora]] adds han but is not a yaku.',
        de: '[[dora]] bringt Han, ist aber kein Yaku.',
      },
    ],
    related: ['no-yaku', 'winning-hand', 'han'],
  },
  {
    id: 'no-yaku',
    categories: ['faq'],
    level: 'essential',
    aliases: ['why can’t i win', 'why cant i win', 'yaku nashi'],
    summary: {
      en: 'Four groups and a pair are not enough. Without a [[yaku]] you can call neither [[ron]] nor [[tsumo]].',
      de: 'Vier Gruppen und ein Paar reichen nicht. Ohne [[yaku]] gibt es weder [[ron]] noch [[tsumo]].',
    },
    points: [
      {
        en: 'Closed hand: [[riichi]] always gives you one.',
        de: 'Geschlossene Hand: [[riichi]] gibt dir immer einen.',
      },
      {
        en: 'Open hand: plan the yaku before your first call.',
        de: 'Offene Hand: Plane den Yaku vor dem ersten Call.',
      },
      {
        en: 'Closed and no Riichi: you can still win by Tsumo.',
        de: 'Geschlossen und ohne Riichi: Mit Tsumo kannst du trotzdem gewinnen.',
      },
    ],
    related: ['yaku', 'closed-hand', 'calling'],
  },
  {
    id: 'winning-hand',
    categories: ['faq', 'match'],
    level: 'essential',
    aliases: ['hora', 'complete hand', 'how to win'],
    summary: {
      en: '14 tiles: four groups and a pair, plus at least one [[yaku]].',
      de: '14 Steine: vier Gruppen und ein Paar, dazu mindestens ein [[yaku]].',
    },
    points: [
      { en: '{234m}{567p}{888s}{345s}{22z}', de: '{234m}{567p}{888s}{345s}{22z}' },
      {
        en: 'Two exceptions: [[chiitoitsu]] and [[kokushi]].',
        de: 'Zwei Ausnahmen: [[chiitoitsu]] und [[kokushi]].',
      },
      {
        en: 'Win on your own draw ([[tsumo]]) or on a discard ([[ron]]).',
        de: 'Du gewinnst mit deinem gezogenen Stein ([[tsumo]]) oder einem Discard ([[ron]]).',
      },
    ],
    related: ['yaku', 'blocks', 'tenpai'],
  },
  {
    id: 'furiten',
    categories: ['faq', 'match'],
    level: 'essential',
    aliases: ['why can’t i ron', 'why cant i ron', 'sacred discard'],
    summary: {
      en: 'If you discarded any tile that would complete your hand, you cannot [[ron]]. [[tsumo]] still works.',
      de: 'Hast du einen Stein abgelegt, der deine Hand vollenden würde, kannst du kein [[ron]] machen. [[tsumo]] geht weiter.',
    },
    points: [
      {
        en: 'It covers all waits: with {45p} and {3p} in your discards, {6p} is blocked too.',
        de: 'Es gilt für alle Waits: Liegt {3p} in deinen Discards und du hast {45p}, ist auch {6p} gesperrt.',
      },
      {
        en: 'Passing on a win blocks you until your next discard.',
        de: 'Lässt du einen Sieg aus, bist du bis zu deinem nächsten Discard gesperrt.',
      },
      {
        en: 'Passing after Riichi blocks you for the rest of the hand.',
        de: 'Lässt du nach Riichi einen aus, bist du für den Rest der Hand gesperrt.',
      },
    ],
    related: ['ron', 'tenpai', 'minogashi'],
  },
  {
    id: 'riichi',
    categories: ['faq', 'match'],
    level: 'essential',
    aliases: ['reach'],
    summary: {
      en: 'Declare that your closed hand is one tile away. It costs 1,000 points and is worth 1 han.',
      de: 'Sag an, dass deiner geschlossenen Hand ein Stein fehlt. Das kostet 1.000 Punkte und bringt 1 Han.',
    },
    points: [
      {
        en: 'Needs a [[closed-hand|closed hand]], 1,000 points and 4 tiles left in the wall.',
        de: 'Nötig: [[closed-hand|geschlossene Hand]], 1.000 Punkte und noch 4 Steine in der Wall.',
      },
      {
        en: 'Your hand is locked: you discard whatever you draw.',
        de: 'Deine Hand ist fest: Du wirfst ab, was du ziehst.',
      },
      {
        en: 'Chance of [[ippatsu]] and [[uradora]].',
        de: 'Chance auf [[ippatsu]] und [[uradora]].',
      },
      { en: 'You can no longer fold.', de: 'Du kannst nicht mehr folden.' },
    ],
    related: ['tenpai', 'dama', 'deposit', 'double-riichi'],
  },
  {
    id: 'yakuhai',
    categories: ['faq'],
    level: 'essential',
    aliases: ['fanpai', 'value honors', 'dragon triplet'],
    summary: {
      en: 'A triplet of dragons, of your seat wind or of the prevailing wind. 1 han, open or closed.',
      de: 'Ein Triplet aus Dragons, deinem Seat Wind oder dem Prevailing Wind. 1 Han, offen oder geschlossen.',
    },
    points: [
      { en: 'Always valuable: {5z}, {6z}, {7z}', de: 'Immer wertvoll: {5z}, {6z}, {7z}' },
      {
        en: 'The fastest way to a yaku: [[pon]] one and call freely.',
        de: 'Der schnellste Weg zum Yaku: Mach [[pon]] und calle danach frei.',
      },
      { en: 'A pair is not enough.', de: 'Ein Paar reicht nicht.' },
    ],
    related: ['dragon-tiles', 'wind-tiles', 'pon'],
  },
  {
    id: 'dora',
    categories: ['faq', 'tiles'],
    level: 'essential',
    topics: ['dora-indicator'],
    aliases: ['doras', 'dora & dora indicators', 'bonus'],
    summary: {
      en: 'Bonus tiles. Each one in your winning hand adds 1 han, but it is not a [[yaku]].',
      de: 'Bonus-Steine. Jeder in deiner Gewinnhand bringt 1 Han, ist aber kein [[yaku]].',
    },
    points: [
      {
        en: 'The indicator shows the tile before it: {4p} means {5p}.',
        de: 'Der Indicator zeigt den Stein davor: {4p} heißt {5p}.',
      },
      { en: 'After 9 comes 1: {9p} means {1p}.', de: 'Nach 9 kommt 1: {9p} heißt {1p}.' },
      {
        en: 'Winds: {1z} → {2z} → {3z} → {4z} → {1z}',
        de: 'Winds: {1z} → {2z} → {3z} → {4z} → {1z}',
      },
      { en: 'Dragons: {5z} → {6z} → {7z} → {5z}', de: 'Dragons: {5z} → {6z} → {7z} → {5z}' },
    ],
    related: ['red-tiles', 'kandora-uradora', 'no-yaku'],
  },
  {
    id: 'sanma',
    categories: ['faq'],
    level: 'advanced',
    aliases: ['three player', '3p', 'sanma mahjong', '3 player'],
    summary: {
      en: 'Mahjong for three. Faster, with bigger hands.',
      de: 'Mahjong zu dritt. Schneller und mit größeren Händen.',
    },
    points: [
      {
        en: '2 to 8 of Man are removed. 108 tiles remain.',
        de: 'Man 2 bis 8 fehlen. Es bleiben 108 Steine.',
      },
      { en: 'No [[chi]]. Pon and Kan are allowed.', de: 'Kein [[chi]]. Pon und Kan sind erlaubt.' },
      { en: 'North is a bonus tile: [[kita]].', de: 'North ist ein Bonus-Stein: [[kita]].' },
      {
        en: 'With Tsumo only two players pay, so it is worth less.',
        de: 'Bei Tsumo zahlen nur zwei, also bringt es weniger.',
      },
    ],
    related: ['kita', 'match-length'],
    tryIt: playWithThree,
  },
  {
    id: 'kita',
    categories: ['faq'],
    level: 'advanced',
    aliases: ['pei', 'north', 'nukidora', 'north dora'],
    summary: {
      en: 'Only with 3 players: set {4z} aside for 1 han and draw a replacement tile.',
      de: 'Nur zu dritt: Leg {4z} für 1 Han zur Seite und zieh einen Ersatzstein.',
    },
    points: [
      { en: 'It is a bonus, not a yaku.', de: 'Es ist ein Bonus, kein Yaku.' },
      { en: 'Your hand stays closed.', de: 'Deine Hand bleibt geschlossen.' },
      { en: 'It cancels everyone’s [[ippatsu]].', de: 'Es beendet [[ippatsu]] für alle.' },
      {
        en: 'Others can Ron the North you set aside.',
        de: 'Andere können auf den abgelegten North Ron machen.',
      },
    ],
    related: ['sanma', 'dora', 'rinshan'],
  },
  {
    id: 'round',
    categories: ['match'],
    level: 'essential',
    aliases: ['hand', 'east 1', 'deal', 'rounds'],
    summary: {
      en: 'One deal, from 13 tiles to a win or a draw. “East 1” is the first with the first dealer.',
      de: 'Eine Hand, von 13 Steinen bis zum Sieg oder Draw. „East 1“ ist die erste mit dem ersten Dealer.',
    },
    points: [
      {
        en: 'East 1 to East 4: everyone is dealer once. Then South 1 to South 4.',
        de: 'East 1 bis East 4: Alle sind einmal Dealer. Danach South 1 bis South 4.',
      },
      {
        en: 'If the dealer stays, the round is repeated with a [[honba]].',
        de: 'Bleibt der Dealer, wird die Runde mit einem [[honba]] wiederholt.',
      },
    ],
    related: ['match-length', 'dealer-non-dealer', 'honba'],
  },
  {
    id: 'honba',
    categories: ['match'],
    level: 'useful',
    aliases: ['repeat', 'bonus counter', 'sticks'],
    summary: {
      en: 'A counter that grows when the dealer stays or the hand is a draw. The next win is worth 300 more per counter.',
      de: 'Ein Zähler, der wächst, wenn der Dealer bleibt oder die Hand ein Draw ist. Der nächste Sieg bringt pro Zähler 300 mehr.',
    },
    points: [
      { en: 'Ron: the discarder pays all 300.', de: 'Ron: Wer abgelegt hat, zahlt alle 300.' },
      { en: 'Tsumo: each player pays 100.', de: 'Tsumo: Jede Person zahlt 100.' },
      {
        en: 'It resets when a non-dealer wins.',
        de: 'Er beginnt neu, wenn ein Non-Dealer gewinnt.',
      },
    ],
    related: ['renchan-rinchan', 'deposit', 'point-payments'],
  },
  {
    id: 'match-length',
    categories: ['match'],
    level: 'useful',
    aliases: ['tonpuusen', 'east only', 'hanchan', 'tonnansen', 'half game', 'south round'],
    summary: {
      en: 'East Only has one round of dealers, a Hanchan has two: East and South.',
      de: 'East Only hat eine Dealer-Runde, ein Hanchan zwei: East und South.',
    },
    points: [
      { en: 'East Only: about 4 to 6 hands.', de: 'East Only: etwa 4 bis 6 Hände.' },
      { en: 'Hanchan: about 8 to 12 hands.', de: 'Hanchan: etwa 8 bis 12 Hände.' },
      {
        en: 'If nobody reached the target score, one more wind is played.',
        de: 'Hat niemand die Zielpunktzahl, wird ein weiterer Wind gespielt.',
      },
    ],
    related: ['round', 'match-result'],
  },
  {
    id: 'dealer-non-dealer',
    categories: ['match'],
    level: 'essential',
    topics: ['dealer', 'non-dealer'],
    aliases: ['parent', 'child', 'east player'],
    summary: {
      en: 'The dealer (Oya) is East and starts. The others are non-dealers (Ko).',
      de: 'Der Dealer (Oya) ist East und beginnt. Alle anderen sind Non-Dealer (Ko).',
    },
    points: [
      { en: 'The dealer earns 1.5 times as much.', de: 'Der Dealer bekommt das 1,5-Fache.' },
      {
        en: 'When someone else wins by Tsumo, the dealer pays double.',
        de: 'Gewinnt jemand anderes mit Tsumo, zahlt der Dealer doppelt.',
      },
      {
        en: 'The dealer stays after winning: [[renchan]].',
        de: 'Nach einem eigenen Sieg bleibt der Dealer: [[renchan]].',
      },
    ],
    related: ['renchan-rinchan', 'wind-tiles', 'point-payments'],
  },
  {
    id: 'renchan-rinchan',
    categories: ['match'],
    level: 'useful',
    topics: ['renchan', 'rinchan'],
    aliases: ['dealer repeat', 'tenpai renchan', 'rotation'],
    summary: {
      en: 'Renchan: the dealer stays. Rinchan: the next player becomes dealer.',
      de: 'Renchan: Der Dealer bleibt. Rinchan: Die nächste Person wird Dealer.',
    },
    points: [
      {
        en: 'Renchan after a dealer win, or a draw with the dealer in [[tenpai]].',
        de: 'Renchan nach einem Dealer-Sieg oder einem Draw mit Dealer in [[tenpai]].',
      },
      { en: 'Otherwise Rinchan.', de: 'Sonst Rinchan.' },
      {
        en: 'Not to be confused with Rinshan, the [[dead-wall-rinshan|replacement tile]].',
        de: 'Nicht zu verwechseln mit Rinshan, dem [[dead-wall-rinshan|Ersatzstein]].',
      },
    ],
    related: ['dealer-non-dealer', 'honba'],
  },
  {
    id: 'pon',
    categories: ['match'],
    level: 'essential',
    aliases: ['pung'],
    summary: {
      en: 'Take a discard from anyone to finish a [[triplet|triplet]]. You need two of that tile.',
      de: 'Nimm einen Discard von irgendwem für ein [[triplet|Triplet]]. Du brauchst zwei davon.',
    },
    points: [
      { en: 'It opens your hand: no [[riichi]].', de: 'Es öffnet deine Hand: kein [[riichi]].' },
      {
        en: 'Play continues from you, so others may be skipped.',
        de: 'Danach geht es bei dir weiter, andere werden eventuell übersprungen.',
      },
      { en: 'Pon goes before [[chi]].', de: 'Pon geht vor [[chi]].' },
    ],
    related: ['calling', 'chi', 'kan', 'yakuhai'],
  },
  {
    id: 'chi',
    categories: ['match'],
    level: 'essential',
    aliases: ['chii', 'chow'],
    summary: {
      en: 'Take a discard from the player before you to finish a [[sequence|sequence]].',
      de: 'Nimm einen Discard der Person vor dir für eine [[sequence|Sequence]].',
    },
    points: [
      { en: 'Only from the player on your left.', de: 'Nur von der Person links von dir.' },
      { en: 'It opens your hand: no [[riichi]].', de: 'Es öffnet deine Hand: kein [[riichi]].' },
      { en: 'Not allowed with 3 players.', de: 'Zu dritt nicht erlaubt.' },
    ],
    related: ['calling', 'pon', 'kuikae'],
  },
  {
    id: 'kuikae',
    categories: ['match'],
    level: 'advanced',
    aliases: ['swap call'],
    summary: {
      en: 'Calling a tile and discarding one that would have fit the same spot. Forbidden in this app.',
      de: 'Einen Stein callen und einen abwerfen, der an dieselbe Stelle gepasst hätte. In dieser App verboten.',
    },
    points: [
      {
        en: 'Chi {3p} with {45p}: you may not discard {3p} or {6p}.',
        de: 'Chi {3p} mit {45p}: Du darfst weder {3p} noch {6p} abwerfen.',
      },
      {
        en: 'It only applies to the discard right after the call.',
        de: 'Das gilt nur für den Discard direkt nach dem Call.',
      },
    ],
    related: ['chi', 'pon'],
  },
  {
    id: 'kan',
    categories: ['match'],
    level: 'useful',
    aliases: ['kong', 'ankan', 'daiminkan', 'shouminkan', 'kakan'],
    summary: {
      en: 'Declare four identical tiles. You draw a replacement tile and a new dora is revealed.',
      de: 'Sag vier gleiche Steine an. Du ziehst einen Ersatzstein und eine neue Dora wird aufgedeckt.',
    },
    points: [
      {
        en: 'Four of your own: the hand stays closed.',
        de: 'Vier eigene: Die Hand bleibt geschlossen.',
      },
      { en: 'Three of your own plus a discard: open.', de: 'Drei eigene plus ein Discard: offen.' },
      {
        en: 'Added to your Pon: others may [[chankan|rob]] it.',
        de: 'An dein Pon angelegt: Andere dürfen es [[chankan|rauben]].',
      },
      {
        en: 'The new dora helps everyone, so do not Kan just because you can.',
        de: 'Die neue Dora hilft allen. Mach kein Kan, nur weil es geht.',
      },
    ],
    related: ['quad', 'kandora-uradora', 'dead-wall-rinshan', 'rinshan'],
  },
  {
    id: 'calling',
    categories: ['match'],
    level: 'essential',
    aliases: ['naki', 'open hand', 'stealing', 'call'],
    summary: {
      en: 'Taking a discard with [[chi]], [[pon]] or [[kan]]. Faster, but your hand becomes open.',
      de: 'Einen Discard mit [[chi]], [[pon]] oder [[kan]] nehmen. Schneller, aber deine Hand wird offen.',
    },
    points: [
      {
        en: 'Gone: [[riichi]], [[pinfu]], [[iipeikou]], [[menzen-tsumo]].',
        de: 'Weg sind: [[riichi]], [[pinfu]], [[iipeikou]], [[menzen-tsumo]].',
      },
      {
        en: 'Still fine: [[tanyao]], [[yakuhai]], [[toitoi]], [[honitsu]].',
        de: 'Geht weiter: [[tanyao]], [[yakuhai]], [[toitoi]], [[honitsu]].',
      },
      {
        en: 'Fewer hidden tiles make it harder to defend.',
        de: 'Mit weniger Steinen auf der Hand ist Verteidigen schwerer.',
      },
    ],
    related: ['closed-hand', 'no-yaku'],
  },
  {
    id: 'tenpai',
    categories: ['match'],
    level: 'essential',
    aliases: ['ready', 'waiting', 'wait', 'machi', 'shanten', 'iishanten'],
    summary: {
      en: 'One tile is missing for a complete hand.',
      de: 'Dir fehlt genau ein Stein zur fertigen Hand.',
    },
    points: [
      {
        en: 'With {45p} left you wait for {3p} and {6p}.',
        de: 'Mit {45p} wartest du auf {3p} und {6p}.',
      },
      { en: 'More waiting tiles, better chances.', de: 'Mehr passende Steine, bessere Chancen.' },
      {
        en: 'In Tenpai at a draw, you get points instead of paying.',
        de: 'Bist du beim Draw in Tenpai, bekommst du Punkte statt zu zahlen.',
      },
    ],
    related: ['riichi', 'dama', 'taatsu', 'exhaustive-draw'],
  },
  {
    id: 'closed-hand',
    categories: ['match'],
    level: 'essential',
    aliases: ['menzen', 'concealed hand', 'closed'],
    summary: {
      en: 'You have not called any discard. A concealed Kan keeps the hand closed.',
      de: 'Du hast keinen Discard gecallt. Ein verdecktes Kan lässt die Hand geschlossen.',
    },
    points: [
      {
        en: 'Needed for [[riichi]], [[pinfu]] and [[menzen-tsumo]].',
        de: 'Nötig für [[riichi]], [[pinfu]] und [[menzen-tsumo]].',
      },
      { en: 'Some yaku lose 1 han when open.', de: 'Manche Yaku verlieren offen 1 Han.' },
      { en: 'Winning by Ron keeps it closed.', de: 'Auch mit Ron bleibt sie geschlossen.' },
    ],
    related: ['calling', 'riichi'],
  },
  {
    id: 'ron',
    categories: ['match'],
    level: 'essential',
    aliases: ['win on discard'],
    summary: {
      en: 'Win with a tile someone else discards. That player pays everything.',
      de: 'Gewinne mit dem Discard einer anderen Person. Sie zahlt alles.',
    },
    points: [
      { en: 'From anyone, not only from the left.', de: 'Von jeder Person, nicht nur von links.' },
      {
        en: 'Needs a [[yaku]] and no [[furiten]].',
        de: 'Du brauchst einen [[yaku]] und darfst nicht [[furiten]] sein.',
      },
      {
        en: 'Several players can Ron the same tile.',
        de: 'Mehrere können auf denselben Stein Ron machen.',
      },
    ],
    related: ['tsumo', 'furiten', 'deal-in'],
  },
  {
    id: 'tsumo',
    categories: ['match'],
    level: 'essential',
    aliases: ['self draw', 'self-draw'],
    summary: {
      en: 'Win with a tile you draw yourself. Everyone pays a share.',
      de: 'Gewinne mit einem selbst gezogenen Stein. Alle zahlen einen Teil.',
    },
    points: [
      {
        en: 'With a closed hand it is a yaku: [[menzen-tsumo]].',
        de: 'Mit geschlossener Hand ist es ein Yaku: [[menzen-tsumo]].',
      },
      { en: 'It works even in [[furiten]].', de: 'Es geht auch in [[furiten]].' },
    ],
    related: ['ron', 'menzen-tsumo'],
  },
  {
    id: 'ryuukyoku',
    categories: ['match'],
    level: 'useful',
    topics: ['exhaustive-draw'],
    aliases: ['draw game', 'no-ten', 'noten', 'tenpai payment'],
    summary: {
      en: 'Nobody won. Usually because the wall ran out, an exhaustive draw.',
      de: 'Niemand hat gewonnen. Meist ist die Wall leer, ein Exhaustive Draw.',
    },
    points: [
      {
        en: 'Players not in [[tenpai]] pay 3,000 in total to those who are.',
        de: 'Wer nicht in [[tenpai]] ist, zahlt zusammen 3.000 an alle, die es sind.',
      },
      {
        en: 'All or nobody in Tenpai: no payment.',
        de: 'Alle oder niemand in Tenpai: Keine Zahlung.',
      },
      { en: 'The [[honba]] goes up by one.', de: 'Der [[honba]] steigt um eins.' },
    ],
    related: ['abortive-draw', 'nagashi-mangan', 'tenpai'],
  },
  {
    id: 'nagashi-mangan',
    categories: ['match'],
    level: 'niche',
    aliases: ['all terminals and honors discard'],
    summary: {
      en: 'The hand is a draw, you only discarded terminals and honors, and nobody called one. You are paid like a Mangan Tsumo.',
      de: 'Die Hand endet als Draw, du hast nur Terminals und Honors abgelegt, und niemand hat davon gecallt. Du bekommst einen Mangan Tsumo.',
    },
    points: [
      { en: 'Your hand itself does not matter.', de: 'Deine Hand selbst ist egal.' },
      { en: 'You may call tiles yourself.', de: 'Du darfst selbst callen.' },
    ],
    related: ['ryuukyoku', 'terminals-honors'],
  },
  {
    id: 'abortive-draw',
    categories: ['match'],
    level: 'advanced',
    topics: ['kyuushu-kyuuhai', 'four-winds', 'four-riichi', 'four-kans'],
    aliases: ['abort', 'nine terminals'],
    summary: {
      en: 'The hand is stopped early and dealt again.',
      de: 'Die Hand wird vorzeitig abgebrochen und neu ausgeteilt.',
    },
    points: [
      {
        en: 'Nine different terminals and honors on your first turn. You choose.',
        de: 'Neun verschiedene Terminals und Honors im ersten Zug. Du entscheidest.',
      },
      { en: 'All four open with the same wind.', de: 'Alle vier beginnen mit demselben Wind.' },
      { en: 'All four declare [[riichi]].', de: 'Alle vier erklären [[riichi]].' },
      { en: 'Four Kans by at least two players.', de: 'Vier Kans von mindestens zwei Personen.' },
    ],
    related: ['ryuukyoku', 'kokushi'],
  },
  {
    id: 'deal-in',
    categories: ['match'],
    level: 'essential',
    aliases: ['dealing in', 'hoju', 'play into'],
    summary: {
      en: 'Your discard completes someone’s hand. You pay for it alone.',
      de: 'Dein Discard vollendet eine fremde Hand. Du zahlst allein.',
    },
    points: [
      {
        en: 'Avoiding it matters as much as winning.',
        de: 'Das zu vermeiden ist so wichtig wie zu gewinnen.',
      },
      {
        en: 'Against Riichi, start with [[genbutsu]].',
        de: 'Gegen Riichi beginnst du mit [[genbutsu]].',
      },
    ],
    related: ['defense', 'ron', 'betaori'],
  },
  {
    id: 'deposit',
    categories: ['match'],
    level: 'useful',
    aliases: ['riichi stick', 'riichi sticks', 'kyotaku', 'riichibou'],
    summary: {
      en: '1,000-point sticks from [[riichi]] on the table. The next winner takes them all.',
      de: '1.000-Punkte-Stäbe von [[riichi]] auf dem Tisch. Wer als Nächstes gewinnt, bekommt alle.',
    },
    points: [
      { en: 'After a draw they stay on the table.', de: 'Nach einem Draw bleiben sie liegen.' },
      {
        en: 'With several Rons they go to the first winner in turn order.',
        de: 'Bei mehreren Rons bekommt sie die erste Person in Zugreihenfolge.',
      },
    ],
    related: ['riichi', 'honba'],
  },
];
