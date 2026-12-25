import type { DictionaryEntry } from './types';

export const otherEntries: DictionaryEntry[] = [
  {
    id: 'statistics',
    categories: ['other'],
    level: 'advanced',
    aliases: ['stats', 'win rate', 'deal-in rate', 'riichi rate', 'call rate', 'average placement'],
    summary: {
      en: 'The numbers in a player’s profile. They only tell you something after a lot of games.',
      de: 'Die Zahlen in einem Spielerprofil. Aussagekräftig sind sie erst nach vielen Partien.',
    },
    points: [
      {
        en: 'Win rate: how many hands you win. About 1 in 5 is normal.',
        de: 'Siegquote: Anteil der Hände, die du gewinnst. Etwa 1 von 5 ist normal.',
      },
      {
        en: 'Deal-in rate: how many hands you pay for. Lower is better.',
        de: 'Zahlquote: Anteil der Hände, bei denen du den Gewinnstein abwirfst. Weniger ist besser.',
      },
      {
        en: 'Riichi and call rate: how often you do either one.',
        de: 'Riichi-Quote und Rufquote: wie oft du Riichi ansagst oder Steine rufst.',
      },
      {
        en: 'Average place: the one that matters most in the end.',
        de: 'Durchschnittlicher Platz: am Ende der wichtigste Wert.',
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
      de: 'Wirf so ab, dass dir danach möglichst viele Steine auf dem Weg zu [[tenpai]] helfen. Qualität der Wartesteine, Punkte und Sicherheit bleiben dabei unberücksichtigt.',
    },
    points: [
      {
        en: 'Throw single honors first, then single 1s and 9s.',
        de: 'Wirf zuerst einzelne Ehrensteine ab, danach einzelne Endsteine.',
      },
      {
        en: 'Keep tiles that are open on both sides, like {45p}.',
        de: 'Behalte Blöcke, die nach beiden Seiten offen sind, zum Beispiel {45p}.',
      },
      {
        en: 'Break up {12m} or {79s} before {45p}.',
        de: 'Löse eher {12m} oder {79s} auf als {45p}.',
      },
      {
        en: 'You only need five [[blocks|blocks]], so don’t keep a sixth.',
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
      en: 'Small moves that are right almost every time.',
      de: 'Kleine Kniffe, die fast immer richtig sind.',
    },
    points: [
      {
        en: '{135p} can wait for {2p} or {4p}, and you can decide later which one.',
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
      en: 'When someone else is faster than you, stop building your hand and throw safe tiles.',
      de: 'Ist ein Gegner schneller als du, wirf nur noch sichere Steine ab, statt weiter an deiner Hand zu bauen.',
    },
    points: [
      {
        en: 'Completely safe: tiles that player [[genbutsu|threw themselves]].',
        de: 'Völlig sicher: Steine, die dieser Gegner [[genbutsu|selbst abgeworfen]] hat.',
      },
      {
        en: 'Fairly safe: [[suji]], [[no-chance]], and honors you’ve already seen three of.',
        de: 'Recht sicher: [[suji]], [[no-chance|Steine ohne freie Nachbarn]] und Ehrensteine, von denen du schon drei siehst.',
      },
      {
        en: 'Dangerous: middle tiles nobody has thrown yet.',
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
      en: 'The tiles in front of a player show you what they don’t need.',
      de: 'Die abgeworfenen Steine einer Person verraten, was sie nicht braucht.',
    },
    points: [
      {
        en: 'Most players throw honors and terminals first.',
        de: 'Die meisten werfen zuerst Ehrensteine und Endsteine ab.',
      },
      {
        en: 'If they throw middle tiles early, the hand is probably fast or unusual.',
        de: 'Wirft jemand früh Zahlen aus der Mitte wie 4, 5 oder 6 ab, ist die Hand wahrscheinlich schnell oder ungewöhnlich.',
      },
      {
        en: 'If one suit is missing completely, it could be [[honitsu]].',
        de: 'Fehlt unter den Abwürfen eine Farbe völlig, könnte es [[honitsu]] sein.',
      },
      {
        en: 'Anything they threw is [[genbutsu|safe]] against them.',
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
        en: 'Nobody knows about it, and you can still fold.',
        de: 'Niemand weiß davon, und du kannst noch aussteigen.',
      },
      {
        en: 'It’s good when your hand is already worth a lot.',
        de: 'Das lohnt sich, wenn deine Hand ohnehin viel wert ist.',
      },
      {
        en: 'You need another [[yaku]] if you want to Ron.',
        de: 'Für Ron brauchst du dann einen anderen [[yaku]].',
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
      de: 'Du wirfst nur sichere Steine ab, entwickelst deine Hand aber trotzdem weiter. Das ist ein Mittelweg zwischen Angreifen und Aussteigen.',
    },
    points: [
      {
        en: 'You get slower, but you can still win.',
        de: 'Du kommst langsamer voran, kannst aber noch gewinnen.',
      },
      {
        en: 'When you run out of safe tiles you don’t need, you have to decide if you attack or fold.',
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
        en: 'It makes sense when you’re close to winning and your hand is worth a lot.',
        de: 'Das lohnt sich, wenn du kurz vor dem Sieg stehst und deine Hand viel wert ist.',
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
      de: 'Du könntest gewinnen, verzichtest aber darauf, zum Beispiel für eine wertvollere Hand.',
    },
    points: [
      {
        en: 'You’re [[furiten]] until your next discard.',
        de: 'Du bist bis zu deinem nächsten Abwurf [[furiten]].',
      },
      {
        en: 'After Riichi it lasts for the rest of the hand.',
        de: 'Nach Riichi gilt das bis zum Ende der Hand.',
      },
      {
        en: 'It can make sense at the end of a match, if the points wouldn’t be enough.',
        de: 'Am Ende einer Partie kann das sinnvoll sein, wenn die Punkte sonst nicht ausreichen.',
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
      de: 'Eine Hand dauert bis zu 18 Züge pro Person. In jeder Phase ist etwas anderes wichtig.',
    },
    points: [
      {
        en: 'Early, turns 1–6: build your hand and throw single honors.',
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
      en: 'Tsumogiri means throwing the tile you just drew. Tedashi means throwing one from your hand.',
      de: 'Bei Tsumogiri wird der gerade gezogene Stein abgeworfen. Bei Tedashi stammt der Abwurf aus der Hand.',
    },
    points: [
      {
        en: 'After Tedashi, the hand has just improved or changed.',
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
      en: 'You throw the same tile someone else just threw without anything happening.',
      de: 'Du wirfst den gleichen Stein ab, den gerade jemand abgeworfen hat, ohne dass ein Gegner damit gewonnen hat.',
    },
    points: [
      {
        en: 'Nobody took it, so nobody can Ron it before their next discard.',
        de: 'Wer den Stein nicht genommen hat, kann bis zum eigenen nächsten Abwurf auch mit deinem nicht durch Ron gewinnen.',
      },
      {
        en: 'It also works against players who didn’t declare Riichi.',
        de: 'Das schützt auch gegen Gegner, die kein Riichi angesagt haben.',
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
      de: 'Du gibst deine Hand auf und wirfst nur noch die sichersten Steine ab.',
    },
    points: [
      {
        en: 'Start with [[genbutsu|safe tiles]], then use [[no-chance]] and [[suji]].',
        de: 'Beginne mit [[genbutsu|sicheren Steinen]]. Danach kommen [[no-chance|Steine ohne freie Nachbarn]] und [[suji]].',
      },
      {
        en: 'It’s fine to break up finished groups.',
        de: 'Auch vollständige Gruppen darfst du dafür auflösen.',
      },
      {
        en: 'Decide early. If you wait too long, you may have no safe tiles left.',
        de: 'Entscheide dich früh. Später fehlen dir möglicherweise sichere Steine.',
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
      de: 'Du wirfst auch gefährliche Steine ab und steigst nicht aus.',
    },
    points: [
      {
        en: 'That’s right if you have a big hand and a good wait.',
        de: 'Das ist richtig, wenn deine Hand wertvoll ist und du gute Wartesteine hast.',
      },
      {
        en: 'Doing it all the time will cost you a lot of points.',
        de: 'Auf Dauer kostet das viele Punkte.',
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
        en: 'You can use it to protect a lead or to end someone’s turn as dealer.',
        de: 'Damit sicherst du eine Führung oder löst einen Gegner als Geber ab.',
      },
      {
        en: 'People usually do it with [[yakuhai]] or an [[open-hand|open]] [[tanyao]].',
        de: 'Üblich sind dafür [[yakuhai]] oder [[tanyao]] mit [[open-hand|offener Hand]].',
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
      de: 'Steine, die ein Gegner bereits abgeworfen hat. Wegen [[furiten]] kann er mit ihnen nie durch Ron gewinnen.',
    },
    points: [
      {
        en: 'They’re only safe against that one player.',
        de: 'Sicher sind sie nur gegen diesen einen Gegner.',
      },
      {
        en: 'After someone declares Riichi, every tile they let pass is safe too.',
        de: 'Hat er Riichi angesagt, ist auch jeder Stein sicher, den er danach durchlässt.',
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
      de: 'Hat ein Gegner {4p} abgeworfen und wartet er beidseitig, kann er mit {1p} oder {7p} nicht durch Ron gewinnen.',
    },
    points: [
      {
        en: 'These numbers belong together: 1-4-7, 2-5-8 and 3-6-9.',
        de: 'Diese Zahlen gehören zusammen: 1-4-7, 2-5-8 und 3-6-9.',
      },
      {
        en: 'That’s because {23p} waits for both {1p} and {4p}, which would be [[furiten]].',
        de: 'Der Grund: {23p} wartet auf {1p} und {4p}. Nach dem Abwurf von {4p} wäre das [[furiten]].',
      },
      {
        en: 'It can still hit if they’re waiting for the middle, the edge or a pair.',
        de: 'Wer auf eine Lücke, am Rand oder auf ein Paar wartet, kann mit diesen Steinen trotzdem gewinnen.',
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
      de: 'Eine 4, 5 oder 6 ist nur dann [[suji]], wenn beide zugehörigen Zahlen abgeworfen wurden.',
    },
    points: [
      { en: 'For {5p} that’s {2p} and {8p}.', de: 'Bei {5p} sind das {2p} und {8p}.' },
      {
        en: 'If only {2p} was thrown, {67p} can still wait for {5p}.',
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
      en: 'You wait for a tile that looks safe because of [[suji]]. The bait is a tile you threw yourself.',
      de: 'Du wartest auf einen Stein, der wegen [[suji]] sicher wirkt. Den Köder dafür hast du selbst abgeworfen.',
    },
    points: [
      {
        en: 'If you throw {5m} from {135m}, {2m} looks safe, but that’s the one you’re waiting for.',
        de: 'Wirfst du aus {135m} den {5m} ab, wirkt {2m} sicher. Genau darauf wartest du.',
      },
      {
        en: 'With an early trap, the bait was thrown long before Riichi.',
        de: 'Bei der frühen Falle wurde der Köder lange vor Riichi abgeworfen.',
      },
      {
        en: 'With a late trap, the bait is the tile you declare Riichi with. That’s more suspicious.',
        de: 'Bei der späten Falle ist der Köder der Stein, mit dem du Riichi ansagst. Das ist auffälliger.',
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
      de: 'Die Suji-Paare direkt neben einem früh abgeworfenen Stein. Sie gelten als gefährlicher.',
    },
    points: [
      {
        en: 'If someone throws {5p} early, watch out for {1p}-{4p} and {6p}-{9p}.',
        de: 'Nach einem frühen Abwurf von {5p} gilt das für {1p} und {4p} sowie für {6p} und {9p}.',
      },
      {
        en: 'It’s only a weak hint. [[genbutsu|Safe tiles]] and [[suji]] tell you a lot more.',
        de: 'Der Hinweis ist schwach. [[genbutsu|Sichere Steine]] und [[suji]] sind deutlich verlässlicher.',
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
        de: 'Genau 0 Punkte beenden die Partie in dieser App noch nicht.',
      },
      {
        en: 'If you’re low on points, make sure you don’t pay for a big hand.',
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
    points: [{ en: 'This app doesn’t use it.', de: 'Diese App verwendet sie nicht.' }],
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
        en: 'One Chance: you can see three of them. It’s unlikely, but it can happen.',
        de: 'Drei davon sind sichtbar: Das ist unwahrscheinlich, aber nicht ausgeschlossen.',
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
      de: 'Du lässt einen Gegner absichtlich mit wenigen Punkten gewinnen, damit die Hand endet.',
    },
    points: [
      {
        en: 'That way you stop a bigger hand or keep your lead.',
        de: 'So verhinderst du eine größere Hand oder behältst deine Führung.',
      },
      {
        en: 'You mostly see it in the last hand.',
        de: 'Üblich ist das vor allem in der letzten Hand.',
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
        de: 'Ein Beispiel sind einzelne Drachen, wenn ein Gegner eine [[open-hand|offene Hand]] hat.',
      },
      {
        en: 'It slows down your own hand.',
        de: 'Deine eigene Hand kommt dadurch langsamer voran.',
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
      en: 'You have two unfinished shapes that need the same tile.',
      de: 'Zwei deiner unfertigen Blöcke brauchen denselben Stein.',
    },
    points: [
      { en: '{34m} and {67m} both need {5m}.', de: '{34m} und {67m} brauchen beide {5m}.' },
      {
        en: 'Fewer tiles help you that way, so break up one of these first.',
        de: 'Dadurch helfen dir insgesamt weniger Steine. Löse einen solchen Block zuerst auf.',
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
      { en: '{234m}{567m}{345p}{678s}{55s}', de: '{234m}{567m}{345p}{678s}{55s}' },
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
      { en: '{345m}{345p}{345s}{678p}{22s}', de: '{345m}{345p}{345s}{678p}{22s}' },
      { en: 'With Riichi it’s a Mangan.', de: 'Mit Riichi wird daraus ein Mangan.' },
    ],
    related: ['mentanpin', 'sanshoku'],
  },
];
