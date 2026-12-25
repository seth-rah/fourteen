import type { DictionaryEntry } from './types';

export const otherEntries: DictionaryEntry[] = [
  {
    id: 'statistics',
    categories: ['other'],
    level: 'advanced',
    aliases: ['stats', 'win rate', 'deal-in rate', 'riichi rate', 'call rate', 'average placement'],
    summary: {
      en: 'The numbers in a player’s profile. These numbers only tell you something after a lot of games.',
      de: 'Die Zahlen in einem Spielerprofil. Aussagekräftig sind sie erst nach vielen Partien.',
    },
    points: [
      {
        en: 'Win rate: how many hands you win. About 1 in 5 is normal.',
        de: 'Siegquote: Anteil der Hände, die du gewinnst. Etwa 1 von 5 ist normal.',
      },
      {
        en: 'Deal-in rate: in how many hands you discard the winning tile for someone else. Lower is better.',
        de: 'Zahlquote: Anteil der Hände, bei denen du den Gewinnstein abwirfst. Weniger ist besser.',
      },
      {
        en: 'Riichi and call rate: how often you declare Riichi or call a tile.',
        de: 'Riichi-Quote und Rufquote: wie oft du Riichi ansagst oder Steine rufst.',
      },
      {
        en: 'Average place: which place you usually finish a match in. This number matters most in the end.',
        de: 'Durchschnittlicher Platz: welchen Platz du in einer Partie im Schnitt belegst. Das ist am Ende der wichtigste Wert.',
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
      en: 'Discard the tile that leaves you the most ways to get closer to [[tenpai]]. Tile efficiency doesn’t tell you how good your wait is, how many points you get or how safe the tile is.',
      de: 'Wirf so ab, dass dir danach möglichst viele Steine auf dem Weg zu [[tenpai]] helfen. Qualität der Wartesteine, Punkte und Sicherheit bleiben dabei unberücksichtigt.',
    },
    points: [
      {
        en: 'Discard single honors first, then single 1s and 9s.',
        de: 'Wirf zuerst einzelne Ehrensteine ab, danach einzelne Endsteine.',
      },
      {
        en: 'Keep blocks that are open on both sides, like {45p}.',
        de: 'Behalte Blöcke, die nach beiden Seiten offen sind, zum Beispiel {45p}.',
      },
      {
        en: 'Break up {12m} or {79s} before {45p}.',
        de: 'Löse eher {12m} oder {79s} auf als {45p}.',
      },
      {
        en: 'You only need five [[blocks|blocks]], so don’t keep a sixth block.',
        de: 'Du brauchst nur fünf [[blocks|Blöcke]]. Einen sechsten solltest du auflösen.',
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
      en: 'Small tricks with certain groups of tiles that are right almost every time.',
      de: 'Kleine Kniffe bei bestimmten Steinkombinationen, die fast immer richtig sind.',
    },
    points: [
      {
        en: '{135p} can wait for {2p} or {4p}, and you can decide later which tile you wait for.',
        de: '{135p} kann auf {2p} oder {4p} warten. Die Entscheidung triffst du erst später.',
      },
      {
        en: '{3334p} waits for {2p}, {4p} and {5p}.',
        de: '{3334p} wartet auf {2p}, {4p} und {5p}.',
      },
      {
        en: 'With {3p} or {6p}, {3456p} becomes a sequence and a pair.',
        de: 'Aus {3456p} wird mit {3p} oder {6p} eine Sequenz und ein Paar.',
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
      en: 'When someone else is faster than you, stop building your hand and discard safe tiles.',
      de: 'Ist ein Gegner schneller als du, wirf nur noch sichere Steine ab, statt weiter an deiner Hand zu bauen.',
    },
    points: [
      {
        en: 'Completely safe: tiles this opponent [[genbutsu|discarded themselves]].',
        de: 'Völlig sicher: Steine, die dieser Gegner [[genbutsu|selbst abgeworfen]] hat.',
      },
      {
        en: 'Fairly safe: [[suji]], [[no-chance]], and honors you’ve already seen three of.',
        de: 'Recht sicher: [[suji]], [[no-chance|Steine ohne freie Nachbarn]] und Ehrensteine, von denen du schon drei siehst.',
      },
      {
        en: 'Dangerous: middle numbers like 4, 5 and 6 that nobody has discarded yet.',
        de: 'Gefährlich: Zahlen aus der Mitte wie 4, 5 und 6, die noch niemand abgeworfen hat.',
      },
      {
        en: 'If someone declares Riichi and you’re still far from [[tenpai]], fold.',
        de: 'Sagt ein Gegner Riichi an, während du noch weit von [[tenpai]] entfernt bist, steige aus.',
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
      en: 'The tiles a player has discarded show you what this player doesn’t need.',
      de: 'Die abgeworfenen Steine einer Person verraten, was sie nicht braucht.',
    },
    points: [
      {
        en: 'Most players discard honors and terminals first.',
        de: 'Die meisten Spieler werfen zuerst Ehrensteine und Endsteine ab.',
      },
      {
        en: 'If a player discards middle numbers like 4, 5 or 6 early, the hand is probably fast or unusual.',
        de: 'Wirft jemand früh Zahlen aus der Mitte wie 4, 5 oder 6 ab, ist die Hand wahrscheinlich schnell oder ungewöhnlich.',
      },
      {
        en: 'If a player hasn’t discarded any tile of one suit, this player could be going for [[honitsu]].',
        de: 'Fehlt unter den Abwürfen einer Person eine Farbe völlig, sammelt sie womöglich für [[honitsu]].',
      },
      {
        en: 'Every tile a player has discarded is [[genbutsu|safe]] against this player.',
        de: 'Jeder Stein, den jemand abgeworfen hat, ist gegen diese Person [[genbutsu|sicher]].',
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
      de: 'Du bist mit geschlossener Hand in [[tenpai]], sagst aber kein [[riichi]] an.',
    },
    points: [
      {
        en: 'Nobody knows that you’re in Tenpai, and you can still fold.',
        de: 'Niemand weiß, dass du in Tenpai bist, und du kannst noch aussteigen.',
      },
      {
        en: 'Dama is a good choice when your hand is already worth a lot.',
        de: 'Dama lohnt sich, wenn deine Hand ohnehin viel wert ist.',
      },
      {
        en: 'Without Riichi, you need another [[yaku]] if you want to Ron.',
        de: 'Ohne Riichi brauchst du für Ron einen anderen [[yaku]].',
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
      en: 'You only discard safe tiles, but you try to keep your hand going. It’s halfway between attacking and folding.',
      de: 'Du wirfst nur sichere Steine ab, entwickelst deine Hand aber trotzdem weiter. Das ist ein Mittelweg zwischen Angreifen und Aussteigen.',
    },
    points: [
      {
        en: 'Your hand gets finished more slowly, but you can still win.',
        de: 'Du kommst langsamer voran, kannst aber noch gewinnen.',
      },
      {
        en: 'When you run out of safe tiles you don’t need, you have to decide between attacking and folding.',
        de: 'Hast du keinen entbehrlichen sicheren Stein mehr, musst du angreifen oder aussteigen.',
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
      de: 'Ein Gegner hat Riichi angesagt oder ist offensichtlich in Tenpai, und du greifst trotzdem an.',
    },
    points: [
      {
        en: 'Pushing back makes sense when you’re close to winning and your hand is worth a lot.',
        de: 'Ein Gegenangriff lohnt sich, wenn du kurz vor dem Sieg stehst und deine Hand viel wert ist.',
      },
      {
        en: 'Pushing back pays off more often when you’re the dealer.',
        de: 'Als Geber lohnt sich ein Gegenangriff öfter.',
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
      en: 'You could win, but you don’t take the win, for example because you want a bigger hand.',
      de: 'Du könntest gewinnen, verzichtest aber darauf, zum Beispiel für eine wertvollere Hand.',
    },
    points: [
      {
        en: 'You’re [[furiten]] until your next discard.',
        de: 'Du bist bis zu deinem nächsten Abwurf [[furiten]].',
      },
      {
        en: 'After Riichi, you stay Furiten for the rest of the hand.',
        de: 'Nach Riichi bleibst du bis zum Ende der Hand Furiten.',
      },
      {
        en: 'Passing on a win can make sense at the end of a match, if the points from this win wouldn’t get you a better place.',
        de: 'Am Ende einer Partie kann es sinnvoll sein, einen Sieg auszulassen, wenn du mit seinen Punkten keinen besseren Platz erreichst.',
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
      en: 'In one hand, each player gets up to about 18 turns. What you should do changes along the way.',
      de: 'Eine Hand dauert bis zu 18 Züge pro Person. In jeder Phase ist etwas anderes wichtig.',
    },
    points: [
      {
        en: 'Early, turns 1–6: build your hand and discard single honors.',
        de: 'Früh, Züge 1–6: Baue deine Hand auf und wirf einzelne Ehrensteine ab.',
      },
      {
        en: 'Middle, turns 7–12: someone may declare Riichi soon, so keep a safe tile.',
        de: 'Mitte, Züge 7–12: Mit einem Riichi ist nun zu rechnen. Behalte einen sicheren Stein.',
      },
      {
        en: 'Late, turns 13–18: win, get to Tenpai or fold.',
        de: 'Spät, Züge 13–18: Gewinne, erreiche Tenpai oder steige aus.',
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
      en: 'Tsumogiri means discarding the tile you just drew. Tedashi means discarding a tile from your hand.',
      de: 'Bei Tsumogiri wird der gerade gezogene Stein abgeworfen. Bei Tedashi stammt der Abwurf aus der Hand.',
    },
    points: [
      {
        en: 'If a player does Tedashi, their hand has just improved or changed.',
        de: 'Tedashi zeigt, dass sich die Hand gerade verbessert oder verändert hat.',
      },
      {
        en: 'Someone who does Tsumogiri many times in a row may be in [[tenpai]].',
        de: 'Mehrere Tsumogiri nacheinander können auf [[tenpai]] hindeuten.',
      },
      {
        en: 'In this app, Tsumogiri tiles are slightly darker.',
        de: 'Diese App zeigt Tsumogiri-Steine etwas dunkler an.',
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
      en: 'You discard the same tile that someone else just discarded and nobody won with.',
      de: 'Du wirfst den gleichen Stein ab, den gerade jemand abgeworfen hat, ohne dass ein Gegner damit gewonnen hat.',
    },
    points: [
      {
        en: 'A player who could have won with the first tile but didn’t can’t Ron yours either until their next discard.',
        de: 'Wer mit dem ersten Stein hätte gewinnen können, aber verzichtet hat, darf bis zum eigenen nächsten Abwurf auch mit deinem nicht durch Ron gewinnen.',
      },
      {
        en: 'Awaseuchi also works against players who didn’t declare Riichi.',
        de: 'Awaseuchi schützt auch gegen Gegner, die kein Riichi angesagt haben.',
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
      en: 'You give up on your hand completely and only discard the safest tiles.',
      de: 'Du gibst deine Hand auf und wirfst nur noch die sichersten Steine ab.',
    },
    points: [
      {
        en: 'Start with [[genbutsu|safe tiles]], then use [[no-chance]] and [[suji]].',
        de: 'Beginne mit [[genbutsu|sicheren Steinen]]. Danach kommen [[no-chance|Steine ohne freie Nachbarn]] und [[suji]].',
      },
      {
        en: 'It’s fine to break up finished groups to get safe tiles.',
        de: 'Für sichere Steine darfst du auch vollständige Gruppen auflösen.',
      },
      {
        en: 'Decide early if you want to fold. If you wait too long, you may have no safe tiles left.',
        de: 'Entscheide früh, ob du aussteigst. Später fehlen dir möglicherweise sichere Steine.',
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
      en: 'You discard any tile, no matter how dangerous it is, and never fold.',
      de: 'Du wirfst auch gefährliche Steine ab und steigst nicht aus.',
    },
    points: [
      {
        en: 'Zentsuppa is right if your hand is worth a lot and you’re waiting for many tiles.',
        de: 'Zentsuppa ist richtig, wenn deine Hand wertvoll ist und du auf viele Steine wartest.',
      },
      {
        en: 'If you never fold in any hand, you’ll lose a lot of points.',
        de: 'Wer in keiner Hand aussteigt, verliert auf Dauer viele Punkte.',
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
      de: 'Du gewinnst schnell mit einer Hand, die wenige Punkte bringt, meist durch Rufen.',
    },
    points: [
      {
        en: 'A quick win can protect your lead or to end someone’s turn as dealer.',
        de: 'Mit einem schnellen Sieg sicherst du eine Führung oder löst einen Gegner als Geber ab.',
      },
      {
        en: 'Good yaku for a quick win are [[yakuhai]] or [[tanyao]] with an [[open-hand|open hand]].',
        de: 'Gute Yaku für einen schnellen Sieg sind [[yakuhai]] oder [[tanyao]] mit [[open-hand|offener Hand]].',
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
      en: 'Tiles a player has already discarded. Because of [[furiten]], this player can never Ron these tiles.',
      de: 'Steine, die ein Gegner bereits abgeworfen hat. Wegen [[furiten]] kann er mit ihnen nie durch Ron gewinnen.',
    },
    points: [
      {
        en: 'These tiles are only safe against the player who discarded them.',
        de: 'Sicher sind diese Steine nur gegen den Gegner, der sie abgeworfen hat.',
      },
      {
        en: 'After a player declares Riichi, every tile this player doesn’t win with is safe against them too.',
        de: 'Hat ein Gegner Riichi angesagt, ist gegen ihn auch jeder Stein sicher, mit dem er danach nicht gewinnt.',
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
      en: 'If a player discarded {4p}, they can’t Ron {1p} or {7p} with a two-sided wait.',
      de: 'Hat ein Gegner {4p} abgeworfen und wartet er beidseitig, kann er mit {1p} oder {7p} nicht durch Ron gewinnen.',
    },
    points: [
      {
        en: 'These numbers belong together: 1-4-7, 2-5-8 and 3-6-9.',
        de: 'Diese Zahlen gehören zusammen: 1-4-7, 2-5-8 und 3-6-9.',
      },
      {
        en: 'The reason: {23p} waits for {1p} and {4p}. A player who has discarded {4p} would be [[furiten]] with this wait.',
        de: 'Der Grund: {23p} wartet auf {1p} und {4p}. Wer {4p} abgeworfen hat, wäre mit dieser Wartestellung [[furiten]].',
      },
      {
        en: 'Suji tiles aren’t completely safe. A player who waits for a gap, at the edge or for the pair can still win with them.',
        de: 'Suji-Steine sind nicht völlig sicher: Wer auf eine Lücke, am Rand oder auf ein Paar wartet, kann mit ihnen trotzdem gewinnen.',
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
      en: 'A 4, 5 or 6 is only [[suji]] if both numbers that belong to it have been discarded.',
      de: 'Eine 4, 5 oder 6 ist nur dann [[suji]], wenn beide zugehörigen Zahlen abgeworfen wurden.',
    },
    points: [
      {
        en: 'For {5p}, these two numbers are {2p} and {8p}.',
        de: 'Bei {5p} sind die beiden zugehörigen Zahlen {2p} und {8p}.',
      },
      {
        en: 'If only {2p} was discarded, {67p} can still wait for {5p}.',
        de: 'Wurde nur {2p} abgeworfen, kann {67p} weiterhin auf {5p} warten.',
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
      en: 'You wait for a tile that looks safe because of [[suji]]. The bait is a tile you discarded yourself.',
      de: 'Du wartest auf einen Stein, der wegen [[suji]] sicher wirkt. Den Köder dafür hast du selbst abgeworfen.',
    },
    points: [
      {
        en: 'If you discard {5m} from {135m}, {2m} looks safe, but {2m} is exactly the tile you’re waiting for.',
        de: 'Wirfst du aus {135m} den {5m} ab, wirkt {2m} sicher. Genau auf {2m} wartest du aber.',
      },
      {
        en: 'With an early trap, the bait was discarded long before Riichi.',
        de: 'Bei der frühen Falle wurde der Köder lange vor Riichi abgeworfen.',
      },
      {
        en: 'With a late trap, the bait is the tile you declare Riichi with. The late trap is easier to spot.',
        de: 'Bei der späten Falle ist der Köder der Stein, mit dem du Riichi ansagst. Die späte Falle ist auffälliger.',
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
      en: 'The [[suji]] pairs right next to a tile that someone discarded early. Many players think these tiles are more dangerous.',
      de: 'Die [[suji|Suji]]-Paare direkt neben einem früh abgeworfenen Stein. Viele Spieler halten diese Steine für gefährlicher.',
    },
    points: [
      {
        en: 'If someone discards {5p} early, watch out for {1p}-{4p} and {6p}-{9p}.',
        de: 'Nach einem frühen Abwurf von {5p} gelten als gefährlicher: {1p} und {4p} sowie {6p} und {9p}.',
      },
      {
        en: 'Urasuji is only a weak hint. [[genbutsu|Safe tiles]] and [[suji]] tell you a lot more.',
        de: 'Urasuji ist nur ein schwacher Hinweis. [[genbutsu|Sichere Steine]] und [[suji]] sind deutlich verlässlicher.',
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
        en: 'In this app, the match goes on if someone has exactly 0 points.',
        de: 'Genau 0 Punkte beenden die Partie in dieser App noch nicht.',
      },
      {
        en: 'If you’re low on points, be extra careful not to discard the winning tile for a big hand.',
        de: 'Mit wenigen Punkten solltest du besonders darauf achten, keinen Stein für eine wertvolle Hand abzuwerfen.',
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
      de: 'Eine Zusatzregel, die manche Gruppen verwenden. Wer in der Partie keine Hand gewinnt, zahlt eine Strafe.',
    },
    points: [{ en: 'This app doesn’t use Yakitori.', de: 'Diese App verwendet Yakitori nicht.' }],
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
      de: 'Sind fast alle Exemplare eines Steins sichtbar, sind Sequenzen mit ihm kaum noch möglich.',
    },
    points: [
      {
        en: 'No Chance: you can see all four {8p}, so nobody can wait for {9p} with {78p}.',
        de: 'Alle vier {8p} sind sichtbar: Niemand kann mit {78p} auf {9p} warten.',
      },
      {
        en: 'One Chance: you can see three {8p}. A wait with {78p} is unlikely, but it can happen.',
        de: 'Drei {8p} sind sichtbar: Eine Wartestellung mit {78p} ist unwahrscheinlich, aber nicht ausgeschlossen.',
      },
      {
        en: 'A player who only needs the second tile of a pair can still win with {9p}.',
        de: 'Wer auf ein Paar wartet, kann mit {9p} trotzdem gewinnen.',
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
      en: 'You let someone win a cheap hand on purpose so that the hand is over.',
      de: 'Du lässt einen Gegner absichtlich mit wenigen Punkten gewinnen, damit die Hand endet.',
    },
    points: [
      {
        en: 'With Sashikomi you stop a bigger hand or keep your lead.',
        de: 'Mit Sashikomi verhinderst du eine größere Hand oder behältst deine Führung.',
      },
      {
        en: 'Players mostly use Sashikomi in the last hand of a match.',
        de: 'Üblich ist Sashikomi vor allem in der letzten Hand einer Partie.',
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
        de: 'Zum Beispiel behältst du einzelne Drachen, wenn ein Gegner eine [[open-hand|offene Hand]] hat.',
      },
      {
        en: 'Holding tiles back slows down your own hand.',
        de: 'Weil du diese Steine behältst, kommt deine eigene Hand langsamer voran.',
      },
    ],
    related: ['calling', 'yakuhai', 'defense'],
  },
  {
    id: 'nidouke',
    categories: ['other'],
    level: 'advanced',
    aliases: ['double acceptance', 'same wait twice'],
    summary: {
      en: 'Two of your unfinished blocks need the same tile.',
      de: 'Zwei deiner unfertigen Blöcke brauchen denselben Stein.',
    },
    points: [
      { en: '{34m} and {67m} both need {5m}.', de: '{34m} und {67m} brauchen beide {5m}.' },
      {
        en: 'With two such blocks, fewer tiles help you overall, so break up one of these two blocks first.',
        de: 'Mit zwei solchen Blöcken helfen dir insgesamt weniger Steine. Löse einen der beiden Blöcke zuerst auf.',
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
      de: '[[riichi]], [[tanyao]] und [[pinfu]] zusammen. Das ergibt 3 Han mit einer ganz gewöhnlichen Hand.',
    },
    points: [
      {
        en: 'Example: {234m}{567m}{345p}{678s}{55s}',
        de: 'Beispiel: {234m}{567m}{345p}{678s}{55s}',
      },
      {
        en: 'With one dora or Ippatsu you’re close to a Mangan.',
        de: 'Mit einer Dora oder Ippatsu fehlt nicht mehr viel zum Mangan.',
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
      de: '[[tanyao]], [[pinfu]] und [[sanshoku]] in einer Hand. Mit geschlossener Hand sind das 4 Han, auch ohne Riichi.',
    },
    points: [
      {
        en: 'Example: {345m}{345p}{345s}{678p}{22s}',
        de: 'Beispiel: {345m}{345p}{345s}{678p}{22s}',
      },
      {
        en: 'If you also declare Riichi, the hand has 5 han, which is a Mangan.',
        de: 'Sagst du außerdem Riichi an, hat die Hand 5 Han und ist ein Mangan.',
      },
    ],
    related: ['mentanpin', 'sanshoku'],
  },
];
