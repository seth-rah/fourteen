import { playWithThree } from '../shortcuts';
import type { DictionaryEntry } from './types';

export const matchEntries: DictionaryEntry[] = [
  {
    id: 'yaku',
    categories: ['faq'],
    level: 'essential',
    aliases: ['pattern', 'winning condition'],
    summary: {
      en: 'A pattern your hand needs before you’re allowed to win with it. You need at least one.',
      de: 'Ein Muster, das deine Hand braucht, damit du mit ihr gewinnen darfst. Du brauchst mindestens eins.',
    },
    points: [
      {
        en: 'Every yaku is worth some [[han]], and if you have several, you add them up.',
        de: 'Jeder Yaku bringt [[han]], und wenn du mehrere hast, zählst du sie zusammen.',
      },
      {
        en: 'These are good to start with: [[riichi]], [[tanyao]], [[yakuhai]].',
        de: 'Für den Anfang gut geeignet: [[riichi]], [[tanyao]], [[yakuhai]].',
      },
      {
        en: '[[dora]] gives you han, but it isn’t a yaku.',
        de: '[[dora]] bringt dir Han, ist aber kein Yaku.',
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
      de: 'Vier Gruppen und ein Paar reichen nicht zum Gewinnen. Ohne [[yaku]] geht weder [[ron]] noch [[tsumo]].',
    },
    points: [
      {
        en: 'If your hand is closed, you can always get one with [[riichi]].',
        de: 'Mit geschlossener Hand bekommst du mit [[riichi]] immer einen.',
      },
      {
        en: 'If you want an [[open-hand|open hand]], think about your yaku before the first call.',
        de: 'Willst du eine [[open-hand|offene Hand]], überleg dir deinen Yaku vor dem ersten Ruf.',
      },
      {
        en: 'If your hand is closed but you didn’t declare Riichi, you can still win by Tsumo.',
        de: 'Ist deine Hand geschlossen, aber ohne Riichi, kannst du immer noch mit Tsumo gewinnen.',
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
      de: 'Zum Gewinnen brauchst du 14 Steine: vier Gruppen und ein Paar, dazu mindestens einen [[yaku]].',
    },
    points: [
      { en: '{234m}{567p}{888s}{345s}{22z}', de: '{234m}{567p}{888s}{345s}{22z}' },
      {
        en: 'There are two exceptions: [[chiitoitsu]] and [[kokushi]].',
        de: 'Es gibt zwei Ausnahmen: [[chiitoitsu]] und [[kokushi]].',
      },
      {
        en: 'You can win with a tile you draw ([[tsumo]]) or with one someone else discards ([[ron]]).',
        de: 'Du gewinnst mit einem Stein, den du ziehst ([[tsumo]]), oder mit einem, den jemand anderes abwirft ([[ron]]).',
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
      de: 'Hast du einen Stein abgeworfen, der deine Hand fertig machen würde, geht kein [[ron]]. [[tsumo]] geht trotzdem.',
    },
    points: [
      {
        en: 'This goes for every tile you’re waiting for. If you have {45p} and threw {3p}, you can’t Ron {6p} either.',
        de: 'Das gilt für alle deine Wartesteine. Hast du {45p} und hast {3p} abgeworfen, geht auch auf {6p} kein Ron.',
      },
      {
        en: 'If you pass on a win, you’re blocked until your next discard.',
        de: 'Lässt du einen Sieg aus, bist du bis zu deinem nächsten Abwurf gesperrt.',
      },
      {
        en: 'If you pass on one after Riichi, you’re blocked for the rest of the hand.',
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
      en: 'You announce that your closed hand only needs one more tile. It costs 1,000 points and is worth 1 han.',
      de: 'Du sagst an, dass deiner geschlossenen Hand nur noch ein Stein fehlt. Das kostet 1.000 Punkte und bringt 1 Han.',
    },
    points: [
      {
        en: 'You need a [[closed-hand|closed hand]], 1,000 points and at least 4 tiles left in the wall.',
        de: 'Du brauchst eine [[closed-hand|geschlossene Hand]], 1.000 Punkte und noch mindestens 4 Steine in der Mauer.',
      },
      {
        en: 'You can’t change your hand any more, so you discard whatever you draw.',
        de: 'Du kannst deine Hand nicht mehr ändern und wirfst alles ab, was du ziehst.',
      },
      {
        en: 'You can also get [[ippatsu]] and [[uradora]].',
        de: 'Du kannst außerdem [[ippatsu]] und [[uradora]] bekommen.',
      },
      { en: 'You can’t fold any more.', de: 'Du kannst dich nicht mehr zurückziehen.' },
    ],
    related: ['tenpai', 'dama', 'deposit', 'double-riichi'],
  },
  {
    id: 'yakuhai',
    categories: ['faq'],
    level: 'essential',
    aliases: ['fanpai', 'value honors', 'dragon triplet'],
    summary: {
      en: 'A triplet of dragons, of your seat wind or of the wind of the round. It’s worth 1 han, open or closed.',
      de: 'Ein Drilling aus Drachen, deinem Platzwind oder dem Rundenwind. Er bringt 1 Han, offen oder geschlossen.',
    },
    points: [
      { en: 'These always count: {5z}, {6z}, {7z}', de: 'Diese zählen immer: {5z}, {6z}, {7z}' },
      {
        en: 'It’s the quickest way to get a yaku. Once you have your [[pon]], you can call whatever you need.',
        de: 'So kommst du am schnellsten an einen Yaku. Hast du dein [[pon]], kannst du rufen, was du brauchst.',
      },
      { en: 'A pair isn’t enough.', de: 'Ein Paar reicht nicht.' },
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
      en: 'Bonus tiles. Each one in your winning hand is worth 1 han, but it isn’t a [[yaku]].',
      de: 'Bonus-Steine. Jeder in deiner Gewinnhand bringt 1 Han, ist aber kein [[yaku]].',
    },
    points: [
      {
        en: 'The indicator shows the tile before the dora, so {4p} means {5p}.',
        de: 'Der Anzeiger zeigt den Stein vor der Dora, {4p} heißt also {5p}.',
      },
      {
        en: 'After 9 it goes back to 1, so {9p} means {1p}.',
        de: 'Nach der 9 kommt die 1, {9p} heißt also {1p}.',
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
      de: 'Mahjong zu dritt. Es geht schneller, und die Hände sind meistens mehr wert.',
    },
    points: [
      {
        en: 'The Man tiles from 2 to 8 are left out, so there are 108 tiles.',
        de: 'Die Man-Steine von 2 bis 8 fehlen, es gibt also 108 Steine.',
      },
      {
        en: 'There’s no [[chi]], but you can call Pon and Kan.',
        de: 'Es gibt kein [[chi]], aber Pon und Kan.',
      },
      {
        en: 'North is a bonus tile you can put aside with [[kita]].',
        de: 'Nord ist ein Bonus-Stein, den du mit [[kita]] beiseitelegst.',
      },
      {
        en: 'If you win by Tsumo, only two players pay you, so you get less.',
        de: 'Gewinnst du mit Tsumo, zahlen nur zwei, also bekommst du weniger.',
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
      en: 'You can only do this with 3 players. You put {4z} aside for 1 han and draw a replacement tile.',
      de: 'Das geht nur zu dritt. Du legst {4z} für 1 Han beiseite und ziehst einen Ersatzstein.',
    },
    points: [
      {
        en: 'It gives you han, but it isn’t a yaku.',
        de: 'Es bringt dir Han, ist aber kein Yaku.',
      },
      { en: 'Your hand stays closed.', de: 'Deine Hand bleibt geschlossen.' },
      {
        en: 'After that nobody can get [[ippatsu]] any more.',
        de: 'Danach kann niemand mehr [[ippatsu]] bekommen.',
      },
      {
        en: 'If someone is waiting for the North you put aside, they can Ron it.',
        de: 'Wartet jemand auf den Nordwind, den du beiseitelegst, geht darauf Ron.',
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
      en: 'One hand, from the deal until someone wins or it’s a draw. The first one is called “East 1”.',
      de: 'Eine Hand, vom Austeilen bis zum Sieg oder Unentschieden. Die erste heißt „Ost 1“.',
    },
    points: [
      {
        en: 'From East 1 to East 4 everyone is dealer once. After that come South 1 to South 4.',
        de: 'Von Ost 1 bis Ost 4 sind alle einmal Geber. Danach kommen Süd 1 bis Süd 4.',
      },
      {
        en: 'If the dealer stays, the same round is played again with one more [[honba]].',
        de: 'Bleibt der Geber, wird dieselbe Runde noch einmal mit einem weiteren [[honba]] gespielt.',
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
      en: 'A counter that goes up when the dealer stays or nobody wins. Each one makes the next win worth 300 more points, or 200 with three players.',
      de: 'Ein Zähler, der steigt, wenn der Geber bleibt oder niemand gewinnt. Jeder macht den nächsten Sieg 300 Punkte mehr wert, zu dritt 200.',
    },
    points: [
      {
        en: 'With Ron, the player who discarded pays all of it.',
        de: 'Bei Ron zahlt die Person, die abgeworfen hat, alles.',
      },
      { en: 'With Tsumo, everyone pays 100.', de: 'Bei Tsumo zahlen alle je 100.' },
      {
        en: 'It goes back to zero when someone other than the dealer wins.',
        de: 'Er geht auf null zurück, wenn jemand anderes als der Geber gewinnt.',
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
      de: 'Ein Tonpuusen hat nur eine Ostrunde. Ein Hanchan hat eine Ostrunde und eine Südrunde.',
    },
    points: [
      { en: 'East Only takes about 4 to 6 hands.', de: 'Ein Tonpuusen dauert etwa 4 bis 6 Hände.' },
      { en: 'A Hanchan takes about 8 to 12 hands.', de: 'Ein Hanchan dauert etwa 8 bis 12 Hände.' },
      {
        en: 'If nobody has reached the target score by then, you play one more wind.',
        de: 'Hat bis dahin niemand die Zielpunktzahl erreicht, spielt ihr noch einen Wind weiter.',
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
        en: 'The dealer gets 1.5 times as much for a win.',
        de: 'Der Geber bekommt für einen Sieg das 1,5-Fache.',
      },
      {
        en: 'If someone else wins by Tsumo, the dealer pays double.',
        de: 'Gewinnt jemand anderes mit Tsumo, zahlt der Geber doppelt.',
      },
      {
        en: 'If the dealer wins, they stay dealer. That’s called [[renchan]].',
        de: 'Gewinnt der Geber, bleibt er Geber. Das heißt [[renchan]].',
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
      en: 'Renchan means the dealer stays. Rinchan means the next player becomes dealer.',
      de: 'Renchan heißt, dass der Geber bleibt. Rinchan heißt, dass die nächste Person Geber wird.',
    },
    points: [
      {
        en: 'It’s Renchan if the dealer wins, is in [[tenpai]] when the wall is empty, or if the hand is [[abortive-draw|stopped early]].',
        de: 'Renchan gibt es, wenn der Geber gewinnt, bei leerer Mauer in [[tenpai]] ist oder die Hand [[abortive-draw|abgebrochen]] wird.',
      },
      { en: 'In all other cases it’s Rinchan.', de: 'In allen anderen Fällen gibt es Rinchan.' },
      {
        en: 'Rinshan sounds similar, but that’s the [[dead-wall-rinshan|replacement tile]].',
        de: 'Rinshan klingt ähnlich, ist aber der [[dead-wall-rinshan|Ersatzstein]].',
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
      en: 'You take a tile that anyone discards to finish a [[triplet|triplet]]. You need to have two of it already.',
      de: 'Du nimmst einen Stein, den irgendwer abwirft, für einen [[triplet|Drilling]]. Zwei davon musst du schon haben.',
    },
    risks: [
      {
        en: 'You still can’t win without a yaku, and a Pon only gives you one with dragons or the right winds.',
        de: 'Ohne Yaku kannst du trotzdem nicht gewinnen, und ein Pon bringt nur mit Drachen oder den richtigen Winden einen.',
      },
      {
        en: 'It [[open-hand|opens your hand]], so you can’t declare [[riichi]]. You can’t undo that.',
        de: 'Es [[open-hand|öffnet deine Hand]], also geht kein [[riichi]] mehr. Rückgängig machen kannst du das nicht.',
      },
      {
        en: 'It uses up your pair. If that was your only one, you’ll need a new one.',
        de: 'Es verbraucht dein Paar. War es dein einziges, brauchst du ein neues.',
      },
    ],
    points: [
      {
        en: 'Play goes on from you, so some players may lose their turn.',
        de: 'Danach geht es bei dir weiter, andere verlieren dadurch vielleicht ihren Zug.',
      },
      {
        en: 'If someone else wants [[chi]] on the same tile, Pon goes first.',
        de: 'Will jemand anderes denselben Stein für [[chi]], geht Pon vor.',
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
      en: 'You take a tile from the player before you to finish a [[sequence|sequence]].',
      de: 'Du nimmst einen Stein, den die Person vor dir abwirft, für eine [[sequence|Sequenz]].',
    },
    risks: [
      {
        en: 'You still can’t win without a yaku, and a Chi never gives you one by itself.',
        de: 'Ohne Yaku kannst du trotzdem nicht gewinnen, und ein Chi allein bringt dir nie einen.',
      },
      {
        en: 'It [[open-hand|opens your hand]], so you can’t get [[riichi]] or [[pinfu]]. You can’t undo that.',
        de: 'Es [[open-hand|öffnet deine Hand]], also gehen [[riichi]] und [[pinfu]] nicht mehr. Rückgängig machen kannst du das nicht.',
      },
      {
        en: 'It finishes one block, but your whole hand may be worth less afterwards.',
        de: 'Es macht einen Block fertig, aber die ganze Hand ist danach vielleicht weniger wert.',
      },
    ],
    points: [
      {
        en: 'You can only call it on the player to your left.',
        de: 'Das geht nur bei der Person links von dir.',
      },
      { en: 'With 3 players there’s no Chi.', de: 'Zu dritt gibt es kein Chi.' },
    ],
    related: ['calling', 'pon', 'kuikae'],
  },
  {
    id: 'kuikae',
    categories: ['match'],
    level: 'advanced',
    aliases: ['swap call'],
    summary: {
      en: 'You call a tile and then throw one that would have fit the same spot. This app doesn’t allow it.',
      de: 'Du rufst einen Stein und wirfst dann einen ab, der an dieselbe Stelle gepasst hätte. Das ist in dieser App nicht erlaubt.',
    },
    points: [
      {
        en: 'If you Chi {3p} with {45p}, you can’t throw {3p} or {6p}.',
        de: 'Machst du Chi {3p} mit {45p}, darfst du weder {3p} noch {6p} abwerfen.',
      },
      {
        en: 'It only matters for the discard right after the call.',
        de: 'Es geht nur um den Abwurf direkt nach dem Ruf.',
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
      de: 'Du sagst vier gleiche Steine an. Dann ziehst du einen Ersatzstein, und eine neue Dora wird aufgedeckt.',
    },
    risks: [
      {
        en: 'The new [[dora]] helps everyone. Anyone who wins with [[riichi]] even gets another hidden one.',
        de: 'Die neue [[dora]] hilft allen. Wer mit [[riichi]] gewinnt, bekommt sogar noch eine verdeckte dazu.',
      },
      {
        en: 'If you use someone’s discard, it [[open-hand|opens your hand]] and doesn’t get you any closer to winning.',
        de: 'Nimmst du dafür einen Abwurf, [[open-hand|öffnet das deine Hand]] und bringt dich dem Sieg nicht näher.',
      },
      {
        en: 'If you add the fourth tile to your Pon, someone else can [[chankan|rob]] it and win.',
        de: 'Legst du den vierten Stein an dein Pon an, kann ihn jemand [[chankan|rauben]] und damit gewinnen.',
      },
    ],
    points: [
      {
        en: 'If you drew all four yourself, your hand stays closed.',
        de: 'Hast du alle vier selbst gezogen, bleibt deine Hand geschlossen.',
      },
      {
        en: 'If you have three and take someone’s discard, your hand is [[open-hand|open]].',
        de: 'Hast du drei und nimmst einen Abwurf dazu, ist deine Hand [[open-hand|offen]].',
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
      en: 'You take someone’s discard with [[chi]], [[pon]] or [[kan]]. It’s faster, but your hand is [[open-hand|open]] afterwards.',
      de: 'Du nimmst einen fremden Abwurf mit [[chi]], [[pon]] oder [[kan]]. Das geht schneller, aber deine Hand ist danach [[open-hand|offen]].',
    },
    risks: [
      {
        en: 'Without a yaku you can’t win, and you can’t declare [[riichi]] any more. Know your yaku before you call.',
        de: 'Ohne Yaku kannst du nicht gewinnen, und [[riichi]] geht dann auch nicht mehr. Überleg dir deinen Yaku, bevor du rufst.',
      },
      {
        en: 'You can’t throw away tiles you called. After three calls you only have four or five left to choose from when someone attacks.',
        de: 'Gerufene Steine kannst du nicht mehr abwerfen. Nach drei Rufen hast du nur noch vier oder fünf zur Auswahl, wenn jemand angreift.',
      },
      {
        en: '[[open-hand|Open hands]] are often worth less, and everyone can see what you’re collecting.',
        de: '[[open-hand|Offene Hände]] sind oft weniger wert, und alle können sehen, was du sammelst.',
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
      de: 'Dir fehlt nur noch ein Stein zur fertigen Hand.',
    },
    points: [
      {
        en: 'If you still have {45p}, you’re waiting for {3p} and {6p}.',
        de: 'Hast du noch {45p}, wartest du auf {3p} und {6p}.',
      },
      {
        en: 'The more tiles you’re waiting for, the better your chances.',
        de: 'Je mehr Steine passen, desto besser sind deine Chancen.',
      },
      {
        en: 'If nobody wins and you’re in Tenpai, you get points instead of paying.',
        de: 'Gewinnt niemand und du bist in Tenpai, bekommst du Punkte, statt zu zahlen.',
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
      en: 'A hand that has taken someone’s discard with [[chi]], [[pon]] or [[kan]]. Those tiles lie face up next to it, and it stays open until the round ends.',
      de: 'Eine Hand, für die du einen fremden Abwurf mit [[chi]], [[pon]] oder [[kan]] genommen hast. Diese Steine liegen offen daneben, und sie bleibt bis zum Ende der Runde offen.',
    },
    points: [
      {
        en: 'You can’t get these any more: [[riichi]], [[pinfu]], [[iipeikou]], [[menzen-tsumo]].',
        de: 'Diese gehen nicht mehr: [[riichi]], [[pinfu]], [[iipeikou]], [[menzen-tsumo]].',
      },
      {
        en: 'These still work: [[tanyao]], [[yakuhai]], [[toitoi]], [[honitsu]].',
        de: 'Diese gehen weiterhin: [[tanyao]], [[yakuhai]], [[toitoi]], [[honitsu]].',
      },
      {
        en: 'A [[kan]] with four tiles you drew yourself doesn’t open it, and neither does winning by [[ron]].',
        de: 'Ein [[kan]] aus vier selbst gezogenen Steinen öffnet sie nicht, ein Sieg mit [[ron]] auch nicht.',
      },
      {
        en: 'What can go wrong is explained under [[calling|calling tiles]].',
        de: 'Was dabei schiefgehen kann, steht unter [[calling|Steine rufen]].',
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
      en: 'You haven’t called anyone’s discard. If you declare a concealed Kan, your hand is still closed.',
      de: 'Du hast keinen fremden Abwurf gerufen. Auch mit einem verdeckten Kan ist deine Hand noch geschlossen.',
    },
    points: [
      {
        en: 'You need it for [[riichi]], [[pinfu]] and [[menzen-tsumo]].',
        de: 'Du brauchst sie für [[riichi]], [[pinfu]] und [[menzen-tsumo]].',
      },
      {
        en: 'Some yaku are worth 1 han less if your hand is [[open-hand|open]].',
        de: 'Manche Yaku bringen 1 Han weniger, wenn deine Hand [[open-hand|offen]] ist.',
      },
      {
        en: 'If you win by Ron, it still counts as closed.',
        de: 'Auch wenn du mit Ron gewinnst, gilt sie als geschlossen.',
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
      en: 'You win with a tile someone else discards. That player pays for everything.',
      de: 'Du gewinnst mit einem Stein, den jemand anderes abwirft. Diese Person zahlt alles.',
    },
    points: [
      {
        en: 'It works with anyone’s discard, not only the left player’s.',
        de: 'Das geht bei allen, nicht nur bei der Person links von dir.',
      },
      {
        en: 'You need a [[yaku]], and you can’t be [[furiten]].',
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
      en: 'You win with a tile you draw yourself. Everyone else pays a share.',
      de: 'Du gewinnst mit einem Stein, den du selbst ziehst. Alle anderen zahlen einen Teil.',
    },
    points: [
      {
        en: 'If your hand is closed, that’s already a yaku: [[menzen-tsumo]].',
        de: 'Ist deine Hand geschlossen, ist das schon ein Yaku: [[menzen-tsumo]].',
      },
      {
        en: 'It works even if you’re [[furiten]].',
        de: 'Das geht auch, wenn du [[furiten]] bist.',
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
      de: 'Niemand hat die Hand gewonnen. Meistens liegt das daran, dass die Mauer leer ist.',
    },
    points: [
      {
        en: 'The players who aren’t in [[tenpai]] pay 3,000 in total to the ones who are, or 2,000 with three players.',
        de: 'Wer nicht in [[tenpai]] ist, zahlt an die anderen, zusammen 3.000 oder zu dritt 2.000.',
      },
      {
        en: 'If everyone or nobody is in Tenpai, nobody pays.',
        de: 'Sind alle oder niemand in Tenpai, zahlt niemand.',
      },
      {
        en: 'The next hand has one more [[honba]].',
        de: 'Die nächste Hand hat einen [[honba]] mehr.',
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
      en: 'Nobody won, you only threw terminals and honors, and nobody called any of them. You get paid as if you had won a Mangan by Tsumo.',
      de: 'Niemand hat gewonnen, du hast nur Endsteine und Ehrensteine abgeworfen, und niemand hat einen davon gerufen. Du wirst bezahlt wie für einen Mangan mit Tsumo.',
    },
    points: [
      { en: 'It doesn’t matter what’s in your hand.', de: 'Was du auf der Hand hast, ist egal.' },
      { en: 'You’re allowed to call tiles yourself.', de: 'Du darfst selbst rufen.' },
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
      en: 'The hand ends early and is dealt again.',
      de: 'Die Hand endet vorzeitig und wird neu ausgeteilt.',
    },
    points: [
      {
        en: 'You have nine different terminals and honors on your first turn. It’s up to you if you want to stop.',
        de: 'Du hast in deinem ersten Zug neun verschiedene Endsteine und Ehrensteine. Ob du abbrichst, entscheidest du.',
      },
      {
        en: 'All four players throw the same wind first.',
        de: 'Alle vier werfen zuerst denselben Wind ab.',
      },
      { en: 'All four declare [[riichi]].', de: 'Alle vier erklären [[riichi]].' },
      { en: 'Four Kans by at least two players.', de: 'Vier Kans von mindestens zwei Personen.' },
    ],
    related: ['ryuukyoku', 'kokushi'],
  },
  {
    id: 'deal-in',
    categories: ['match'],
    level: 'useful',
    aliases: ['dealing in', 'hoju', 'play into'],
    summary: {
      en: 'You discard the tile someone else needs to win, and you pay for it alone.',
      de: 'Du wirfst den Stein ab, mit dem jemand anderes gewinnt, und zahlst dafür allein.',
    },
    points: [
      {
        en: 'Not doing this is as important as winning.',
        de: 'Das zu vermeiden ist genauso wichtig wie zu gewinnen.',
      },
      {
        en: 'If someone has declared Riichi, throw [[genbutsu|safe tiles]] first.',
        de: 'Hat jemand Riichi erklärt, wirf zuerst [[genbutsu|sichere Steine]] ab.',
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
      de: 'Die 1.000-Punkte-Stäbe, die für [[riichi]] bezahlt wurden. Wer als Nächstes gewinnt, bekommt alle.',
    },
    points: [
      {
        en: 'If nobody wins, they stay on the table.',
        de: 'Gewinnt niemand, bleiben sie auf dem Tisch.',
      },
      {
        en: 'If several players Ron, the first one in turn order gets them.',
        de: 'Machen mehrere Ron, bekommt sie, wer zuerst an der Reihe wäre.',
      },
    ],
    related: ['riichi', 'honba'],
  },
];
