import { playWithThree } from '../shortcuts';
import type { DictionaryEntry } from './types';

export const matchEntries: DictionaryEntry[] = [
  {
    id: 'yaku',
    categories: ['faq'],
    level: 'essential',
    aliases: ['pattern', 'winning condition'],
    summary: {
      en: 'A pattern your hand needs before you’re allowed to win with it. You need at least one yaku.',
      de: 'Ein festgelegtes Muster, das deine Hand zum Gewinnen braucht. Mindestens ein Yaku ist nötig.',
    },
    points: [
      {
        en: 'Every yaku is worth some [[han]], and if you have several, you add them up.',
        de: 'Jeder Yaku ist eine bestimmte Anzahl [[han]] wert. Mehrere Yaku werden zusammengezählt.',
      },
      {
        en: 'These yaku are good to start with: [[riichi]], [[tanyao]], [[yakuhai]].',
        de: 'Für den Einstieg eignen sich [[riichi]], [[tanyao]] und [[yakuhai]].',
      },
      {
        en: '[[dora]] gives you han, but it isn’t a yaku.',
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
      en: 'Four groups and a pair aren’t enough to win. Without a [[yaku]] you can’t call [[ron]] or [[tsumo]].',
      de: 'Vier Gruppen und ein Paar genügen nicht. Ohne [[yaku]] ist weder [[ron]] noch [[tsumo]] möglich.',
    },
    points: [
      {
        en: 'If your hand is closed, you can almost always get a yaku with [[riichi]].',
        de: 'Mit geschlossener Hand kannst du dir durch [[riichi]] fast immer einen Yaku verschaffen.',
      },
      {
        en: 'If you want an [[open-hand|open hand]], think about your yaku before the first call.',
        de: 'Vor dem ersten Ruf zu einer [[open-hand|offenen Hand]] solltest du wissen, welchen Yaku du anstrebst.',
      },
      {
        en: 'If your hand is closed but you didn’t declare Riichi, you can still win by Tsumo.',
        de: 'Mit geschlossener Hand gewinnst du auch ohne Riichi, wenn du den letzten Stein selbst ziehst.',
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
      en: 'A hand wins with 14 tiles: four groups, a pair and at least one [[yaku]].',
      de: 'Eine Gewinnhand besteht aus 14 Steinen: vier Gruppen und einem Paar. Dazu kommt mindestens ein [[yaku]].',
    },
    points: [
      { en: '{234m}{567p}{888s}{345s}{22z}', de: '{234m}{567p}{888s}{345s}{22z}' },
      {
        en: 'There are two exceptions: [[chiitoitsu]] and [[kokushi]].',
        de: 'Es gibt zwei Ausnahmen: [[chiitoitsu]] und [[kokushi]].',
      },
      {
        en: 'You can win with a tile you draw ([[tsumo]]) or with a tile someone else discards ([[ron]]).',
        de: 'Den letzten Stein ziehst du selbst ([[tsumo]]), oder ein Gegner wirft ihn ab ([[ron]]).',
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
      en: 'If you’ve discarded a tile that would finish your hand, you can’t [[ron]]. [[tsumo]] still works.',
      de: 'Hast du einen Stein abgeworfen, der deine Hand vollenden würde, ist [[ron]] nicht erlaubt. [[tsumo]] bleibt möglich.',
    },
    points: [
      {
        en: 'Furiten covers every tile you’re waiting for. If you have {45p} and discarded {3p}, you can’t Ron {6p} either.',
        de: 'Furiten gilt für alle deine Wartesteine. Wartest du mit {45p} und hast {3p} abgeworfen, ist auch mit {6p} kein Ron erlaubt.',
      },
      {
        en: 'If you pass on a win, you’re Furiten until your next discard.',
        de: 'Verzichtest du auf einen Sieg, bist du bis zu deinem nächsten Abwurf Furiten.',
      },
      {
        en: 'If you pass on a win after Riichi, you’re Furiten for the rest of the hand.',
        de: 'Verzichtest du nach Riichi auf einen Sieg, bist du bis zum Ende der Hand Furiten.',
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
      en: 'You announce that your closed hand only needs one more tile. It costs 1,000 points and is worth 1 han.',
      de: 'Du sagst an, dass deiner geschlossenen Hand nur noch ein Stein fehlt. Das kostet 1.000 Punkte und bringt 1 Han.',
    },
    points: [
      {
        en: 'You need a [[closed-hand|closed hand]], 1,000 points and at least 4 tiles left in the wall.',
        de: 'Voraussetzungen sind eine [[closed-hand|geschlossene Hand]], 1.000 Punkte und mindestens 4 Steine in der Mauer.',
      },
      {
        en: 'You declare Riichi on your turn, right before the discard that leaves you in [[tenpai]].',
        de: 'Du sagst Riichi in deinem Zug an, direkt vor dem Abwurf, nach dem du in [[tenpai]] bist.',
      },
      {
        en: 'You can’t change your hand any more, so you discard whatever you draw, unless you win with it.',
        de: 'Deine Hand steht danach fest. Du wirfst jeden gezogenen Stein ab, mit dem du nicht gewinnst.',
      },
      {
        en: 'You can also get [[ippatsu]] and [[uradora]].',
        de: 'Zusätzlich sind [[ippatsu]] und [[uradora]] möglich.',
      },
    ],
    risks: [{ en: 'You can’t fold any more.', de: 'Aussteigen ist danach nicht mehr möglich.' }],
    related: ['tenpai', 'dama', 'deposit', 'double-riichi'],
  },
  {
    id: 'yakuhai',
    categories: ['faq'],
    level: 'essential',
    aliases: ['fanpai', 'value honors', 'dragon triplet'],
    summary: {
      en: 'A triplet of dragons, of your seat wind or of the wind of the round. It’s worth 1 han, open or closed.',
      de: 'Ein Drilling aus Drachen, deinem Platzwind oder dem Rundenwind. Er bringt 1 Han, ob offen oder geschlossen.',
    },
    points: [
      {
        en: 'These dragons always count: {5z}, {6z}, {7z}',
        de: 'Diese Drachen zählen immer: {5z}, {6z}, {7z}',
      },
      {
        en: 'Yakuhai is the quickest way to get a yaku. Once you have your [[pon]], you can call whatever you need.',
        de: 'Yakuhai ist der schnellste Weg zu einem Yaku. Nach deinem [[pon]] kannst du rufen, was du brauchst.',
      },
      {
        en: 'A pair of dragons or winds isn’t enough, you need a triplet.',
        de: 'Ein Paar aus Drachen oder Winden genügt nicht, es muss ein Drilling sein.',
      },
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
      en: 'Bonus tiles. Each dora in your winning hand is worth 1 han, but a dora isn’t a [[yaku]].',
      de: 'Bonus-Steine. Jede Dora bringt deiner Gewinnhand 1 Han, ist aber kein [[yaku]].',
    },
    points: [
      {
        en: 'The indicator shows the tile before the dora, so {4p} means {5p}.',
        de: 'Dora ist der Stein nach dem Anzeiger: {4p} weist auf {5p}.',
      },
      {
        en: 'After 9 it goes back to 1, so {9p} means {1p}.',
        de: 'Auf die 9 folgt die 1: {9p} weist auf {1p}.',
      },
      {
        en: 'Winds: {1z} → {2z} → {3z} → {4z} → {1z}',
        de: 'Winde: {1z} → {2z} → {3z} → {4z} → {1z}',
      },
      { en: 'Dragons: {5z} → {6z} → {7z} → {5z}', de: 'Drachen: {5z} → {6z} → {7z} → {5z}' },
    ],
    related: ['red-tiles', 'kandora-uradora', 'no-yaku'],
  },
  {
    id: 'sanma',
    categories: ['faq'],
    level: 'advanced',
    aliases: ['three player', '3p', 'sanma mahjong', '3 player'],
    summary: {
      en: 'Mahjong with three players. It’s faster, and the hands are usually worth more.',
      de: 'Mahjong zu dritt. Die Partien sind schneller, und die Hände sind meist mehr wert.',
    },
    points: [
      {
        en: 'The Man tiles from 2 to 8 are left out, so there are 108 tiles.',
        de: 'Die Man-Steine von 2 bis 8 fehlen, es gibt also 108 Steine.',
      },
      {
        en: 'There’s no [[chi]], but you can call Pon and Kan.',
        de: '[[chi]] ist nicht erlaubt, Pon und Kan schon.',
      },
      {
        en: 'North is a bonus tile you can put aside with [[kita]].',
        de: 'Nord ist ein Bonus-Stein, den du mit [[kita]] beiseitelegst.',
      },
      {
        en: 'If you win by Tsumo, only two players pay you, so you get less.',
        de: 'Bei Tsumo zahlen nur zwei Gegner, daher bekommst du weniger.',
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
      en: 'Kita only exists in games with 3 players. You put {4z} aside for 1 han and draw a replacement tile.',
      de: 'Kita gibt es nur im Spiel zu dritt. Du legst {4z} für 1 Han beiseite und ziehst einen Ersatzstein.',
    },
    points: [
      {
        en: 'Kita gives you han, but it isn’t a yaku.',
        de: 'Kita bringt Han, ist aber kein Yaku.',
      },
      { en: 'Your hand stays closed after Kita.', de: 'Deine Hand bleibt nach Kita geschlossen.' },
      {
        en: 'After a Kita, nobody can get [[ippatsu]] any more.',
        de: 'Nach einem Kita ist [[ippatsu]] für niemanden mehr möglich.',
      },
      {
        en: 'If someone is waiting for the North you put aside, they can Ron it.',
        de: 'Wartet ein Gegner auf diesen Nordwind, kann er mit Ron gewinnen.',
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
      en: 'One hand, from the deal until someone wins or it’s a draw. The first hand is called “East 1”.',
      de: 'Eine gespielte Hand, vom Austeilen bis zum Sieg oder Unentschieden. Die erste heißt „Ost 1“.',
    },
    points: [
      {
        en: 'From East 1 to East 4 everyone is dealer once. After that come South 1 to South 4.',
        de: 'Von Ost 1 bis Ost 4 ist jeder einmal Geber. Danach folgen Süd 1 bis Süd 4.',
      },
      {
        en: 'If the dealer stays dealer, the same round is played again with one more [[honba]].',
        de: 'Bleibt der Geber im Amt, wird mit einem weiteren [[honba]] unter derselben Nummer weitergespielt.',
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
      en: 'A counter that goes up when the dealer stays dealer or nobody wins. Each honba makes the next win worth 300 more points, or 200 with three players.',
      de: 'Ein Zähler, der steigt, wenn der Geber im Amt bleibt oder niemand gewinnt. Jeder Honba erhöht den nächsten Gewinn um 300 Punkte, zu dritt um 200.',
    },
    points: [
      {
        en: 'With Ron, the player who discarded the winning tile pays all of these extra points.',
        de: 'Bei Ron zahlt diese zusätzlichen Punkte allein, wer den Gewinnstein abgeworfen hat.',
      },
      {
        en: 'With Tsumo, every opponent pays 100 points for each honba.',
        de: 'Bei Tsumo zahlt jeder Gegner 100 Punkte pro Honba.',
      },
      {
        en: 'The counter goes back to zero when someone other than the dealer wins.',
        de: 'Gewinnt jemand anderes als der Geber, beginnt der Zähler wieder bei null.',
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
      en: 'An East Only game just has the East round. A Hanchan has an East and a South round.',
      de: 'Ein Tonpuusen besteht nur aus der Ostrunde. Ein Hanchan besteht aus Ostrunde und Südrunde.',
    },
    points: [
      {
        en: 'East Only takes about 4 to 6 hands.',
        de: 'Ein Tonpuusen umfasst etwa 4 bis 6 Hände.',
      },
      {
        en: 'A Hanchan takes about 8 to 12 hands.',
        de: 'Ein Hanchan umfasst etwa 8 bis 12 Hände.',
      },
      {
        en: 'If nobody has reached the target score by then (30,000 points, or 40,000 with three players), you play another round with the next wind.',
        de: 'Hat danach niemand die Zielpunktzahl erreicht (30.000 Punkte, zu dritt 40.000), wird eine weitere Windrunde gespielt.',
      },
    ],
    related: ['round', 'match-result'],
  },
  {
    id: 'dealer-non-dealer',
    categories: ['match'],
    level: 'useful',
    topics: ['dealer', 'non-dealer'],
    aliases: ['parent', 'child', 'east player'],
    summary: {
      en: 'The dealer (Oya) is East and goes first. Everyone else is a non-dealer (Ko).',
      de: 'Der Geber (Oya) ist Ost und beginnt. Alle anderen sind Nichtgeber (Ko).',
    },
    points: [
      {
        en: 'The dealer gets 1.5 times as many points for a win as a non-dealer.',
        de: 'Der Geber erhält für einen Sieg 1,5-mal so viele Punkte wie ein Nichtgeber.',
      },
      {
        en: 'If someone else wins by Tsumo, the dealer pays twice as much as the other players.',
        de: 'Gewinnt jemand anderes mit Tsumo, zahlt der Geber doppelt so viel wie die übrigen.',
      },
      {
        en: 'If the dealer wins, they stay dealer. That’s called [[renchan]].',
        de: 'Gewinnt der Geber, bleibt er im Amt. Das heißt [[renchan]].',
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
      en: 'Renchan means the dealer stays dealer for the next hand. Rinchan means the next player becomes dealer.',
      de: 'Bei Renchan bleibt der Geber im Amt. Bei Rinchan geht die Rolle an die nächste Person über.',
    },
    points: [
      {
        en: 'It’s Renchan if the dealer wins, is in [[tenpai]] when the wall is empty, or if the hand is [[abortive-draw|stopped early]].',
        de: 'Zu Renchan kommt es, wenn der Geber gewinnt oder bei aufgebrauchter Mauer in [[tenpai]] ist oder wenn die Hand [[abortive-draw|abgebrochen]] wird.',
      },
      { en: 'In all other cases it’s Rinchan.', de: 'In allen anderen Fällen folgt Rinchan.' },
      {
        en: 'Rinshan sounds similar, but that’s the [[dead-wall-rinshan|replacement tile]].',
        de: 'Rinshan klingt ähnlich, bezeichnet aber den [[dead-wall-rinshan|Ersatzstein]].',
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
      en: 'You take a tile that anyone discards to finish a [[triplet|triplet]]. You need to have two copies of this tile already.',
      de: 'Du nimmst den Abwurf eines beliebigen Gegners, um einen [[triplet|Drilling]] zu vervollständigen. Zwei gleiche Steine musst du bereits haben.',
    },
    risks: [
      {
        en: 'You still can’t win without a yaku, and a Pon only gives you a yaku with dragons, your own wind or the wind of the round.',
        de: 'Einen Yaku brauchst du trotzdem. Ein Pon bringt ihn nur mit Drachen oder den passenden Winden.',
      },
      {
        en: 'A Pon [[open-hand|opens your hand]], so you can’t declare [[riichi]]. You can’t close your hand again.',
        de: 'Ein Pon [[open-hand|öffnet deine Hand]], [[riichi]] ist also nicht mehr möglich. Schließen lässt sich die Hand nicht wieder.',
      },
      {
        en: 'A Pon uses up your pair. If that was your only pair, you’ll need another pair.',
        de: 'Ein Pon verbraucht dein Paar. War es dein einziges Paar, brauchst du ein neues Paar.',
      },
    ],
    points: [
      {
        en: 'After your Pon it’s your turn, so some players may be skipped.',
        de: 'Nach deinem Pon bist du an der Reihe. Andere Spieler können dadurch übersprungen werden.',
      },
      {
        en: 'If someone else wants [[chi]] on the same tile, Pon goes first.',
        de: 'Möchte jemand denselben Stein für [[chi]], hat Pon Vorrang.',
      },
    ],
    related: ['calling', 'chi', 'kan', 'yakuhai'],
  },
  {
    id: 'chi',
    categories: ['match'],
    level: 'essential',
    aliases: ['chii', 'chow'],
    summary: {
      en: 'You take the discard of the player on your left to finish a [[sequence|sequence]].',
      de: 'Du nimmst den Abwurf der Person links von dir, um eine [[sequence|Sequenz]] zu vervollständigen.',
    },
    risks: [
      {
        en: 'You still can’t win without a yaku, and a Chi never gives you a yaku by itself.',
        de: 'Einen Yaku brauchst du trotzdem, und ein Chi allein bringt nie einen Yaku.',
      },
      {
        en: 'A Chi [[open-hand|opens your hand]], so you can’t get [[riichi]] or [[pinfu]]. You can’t close your hand again.',
        de: 'Ein Chi [[open-hand|öffnet deine Hand]], [[riichi]] und [[pinfu]] sind also nicht mehr möglich. Schließen lässt sich die Hand nicht wieder.',
      },
      {
        en: 'A Chi finishes one block, but your whole hand may be worth less afterwards.',
        de: 'Ein Block ist danach vollständig, die ganze Hand ist aber möglicherweise weniger wert.',
      },
    ],
    points: [
      {
        en: 'You can only call Chi on a discard of the player on your left.',
        de: 'Erlaubt ist Chi nur beim Abwurf der Person links von dir.',
      },
      { en: 'With 3 players there’s no Chi.', de: 'Im Spiel zu dritt gibt es kein Chi.' },
    ],
    related: ['calling', 'pon', 'kuikae'],
  },
  {
    id: 'kuikae',
    categories: ['match'],
    level: 'advanced',
    aliases: ['swap call'],
    summary: {
      en: 'You call a tile and then discard a tile that would have fit the same spot. This app doesn’t allow it.',
      de: 'Du rufst einen Stein und wirfst sofort einen Stein ab, der an dieselbe Stelle gepasst hätte. In dieser App ist das nicht erlaubt.',
    },
    points: [
      {
        en: 'If you Chi {3p} with {45p}, you can’t discard {3p} or {6p}.',
        de: 'Nimmst du {3p} mit Chi zu {45p}, darfst du weder {3p} noch {6p} abwerfen.',
      },
      {
        en: 'Kuikae only matters for the discard right after the call.',
        de: 'Kuikae betrifft nur den Abwurf direkt nach dem Ruf.',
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
      en: 'You declare four of the same tile. Then you draw a replacement tile, and a new dora is turned over.',
      de: 'Du sagst vier gleiche Steine an. Danach ziehst du einen Ersatzstein, und eine neue Dora wird aufgedeckt.',
    },
    risks: [
      {
        en: 'The new [[dora]] helps everyone. Anyone who wins with [[riichi]] even gets another hidden dora.',
        de: 'Die neue [[dora]] hilft allen. Wer mit [[riichi]] gewinnt, erhält sogar eine weitere, verdeckte Dora.',
      },
      {
        en: 'A Kan with someone’s discard [[open-hand|opens your hand]] and doesn’t get you any closer to winning.',
        de: 'Mit einem fremden Abwurf [[open-hand|öffnet ein Kan deine Hand]], ohne dich dem Sieg näher zu bringen.',
      },
      {
        en: 'If you add the fourth tile to your Pon, someone else can [[chankan|rob]] this tile and win.',
        de: 'Legst du den vierten Stein zu deinem Pon, kann ihn ein Gegner [[chankan|rauben]] und damit gewinnen.',
      },
    ],
    points: [
      {
        en: 'If you drew all four tiles yourself, your hand stays closed.',
        de: 'Hast du alle vier Steine selbst gezogen, bleibt deine Hand geschlossen.',
      },
      {
        en: 'If you have three of the tiles and take someone’s discard as the fourth, your hand is [[open-hand|open]].',
        de: 'Nimmst du zu deinen drei Steinen einen fremden Abwurf, ist deine Hand [[open-hand|offen]].',
      },
    ],
    related: ['quad', 'kandora-uradora', 'dead-wall-rinshan', 'rinshan'],
  },
  {
    id: 'calling',
    categories: ['match'],
    level: 'essential',
    aliases: ['naki', 'stealing', 'call'],
    summary: {
      en: 'You take someone’s discard with [[chi]], [[pon]] or [[kan]]. You finish your hand faster, but it’s [[open-hand|open]] afterwards.',
      de: 'Du nimmst einen fremden Abwurf mit [[chi]], [[pon]] oder [[kan]]. Du kommst schneller voran, aber deine Hand ist danach [[open-hand|offen]].',
    },
    risks: [
      {
        en: 'Without a yaku you can’t win, and you can’t declare [[riichi]] any more. Know your yaku before you call.',
        de: 'Ohne Yaku kannst du nicht gewinnen, und [[riichi]] ist nicht mehr möglich. Lege dich vor dem ersten Ruf auf einen Yaku fest.',
      },
      {
        en: 'You can’t discard tiles you called. After three calls you only have four or five tiles left to choose from when someone attacks.',
        de: 'Gerufene Steine kannst du nicht mehr abwerfen. Nach drei Rufen hast du nur noch vier oder fünf Steine zur Auswahl, wenn ein Gegner angreift.',
      },
      {
        en: '[[open-hand|Open hands]] are often worth less, and everyone can see what you’re collecting.',
        de: '[[open-hand|Offene Hände]] sind oft weniger wert, und alle sehen, was du sammelst.',
      },
    ],
    related: ['open-hand', 'closed-hand', 'no-yaku'],
  },
  {
    id: 'tenpai',
    categories: ['match'],
    level: 'essential',
    aliases: ['ready', 'waiting', 'wait', 'machi', 'shanten', 'iishanten'],
    summary: {
      en: 'You only need one more tile to finish your hand.',
      de: 'Deiner Hand fehlt nur noch ein Stein.',
    },
    points: [
      {
        en: 'If {45p} is your last unfinished block, you’re waiting for {3p} and {6p}.',
        de: 'Ist {45p} dein letzter unfertiger Block, wartest du auf {3p} und {6p}.',
      },
      {
        en: 'The more tiles you’re waiting for, the better your chances.',
        de: 'Je mehr passende Steine noch übrig sind, desto besser sind deine Chancen.',
      },
      {
        en: 'If nobody wins and you’re in Tenpai, you get points instead of paying.',
        de: 'Endet die Hand ohne Sieger, bekommst du in Tenpai Punkte, statt zu zahlen.',
      },
    ],
    related: ['riichi', 'dama', 'taatsu', 'exhaustive-draw'],
  },
  {
    id: 'open-hand',
    categories: ['match'],
    level: 'essential',
    aliases: ['opened', 'exposed', 'melded hand'],
    summary: {
      en: 'A hand that has taken someone’s discard with [[chi]], [[pon]] or [[kan]]. The called tiles lie face up next to the hand, and the hand stays open until it’s over.',
      de: 'Eine Hand, für die du einen fremden Abwurf mit [[chi]], [[pon]] oder [[kan]] genommen hast. Diese Steine liegen offen daneben, und deine Hand bleibt offen, bis sie zu Ende gespielt ist.',
    },
    points: [
      {
        en: 'You can’t get these yaku any more: [[riichi]], [[pinfu]], [[iipeikou]], [[menzen-tsumo]].',
        de: 'Diese Yaku sind nicht mehr möglich: [[riichi]], [[pinfu]], [[iipeikou]] und [[menzen-tsumo]].',
      },
      {
        en: 'These yaku still work: [[tanyao]], [[yakuhai]], [[toitoi]], [[honitsu]].',
        de: 'Diese Yaku bleiben möglich: [[tanyao]], [[yakuhai]], [[toitoi]] und [[honitsu]].',
      },
      {
        en: 'A [[kan]] with four tiles you drew yourself doesn’t open your hand, and neither does winning by [[ron]].',
        de: 'Ein [[kan]] aus vier selbst gezogenen Steinen öffnet die Hand nicht, ebenso wenig ein Sieg mit [[ron]].',
      },
      {
        en: 'The risks of an open hand are explained under [[calling|calling tiles]].',
        de: 'Welche Risiken eine offene Hand hat, steht unter [[calling|Steine rufen]].',
      },
    ],
    related: ['closed-hand', 'calling', 'no-yaku'],
  },
  {
    id: 'closed-hand',
    categories: ['match'],
    level: 'essential',
    aliases: ['menzen', 'concealed hand', 'closed'],
    summary: {
      en: 'A hand that hasn’t taken anyone’s discard. If you declare a concealed Kan, your hand is still closed.',
      de: 'Eine Hand, für die du keinen fremden Abwurf genommen hast. Auch nach einem verdeckten Kan bleibt sie geschlossen.',
    },
    points: [
      {
        en: 'You need a closed hand for [[riichi]], [[pinfu]] and [[menzen-tsumo]].',
        de: 'Eine geschlossene Hand ist Voraussetzung für [[riichi]], [[pinfu]] und [[menzen-tsumo]].',
      },
      {
        en: 'Some yaku are worth 1 han less if your hand is [[open-hand|open]].',
        de: 'Einige Yaku sind mit [[open-hand|offener Hand]] 1 Han weniger wert.',
      },
      {
        en: 'If you win by Ron, your hand still counts as closed.',
        de: 'Auch bei einem Sieg mit Ron gilt deine Hand als geschlossen.',
      },
    ],
    related: ['open-hand', 'calling', 'riichi'],
  },
  {
    id: 'ron',
    categories: ['match'],
    level: 'essential',
    aliases: ['win on discard'],
    summary: {
      en: 'You win with a tile someone else discards. That player pays all the points alone.',
      de: 'Du gewinnst mit dem Abwurf eines Gegners. Dieser zahlt den gesamten Betrag allein.',
    },
    points: [
      {
        en: 'Ron works with anyone’s discard, not only with the discard of the player on your left.',
        de: 'Ron ist bei jedem Abwurf erlaubt, nicht nur bei dem der Person links von dir.',
      },
      {
        en: 'You need a [[yaku]], and you can’t be [[furiten]].',
        de: 'Du brauchst einen [[yaku]] und darfst nicht [[furiten]] sein.',
      },
      {
        en: 'Several players can Ron the same tile.',
        de: 'Mehrere Spieler können mit demselben Stein durch Ron gewinnen.',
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
      en: 'You win with a tile you draw yourself. Everyone else pays a share.',
      de: 'Du gewinnst mit einem selbst gezogenen Stein. Alle anderen zahlen einen Teil.',
    },
    points: [
      {
        en: 'If your hand is closed, winning by Tsumo is already a yaku: [[menzen-tsumo]].',
        de: 'Mit geschlossener Hand ist ein Sieg mit Tsumo bereits ein Yaku: [[menzen-tsumo]].',
      },
      {
        en: 'Tsumo works even if you’re [[furiten]].',
        de: 'Tsumo ist auch dann erlaubt, wenn du [[furiten]] bist.',
      },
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
      en: 'Nobody won the hand. Usually that’s because the wall is empty.',
      de: 'Niemand hat die Hand gewonnen, meist weil die Mauer aufgebraucht ist.',
    },
    points: [
      {
        en: 'The players who aren’t in [[tenpai]] pay the players who are. That’s 3,000 points in total, or 2,000 with three players.',
        de: 'Wer nicht in [[tenpai]] ist, zahlt an die Spieler in Tenpai. Insgesamt sind das 3.000 Punkte, zu dritt 2.000.',
      },
      {
        en: 'If everyone or nobody is in Tenpai, nobody pays.',
        de: 'Sind alle oder ist niemand in Tenpai, zahlt niemand.',
      },
      {
        en: 'The next hand has one more [[honba]].',
        de: 'Für die nächste Hand kommt ein [[honba]] hinzu.',
      },
    ],
    related: ['abortive-draw', 'nagashi-mangan', 'tenpai'],
  },
  {
    id: 'nagashi-mangan',
    categories: ['match'],
    level: 'niche',
    aliases: ['all terminals and honors discard'],
    summary: {
      en: 'Nobody won, you only discarded terminals and honors, and nobody called any of your discards. You get paid as if you had won a Mangan by Tsumo.',
      de: 'Du hast nur Endsteine und Ehrensteine abgeworfen, und niemand hat einen davon gerufen. Endet die Hand ohne Sieger, erhältst du die Punkte für einen Mangan mit Tsumo.',
    },
    points: [
      {
        en: 'The tiles in your hand don’t matter.',
        de: 'Welche Steine du auf der Hand hast, spielt keine Rolle.',
      },
      { en: 'You’re allowed to call tiles yourself.', de: 'Du selbst darfst Steine rufen.' },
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
      en: 'The hand ends early, and the tiles are dealt again. Each of these four cases ends a hand early.',
      de: 'Die Hand endet vorzeitig, und die Steine werden neu ausgeteilt. Dazu kommt es in diesen vier Fällen.',
    },
    points: [
      {
        en: 'You have nine different terminals and honors on your first turn. It’s up to you if you want to end the hand.',
        de: 'Du hast in deinem ersten Zug neun verschiedene Endsteine und Ehrensteine. Ob du die Hand abbrichst, ist deine Entscheidung.',
      },
      {
        en: 'All four players discard the same wind on their first turn.',
        de: 'Alle vier Spieler werfen im ersten Zug denselben Wind ab.',
      },
      {
        en: 'All four players have declared [[riichi]].',
        de: 'Alle vier Spieler haben [[riichi]] angesagt.',
      },
      {
        en: 'At least two different players have declared four Kans in total.',
        de: 'Mindestens zwei verschiedene Spieler haben zusammen vier Kans angesagt.',
      },
    ],
    related: ['ryuukyoku', 'kokushi'],
  },
  {
    id: 'deal-in',
    categories: ['match'],
    level: 'useful',
    aliases: ['dealing in', 'hoju', 'play into'],
    summary: {
      en: 'You discard the tile someone else needs to win, and you pay all the points alone.',
      de: 'Du wirfst den Stein ab, mit dem ein Gegner gewinnt, und zahlst alle Punkte allein.',
    },
    points: [
      {
        en: 'Not discarding winning tiles for others is as important as winning yourself.',
        de: 'Keinen Gewinnstein für andere abzuwerfen ist ebenso wichtig wie ein eigener Sieg.',
      },
      {
        en: 'If someone has declared Riichi, discard [[genbutsu|safe tiles]] first.',
        de: 'Hat ein Gegner Riichi angesagt, wirf zuerst [[genbutsu|sichere Steine]] ab.',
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
      en: 'The 1,000-point sticks people paid for [[riichi]]. Whoever wins next gets all of them.',
      de: 'Die 1.000-Punkte-Stäbe, die für [[riichi]] bezahlt wurden. Wer als Nächstes gewinnt, erhält sie alle.',
    },
    points: [
      {
        en: 'If nobody wins, the sticks stay on the table.',
        de: 'Gewinnt niemand, bleiben die Stäbe auf dem Tisch liegen.',
      },
      {
        en: 'If several players Ron, the winner who comes first in turn order after the player who discarded the tile gets the sticks.',
        de: 'Gewinnen mehrere mit Ron, erhält die Stäbe, wer nach der abwerfenden Person zuerst an der Reihe wäre.',
      },
    ],
    related: ['riichi', 'honba'],
  },
];
