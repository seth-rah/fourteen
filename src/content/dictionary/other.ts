import type { DictionaryEntry } from './types';

export const otherEntries: DictionaryEntry[] = [
  {
    id: 'statistics',
    categories: ['other'],
    level: 'advanced',
    aliases: ['stats', 'win rate', 'deal-in rate', 'riichi rate', 'call rate', 'average placement'],
    summary: {
      en: 'The numbers in a player’s profile. They only tell you something after a lot of games.',
      de: 'Die Zahlen in einem Spielprofil. Aussagekräftig sind sie erst nach vielen Partien.',
    },
    points: [
      {
        en: 'Win rate: how many hands you win. About 1 in 5 is normal.',
        de: 'Siege: wie viele Hände du gewinnst. Etwa 1 von 5 ist normal.',
      },
      {
        en: 'Deal-in rate: how many hands you pay for. Lower is better.',
        de: 'Abgeworfene Siegsteine: für wie viele Hände du zahlst. Weniger ist besser.',
      },
      {
        en: 'Riichi and call rate: how often you do either one.',
        de: 'Riichi und Rufe: wie oft du das eine oder das andere machst.',
      },
      {
        en: 'Average place: the one that matters most in the end.',
        de: 'Durchschnittlicher Platz: darauf kommt es am Ende an.',
      },
    ],
    related: ['match-result', 'deal-in'],
  },
  {
    id: 'tile-efficiency',
    categories: ['other'],
    level: 'essential',
    aliases: ['ukeire', 'efficiency', 'what to discard', 'nanikiru'],
    summary: {
      en: 'Throw the tile that leaves you the most ways to get closer to [[tenpai]]. It doesn’t tell you how good your wait is, how many points you get or how safe the tile is.',
      de: 'Wirf den Stein ab, nach dem dich die meisten Steine näher an [[tenpai]] bringen. Wie gut du dann wartest, wie viele Punkte es gibt und wie sicher der Stein ist, zählt dabei nicht.',
    },
    points: [
      {
        en: 'Throw single honors first, then single 1s and 9s.',
        de: 'Wirf zuerst einzelne Ehrensteine ab, dann einzelne 1en und 9en.',
      },
      {
        en: 'Keep tiles that are open on both sides, like {45p}.',
        de: 'Behalte Steine, die nach beiden Seiten offen sind, zum Beispiel {45p}.',
      },
      {
        en: 'Break up {12m} or {79s} before {45p}.',
        de: 'Löse eher {12m} oder {79s} auf als {45p}.',
      },
      {
        en: 'You only need five [[blocks|blocks]], so don’t keep a sixth.',
        de: 'Du brauchst nur fünf [[blocks|Blöcke]], also behalte keinen sechsten.',
      },
    ],
    related: ['blocks', 'taatsu', 'tesuji'],
  },
  {
    id: 'tesuji',
    categories: ['other'],
    level: 'advanced',
    aliases: ['technique', 'shapes', 'ryankan', 'nobetan'],
    summary: {
      en: 'Small moves that are right almost every time.',
      de: 'Kleine Kniffe, die fast immer richtig sind.',
    },
    points: [
      {
        en: '{135p} can wait for {2p} or {4p}, and you can decide later which one.',
        de: '{135p} kann auf {2p} oder {4p} warten, und du entscheidest erst später.',
      },
      {
        en: '{3334p} waits for {2p}, {4p} and {5p}.',
        de: '{3334p} wartet auf {2p}, {4p} und {5p}.',
      },
      {
        en: 'With {3p} or {6p}, {3456p} becomes a sequence and a pair.',
        de: 'Mit {3p} oder {6p} wird {3456p} zu einer Sequenz und einem Paar.',
      },
    ],
    related: ['tile-efficiency', 'taatsu'],
  },
  {
    id: 'defense',
    categories: ['other'],
    level: 'useful',
    aliases: ['defence', 'safe', 'push or fold', 'folding'],
    summary: {
      en: 'When someone else is faster than you, stop building your hand and throw safe tiles.',
      de: 'Ist jemand schneller als du, bau nicht weiter an deiner Hand und wirf sichere Steine ab.',
    },
    points: [
      {
        en: 'Completely safe: tiles that player [[genbutsu|threw themselves]].',
        de: 'Ganz sicher: Steine, die diese Person [[genbutsu|selbst abgeworfen]] hat.',
      },
      {
        en: 'Fairly safe: [[suji]], [[no-chance]], and honors you’ve already seen three of.',
        de: 'Ziemlich sicher: [[suji]], [[no-chance|Steine ohne freie Nachbarn]] und Ehrensteine, von denen du schon drei siehst.',
      },
      {
        en: 'Dangerous: middle tiles nobody has thrown yet.',
        de: 'Gefährlich: mittlere Steine, die noch niemand abgeworfen hat.',
      },
      {
        en: 'If someone declares Riichi and you’re still far from [[tenpai]], fold.',
        de: 'Erklärt jemand Riichi und du bist noch weit weg von [[tenpai]], zieh dich zurück.',
      },
    ],
    related: ['betaori', 'deal-in', 'mawashiuchi'],
  },
  {
    id: 'reading-discards',
    categories: ['other'],
    level: 'useful',
    aliases: ['river', 'kawa', 'sutehai', 'pond'],
    summary: {
      en: 'The tiles in front of a player show you what they don’t need.',
      de: 'Die Steine vor einer Person zeigen dir, was sie nicht braucht.',
    },
    points: [
      {
        en: 'Most players throw honors and terminals first.',
        de: 'Die meisten werfen zuerst Ehrensteine und Endsteine ab.',
      },
      {
        en: 'If they throw middle tiles early, the hand is probably fast or unusual.',
        de: 'Wirft jemand früh mittlere Steine ab, ist die Hand wohl schnell oder ungewöhnlich.',
      },
      {
        en: 'If one suit is missing completely, it could be [[honitsu]].',
        de: 'Fehlt eine Farbe ganz, könnte es [[honitsu]] sein.',
      },
      {
        en: 'Anything they threw is [[genbutsu|safe]] against them.',
        de: 'Alles, was jemand abgeworfen hat, ist gegen diese Person [[genbutsu|sicher]].',
      },
    ],
    related: ['tsumogiri-tedashi', 'genbutsu', 'suji'],
  },
  {
    id: 'dama',
    categories: ['other'],
    level: 'useful',
    aliases: ['damaten', 'silent tenpai', 'hidden tenpai'],
    summary: {
      en: 'You’re in [[tenpai]] with a closed hand, but you don’t declare [[riichi]].',
      de: 'Du bist mit geschlossener Hand in [[tenpai]], erklärst aber kein [[riichi]].',
    },
    points: [
      {
        en: 'Nobody knows about it, and you can still fold.',
        de: 'Niemand weiß davon, und du kannst dich noch zurückziehen.',
      },
      {
        en: 'It’s good when your hand is already worth a lot.',
        de: 'Das ist gut, wenn deine Hand schon viel wert ist.',
      },
      {
        en: 'You need another [[yaku]] if you want to Ron.',
        de: 'Für Ron brauchst du einen anderen [[yaku]].',
      },
    ],
    related: ['riichi', 'tenpai'],
  },
  {
    id: 'mawashiuchi',
    categories: ['other'],
    level: 'advanced',
    aliases: ['mawashi', 'detour'],
    summary: {
      en: 'You only throw safe tiles, but you try to keep your hand going. It’s halfway between attacking and folding.',
      de: 'Du wirfst nur sichere Steine ab, baust aber trotzdem weiter an deiner Hand. Das liegt zwischen Angriff und Rückzug.',
    },
    points: [
      {
        en: 'You get slower, but you can still win.',
        de: 'Du wirst langsamer, kannst aber noch gewinnen.',
      },
      {
        en: 'When you run out of safe tiles you don’t need, you have to decide if you attack or fold.',
        de: 'Hast du keinen sicheren Stein mehr übrig, musst du dich zwischen Angriff und Rückzug entscheiden.',
      },
    ],
    related: ['betaori', 'zentsuppa', 'defense'],
  },
  {
    id: 'semegaeshi',
    categories: ['other'],
    level: 'advanced',
    aliases: ['counter attack', 'fight back'],
    summary: {
      en: 'Someone declared Riichi or is clearly in Tenpai, and you attack anyway.',
      de: 'Jemand hat Riichi erklärt oder ist klar in Tenpai, und du greifst trotzdem an.',
    },
    points: [
      {
        en: 'It makes sense when you’re close to winning and your hand is worth a lot.',
        de: 'Das lohnt sich, wenn du nah am Sieg bist und deine Hand viel wert ist.',
      },
      {
        en: 'It pays off more often when you’re the dealer.',
        de: 'Als Geber lohnt es sich öfter.',
      },
    ],
    related: ['zentsuppa', 'betaori', 'riichi'],
  },
  {
    id: 'minogashi',
    categories: ['other'],
    level: 'advanced',
    aliases: ['skip a win', 'pass a ron'],
    summary: {
      en: 'You could win, but you don’t take it, for example because you want a bigger hand.',
      de: 'Du könntest gewinnen, nimmst es aber nicht, zum Beispiel weil du eine größere Hand willst.',
    },
    points: [
      {
        en: 'You’re [[furiten]] until your next discard.',
        de: 'Du bist bis zu deinem nächsten Abwurf [[furiten]].',
      },
      {
        en: 'After Riichi it lasts for the rest of the hand.',
        de: 'Nach Riichi gilt das für den Rest der Hand.',
      },
      {
        en: 'It can make sense at the end of a match, if the points wouldn’t be enough.',
        de: 'Am Ende einer Partie kann das sinnvoll sein, wenn die Punkte nicht reichen würden.',
      },
    ],
    related: ['furiten', 'match-result'],
  },
  {
    id: 'hand-phases',
    categories: ['other'],
    level: 'useful',
    topics: ['early-turns', 'middle-turns', 'late-turns'],
    aliases: ['early game', 'mid game', 'late game', 'turns'],
    summary: {
      en: 'A hand takes up to about 18 turns each. What you should do changes along the way.',
      de: 'Eine Hand dauert bis zu etwa 18 Züge pro Person. Was du tun solltest, ändert sich dabei.',
    },
    points: [
      {
        en: 'Early, turns 1–6: build your hand and throw single honors.',
        de: 'Früh, Züge 1–6: Bau deine Hand auf und wirf einzelne Ehrensteine ab.',
      },
      {
        en: 'Middle, turns 7–12: someone may declare Riichi soon, so keep a safe tile.',
        de: 'Mitte, Züge 7–12: Bald könnte jemand Riichi erklären, also behalte einen sicheren Stein.',
      },
      {
        en: 'Late, turns 13–18: win, get to Tenpai or fold.',
        de: 'Spät, Züge 13–18: Gewinne, erreiche Tenpai oder zieh dich zurück.',
      },
    ],
    related: ['tile-efficiency', 'defense'],
  },
  {
    id: 'tsumogiri-tedashi',
    categories: ['other'],
    level: 'useful',
    topics: ['tsumogiri', 'tedashi'],
    aliases: ['tsumo giri', 'hand discard'],
    summary: {
      en: 'Tsumogiri means throwing the tile you just drew. Tedashi means throwing one from your hand.',
      de: 'Tsumogiri heißt, du wirfst den Stein ab, den du gerade gezogen hast. Tedashi heißt, du wirfst einen aus der Hand ab.',
    },
    points: [
      {
        en: 'After Tedashi, the hand has just improved or changed.',
        de: 'Nach Tedashi ist die Hand gerade besser oder anders geworden.',
      },
      {
        en: 'Someone who does Tsumogiri many times in a row may be in [[tenpai]].',
        de: 'Wer oft hintereinander Tsumogiri macht, ist vielleicht in [[tenpai]].',
      },
      {
        en: 'In this app, Tsumogiri tiles are slightly darker.',
        de: 'In dieser App sind Tsumogiri-Steine etwas dunkler.',
      },
    ],
    related: ['reading-discards'],
  },
  {
    id: 'awaseuchi',
    categories: ['other'],
    level: 'advanced',
    aliases: ['follow discard', 'match discard'],
    summary: {
      en: 'You throw the same tile someone else just threw without anything happening.',
      de: 'Du wirfst denselben Stein ab, den gerade jemand abgeworfen hat, ohne dass etwas passiert ist.',
    },
    points: [
      {
        en: 'Nobody took it, so nobody can Ron it before their next discard.',
        de: 'Niemand hat ihn genommen, also kann vor dem nächsten eigenen Abwurf niemand darauf Ron machen.',
      },
      {
        en: 'It also works against players who didn’t declare Riichi.',
        de: 'Das hilft auch gegen Leute, die kein Riichi erklärt haben.',
      },
    ],
    related: ['genbutsu', 'furiten'],
  },
  {
    id: 'betaori',
    categories: ['other'],
    level: 'useful',
    aliases: ['fold', 'folding', 'full defense'],
    summary: {
      en: 'You give up on your hand completely and only throw the safest tiles.',
      de: 'Du gibst deine Hand ganz auf und wirfst nur noch die sichersten Steine ab.',
    },
    points: [
      {
        en: 'Start with [[genbutsu|safe tiles]], then use [[no-chance]] and [[suji]].',
        de: 'Fang mit [[genbutsu|sicheren Steinen]] an, dann kommen [[no-chance|Steine ohne freie Nachbarn]] und [[suji]].',
      },
      {
        en: 'It’s fine to break up finished groups.',
        de: 'Du darfst dafür auch fertige Gruppen auflösen.',
      },
      {
        en: 'Decide early. If you wait too long, you may have no safe tiles left.',
        de: 'Entscheide dich früh. Wartest du zu lange, hast du vielleicht keine sicheren Steine mehr.',
      },
    ],
    related: ['defense', 'mawashiuchi', 'zentsuppa'],
  },
  {
    id: 'zentsuppa',
    categories: ['other'],
    level: 'advanced',
    aliases: ['zentsu', 'push', 'full push'],
    summary: {
      en: 'You throw any tile, no matter how dangerous it is, and never fold.',
      de: 'Du wirfst jeden Stein ab, egal wie gefährlich er ist, und ziehst dich nie zurück.',
    },
    points: [
      {
        en: 'That’s right if you have a big hand and a good wait.',
        de: 'Das ist richtig, wenn du eine große Hand und gute Wartesteine hast.',
      },
      {
        en: 'Doing it all the time will cost you a lot of points.',
        de: 'Machst du das immer, kostet es dich viele Punkte.',
      },
    ],
    related: ['betaori', 'semegaeshi'],
  },
  {
    id: 'sokkou',
    categories: ['other'],
    level: 'advanced',
    aliases: ['quick win', 'speed'],
    summary: {
      en: 'You win fast with a cheap hand, usually by calling tiles.',
      de: 'Du gewinnst schnell mit einer billigen Hand, meistens mit Rufen.',
    },
    points: [
      {
        en: 'You can use it to protect a lead or to end someone’s turn as dealer.',
        de: 'Damit kannst du eine Führung sichern oder dafür sorgen, dass jemand nicht länger Geber bleibt.',
      },
      {
        en: 'People usually do it with [[yakuhai]] or an [[open-hand|open]] [[tanyao]].',
        de: 'Meistens geht das mit [[yakuhai]] oder [[open-hand|offenem]] [[tanyao]].',
      },
    ],
    related: ['calling', 'sashikomi'],
  },
  {
    id: 'genbutsu',
    categories: ['other'],
    level: 'useful',
    aliases: ['genbutsu tiles', 'safe tile', '100% safe'],
    summary: {
      en: 'Tiles a player has already thrown. Because of [[furiten]], they can never Ron them.',
      de: 'Steine, die eine Person schon abgeworfen hat. Wegen [[furiten]] kann sie darauf nie Ron machen.',
    },
    points: [
      {
        en: 'They’re only safe against that one player.',
        de: 'Sicher sind sie nur gegen diese eine Person.',
      },
      {
        en: 'After someone declares Riichi, every tile they let pass is safe too.',
        de: 'Hat jemand Riichi erklärt, ist auch jeder Stein sicher, den diese Person durchlässt.',
      },
    ],
    related: ['suji', 'betaori', 'furiten'],
  },
  {
    id: 'suji',
    categories: ['other'],
    level: 'useful',
    aliases: ['sujis', '1-4-7', '2-5-8', '3-6-9', 'lines'],
    summary: {
      en: 'If a player threw {4p}, they can’t Ron {1p} or {7p} with a two-sided wait.',
      de: 'Hat jemand {4p} abgeworfen, geht mit beidseitigem Warten kein Ron auf {1p} oder {7p}.',
    },
    points: [
      {
        en: 'These numbers belong together: 1-4-7, 2-5-8 and 3-6-9.',
        de: 'Diese Zahlen gehören zusammen: 1-4-7, 2-5-8 und 3-6-9.',
      },
      {
        en: 'That’s because {23p} waits for both {1p} and {4p}, which would be [[furiten]].',
        de: 'Das liegt daran, dass {23p} auf {1p} und {4p} wartet. Das wäre dann [[furiten]].',
      },
      {
        en: 'It can still hit if they’re waiting for the middle, the edge or a pair.',
        de: 'Wer auf die Mitte, den Rand oder ein Paar wartet, kann trotzdem damit gewinnen.',
      },
    ],
    related: ['nakasuji', 'hikkake', 'urasuji', 'genbutsu'],
  },
  {
    id: 'nakasuji',
    categories: ['other'],
    level: 'useful',
    aliases: ['double suji', 'middle suji'],
    summary: {
      en: 'A 4, 5 or 6 is only [[suji]] if both ends have been thrown.',
      de: 'Eine 4, 5 oder 6 ist nur dann [[suji]], wenn beide Enden abgeworfen sind.',
    },
    points: [
      { en: 'For {5p} that’s {2p} and {8p}.', de: 'Bei {5p} sind das {2p} und {8p}.' },
      {
        en: 'If only {2p} was thrown, {67p} can still wait for {5p}.',
        de: 'Wurde nur {2p} abgeworfen, kann {67p} immer noch auf {5p} warten.',
      },
    ],
    related: ['suji'],
  },
  {
    id: 'hikkake',
    categories: ['other'],
    level: 'advanced',
    topics: ['early-suji-trap', 'late-suji-trap'],
    aliases: ['suji trap', 'suji hikkake', 'bait'],
    summary: {
      en: 'You wait for a tile that looks safe because of [[suji]]. The bait is a tile you threw yourself.',
      de: 'Du wartest auf einen Stein, der durch [[suji]] sicher aussieht. Den Köder hast du selbst abgeworfen.',
    },
    points: [
      {
        en: 'If you throw {5m} from {135m}, {2m} looks safe, but that’s the one you’re waiting for.',
        de: 'Wirfst du aus {135m} die {5m} ab, sieht {2m} sicher aus, aber genau darauf wartest du.',
      },
      {
        en: 'With an early trap, the bait was thrown long before Riichi.',
        de: 'Bei der frühen Falle wurde der Köder schon lange vor Riichi abgeworfen.',
      },
      {
        en: 'With a late trap, the bait is the tile you declare Riichi with. That’s more suspicious.',
        de: 'Bei der späten Falle ist der Köder der Stein, mit dem du Riichi erklärst. Das fällt eher auf.',
      },
    ],
    related: ['suji', 'riichi'],
  },
  {
    id: 'urasuji',
    categories: ['other'],
    level: 'niche',
    aliases: ['ura suji', 'back suji'],
    summary: {
      en: 'The lines next to a tile someone threw early. People say they’re more dangerous.',
      de: 'Die Reihen neben einem Stein, der früh abgeworfen wurde. Sie gelten als gefährlicher.',
    },
    points: [
      {
        en: 'If someone throws {5p} early, watch out for {1p}-{4p} and {6p}-{9p}.',
        de: 'Wirft jemand früh {5p} ab, pass auf {1p}-{4p} und {6p}-{9p} auf.',
      },
      {
        en: 'It’s only a weak hint. [[genbutsu|Safe tiles]] and [[suji]] tell you a lot more.',
        de: 'Das ist nur ein schwacher Hinweis. [[genbutsu|Sichere Steine]] und [[suji]] sagen dir viel mehr.',
      },
    ],
    related: ['suji', 'reading-discards'],
  },
  {
    id: 'tobi',
    categories: ['other'],
    level: 'useful',
    aliases: ['busted', 'bankrupt', 'hakoten', 'dobon'],
    summary: {
      en: 'Someone drops below 0 points, and the match ends right away.',
      de: 'Jemand fällt unter 0 Punkte, und die Partie endet sofort.',
    },
    points: [
      {
        en: 'In this app, exactly 0 is still fine.',
        de: 'Genau 0 ist in dieser App noch in Ordnung.',
      },
      {
        en: 'If you’re low on points, make sure you don’t pay for a big hand.',
        de: 'Hast du nur noch wenige Punkte, pass auf, dass du keine große Hand bezahlst.',
      },
    ],
    related: ['match-result', 'deal-in'],
  },
  {
    id: 'yakitori',
    categories: ['other'],
    level: 'niche',
    aliases: ['grilled chicken', 'bird'],
    summary: {
      en: 'An extra rule some people play with. If you never win a hand in the match, you pay a penalty.',
      de: 'Eine Zusatzregel, mit der manche spielen. Wer in der Partie keine Hand gewinnt, zahlt eine Strafe.',
    },
    points: [{ en: 'This app doesn’t use it.', de: 'In dieser App gibt es sie nicht.' }],
    related: ['match-result'],
  },
  {
    id: 'chance',
    categories: ['other'],
    level: 'useful',
    topics: ['one-chance', 'no-chance'],
    aliases: ['kabe', 'wall reading', 'nochance', 'onechance'],
    summary: {
      en: 'If you can see most copies of a tile, nobody can make many sequences with it any more.',
      de: 'Siehst du fast alle Kopien eines Steins, kann niemand mehr viele Sequenzen damit bilden.',
    },
    points: [
      {
        en: 'No Chance: you can see all four {8p}, so nobody can wait for {9p} with {78p}.',
        de: 'Alle vier {8p} sind sichtbar: Dann kann niemand mit {78p} auf {9p} warten.',
      },
      {
        en: 'One Chance: you can see three of them. It’s unlikely, but it can happen.',
        de: 'Drei davon sind sichtbar: Dann ist es unwahrscheinlich, kann aber passieren.',
      },
      {
        en: 'Someone who’s waiting on a pair can still win.',
        de: 'Wer auf ein Paar wartet, kann trotzdem gewinnen.',
      },
    ],
    related: ['suji', 'defense'],
  },
  {
    id: 'sashikomi',
    categories: ['other'],
    level: 'niche',
    aliases: ['intentional deal-in', 'feed'],
    summary: {
      en: 'You let someone win a cheap hand on purpose so that the round is over.',
      de: 'Du lässt jemanden absichtlich mit einer billigen Hand gewinnen, damit die Runde vorbei ist.',
    },
    points: [
      {
        en: 'That way you stop a bigger hand or keep your lead.',
        de: 'So verhinderst du eine größere Hand oder behältst deine Führung.',
      },
      {
        en: 'You mostly see it in the last hand.',
        de: 'Das siehst du meistens in der letzten Hand.',
      },
    ],
    related: ['deal-in', 'sokkou'],
  },
  {
    id: 'shibori',
    categories: ['other'],
    level: 'niche',
    aliases: ['squeeze', 'withhold'],
    summary: {
      en: 'You keep tiles that someone else wants to call.',
      de: 'Du behältst Steine, die jemand anderes rufen möchte.',
    },
    points: [
      {
        en: 'For example, you keep your dragons when someone has an [[open-hand|open hand]].',
        de: 'Zum Beispiel behältst du deine Drachen, wenn jemand eine [[open-hand|offene Hand]] hat.',
      },
      { en: 'It slows down your own hand.', de: 'Deine eigene Hand wird dadurch langsamer.' },
    ],
    related: ['calling', 'yakuhai', 'defense'],
  },
  {
    id: 'nidouke',
    categories: ['other'],
    level: 'advanced',
    aliases: ['double acceptance', 'same wait twice'],
    summary: {
      en: 'You have two unfinished shapes that need the same tile.',
      de: 'Du hast zwei unfertige Formen, die denselben Stein brauchen.',
    },
    points: [
      { en: '{34m} and {67m} both need {5m}.', de: '{34m} und {67m} brauchen beide {5m}.' },
      {
        en: 'Fewer tiles help you that way, so break up one of these first.',
        de: 'So helfen dir weniger Steine, also löse so etwas zuerst auf.',
      },
    ],
    related: ['taatsu', 'tile-efficiency'],
  },
  {
    id: 'mentanpin',
    categories: ['other'],
    level: 'useful',
    aliases: ['men tan pin', 'riichi tanyao pinfu'],
    summary: {
      en: '[[riichi]], [[tanyao]] and [[pinfu]] together. That’s 3 han from a very normal hand.',
      de: '[[riichi]], [[tanyao]] und [[pinfu]] zusammen. Das sind 3 Han mit einer ganz normalen Hand.',
    },
    points: [
      { en: '{234m}{567m}{345p}{678s}{55s}', de: '{234m}{567m}{345p}{678s}{55s}' },
      {
        en: 'With one dora or Ippatsu you’re close to a Mangan.',
        de: 'Mit einer Dora oder Ippatsu bist du nah am Mangan.',
      },
    ],
    related: ['tanpin-sanshoku', 'tile-efficiency'],
  },
  {
    id: 'tanpin-sanshoku',
    categories: ['other'],
    level: 'advanced',
    aliases: ['tan pin sanshoku', 'tanpin'],
    summary: {
      en: '[[tanyao]], [[pinfu]] and [[sanshoku]] in one hand. If it’s closed, that’s 4 han even without Riichi.',
      de: '[[tanyao]], [[pinfu]] und [[sanshoku]] in einer Hand. Geschlossen sind das 4 Han, auch ohne Riichi.',
    },
    points: [
      { en: '{345m}{345p}{345s}{678p}{22s}', de: '{345m}{345p}{345s}{678p}{22s}' },
      { en: 'With Riichi it’s a Mangan.', de: 'Mit Riichi ist es ein Mangan.' },
    ],
    related: ['mentanpin', 'sanshoku'],
  },
];
