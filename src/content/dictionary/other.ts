import type { DictionaryEntry } from './types';

export const otherEntries: DictionaryEntry[] = [
  {
    id: 'statistics',
    categories: ['other'],
    level: 'advanced',
    aliases: ['stats', 'win rate', 'deal-in rate', 'riichi rate', 'call rate', 'average placement'],
    summary: {
      en: 'The numbers in a player profile. They show a style, not a single lucky game.',
      de: 'Die Zahlen in einem Spielprofil. Sie zeigen einen Stil, nicht eine einzelne glückliche Partie.',
    },
    points: [
      {
        en: 'Win rate: hands won. About 1 in 5 is normal.',
        de: 'Win Rate: gewonnene Hände. Etwa 1 von 5 ist normal.',
      },
      {
        en: 'Deal-in rate: hands you paid for. Lower is better.',
        de: 'Deal-in Rate: Hände, für die du gezahlt hast. Weniger ist besser.',
      },
      {
        en: 'Riichi and call rate: how you attack.',
        de: 'Riichi und Call Rate: wie du angreifst.',
      },
      {
        en: 'Average place: what counts in the end.',
        de: 'Durchschnittlicher Platz: was am Ende zählt.',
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
      en: 'Discard the tile that leaves the most draws towards [[tenpai]]. Waits, value and safety do not count here.',
      de: 'Wirf den Stein ab, nach dem dich die meisten Steine näher an [[tenpai]] bringen. Waits, Wert und Sicherheit zählen dabei nicht.',
    },
    points: [
      {
        en: 'Lone honors go first, then lone 1s and 9s.',
        de: 'Zuerst einzelne Honors, dann einzelne 1en und 9en.',
      },
      { en: 'Keep two-sided shapes such as {45p}.', de: 'Behalte beidseitige Formen wie {45p}.' },
      { en: 'Break {12m} or {79s} before {45p}.', de: 'Löse {12m} oder {79s} vor {45p} auf.' },
      {
        en: 'Aim for five [[blocks|blocks]], not six.',
        de: 'Ziel sind fünf [[blocks|Blöcke]], nicht sechs.',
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
      en: 'Small standard moves that are right nearly every time.',
      de: 'Kleine Standardzüge, die fast immer richtig sind.',
    },
    points: [
      {
        en: '{135p} waits for {2p} or {4p}: good until the last moment.',
        de: '{135p} wartet auf {2p} oder {4p}: lange gut.',
      },
      {
        en: '{3334p} waits for {2p}, {4p} and {5p}.',
        de: '{3334p} wartet auf {2p}, {4p} und {5p}.',
      },
      {
        en: '{3456p} finishes a pair with {3p} or {6p}.',
        de: '{3456p} wird mit {3p} oder {6p} zum Paar.',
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
      en: 'When someone else is ahead, stop building and discard safe tiles.',
      de: 'Ist jemand anderes schneller, hör auf zu bauen und wirf sichere Steine ab.',
    },
    points: [
      { en: 'Completely safe: [[genbutsu]].', de: 'Ganz sicher: [[genbutsu]].' },
      {
        en: 'Quite safe: [[suji]], [[no-chance]], honors seen three times.',
        de: 'Ziemlich sicher: [[suji]], [[no-chance]], dreimal sichtbare Honors.',
      },
      {
        en: 'Dangerous: middle tiles nobody has discarded.',
        de: 'Gefährlich: mittlere Steine, die niemand abgelegt hat.',
      },
      {
        en: 'Far from [[tenpai]] against Riichi? Fold.',
        de: 'Weit weg von [[tenpai]] gegen Riichi? Folde.',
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
      en: 'The discards in front of a player tell you what they do not need.',
      de: 'Die Discards vor einer Person verraten, was sie nicht braucht.',
    },
    points: [
      {
        en: 'Normal start: honors and terminals first.',
        de: 'Normaler Anfang: zuerst Honors und Terminals.',
      },
      {
        en: 'Middle tiles early: a fast or unusual hand.',
        de: 'Früh mittlere Steine: eine schnelle oder besondere Hand.',
      },
      {
        en: 'One suit is missing completely: maybe [[honitsu]].',
        de: 'Eine Farbe fehlt ganz: vielleicht [[honitsu]].',
      },
      {
        en: 'Whatever lies there is safe against them: [[genbutsu]].',
        de: 'Was dort liegt, ist gegen sie sicher: [[genbutsu]].',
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
      en: 'Being in [[tenpai]] with a closed hand and not declaring [[riichi]].',
      de: 'Mit geschlossener Hand in [[tenpai]] sein, ohne [[riichi]] zu erklären.',
    },
    points: [
      {
        en: 'Nobody is warned, and you can still fold.',
        de: 'Niemand ist gewarnt, und du kannst noch folden.',
      },
      {
        en: 'Good when the hand is already valuable.',
        de: 'Gut, wenn die Hand schon wertvoll ist.',
      },
      {
        en: 'You need another [[yaku]] to Ron.',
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
      en: 'Discarding safe tiles while keeping the hand alive. A middle way between attack and fold.',
      de: 'Sichere Steine abwerfen und die Hand trotzdem am Leben halten. Ein Mittelweg zwischen Angriff und Folden.',
    },
    points: [
      {
        en: 'You get slower, but you do not give up.',
        de: 'Du wirst langsamer, gibst aber nicht auf.',
      },
      {
        en: 'If no safe and useful tile is left, decide: push or fold.',
        de: 'Gibt es keinen sicheren und nützlichen Stein mehr, entscheide dich.',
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
      en: 'Attacking back when someone has declared Riichi or is clearly in Tenpai.',
      de: 'Zurück angreifen, wenn jemand Riichi erklärt hat oder klar in Tenpai ist.',
    },
    points: [
      {
        en: 'Makes sense when you are close and your hand is valuable.',
        de: 'Sinnvoll, wenn du nah dran bist und deine Hand wertvoll ist.',
      },
      { en: 'As dealer it pays off more often.', de: 'Als Dealer lohnt es sich öfter.' },
    ],
    related: ['zentsuppa', 'betaori', 'riichi'],
  },
  {
    id: 'minogashi',
    categories: ['other'],
    level: 'advanced',
    aliases: ['skip a win', 'pass a ron'],
    summary: {
      en: 'Not taking a win you could have, for example to get a bigger one.',
      de: 'Einen möglichen Sieg auslassen, zum Beispiel für einen größeren.',
    },
    points: [
      {
        en: 'You are [[furiten]] until your next discard.',
        de: 'Du bist bis zu deinem nächsten Discard [[furiten]].',
      },
      { en: 'After Riichi: for the rest of the hand.', de: 'Nach Riichi: für den Rest der Hand.' },
      {
        en: 'Sensible at the end of a match if the points would not be enough.',
        de: 'Sinnvoll am Ende einer Partie, wenn die Punkte nicht reichen würden.',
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
      en: 'A hand lasts up to about 18 turns each. What is right changes on the way.',
      de: 'Eine Hand dauert bis zu etwa 18 Züge pro Person. Was richtig ist, ändert sich dabei.',
    },
    points: [
      {
        en: 'Early, turns 1–6: build, discard lone honors.',
        de: 'Early, Züge 1–6: bauen, einzelne Honors abwerfen.',
      },
      {
        en: 'Middle, turns 7–12: expect Riichi, keep a safe tile.',
        de: 'Middle, Züge 7–12: Rechne mit Riichi, behalte einen sicheren Stein.',
      },
      {
        en: 'Late, turns 13–18: win, reach Tenpai or fold.',
        de: 'Late, Züge 13–18: gewinnen, Tenpai erreichen oder folden.',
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
      en: 'Tsumogiri: discarding the tile just drawn. Tedashi: discarding one from the hand.',
      de: 'Tsumogiri: den gerade gezogenen Stein abwerfen. Tedashi: einen aus der Hand abwerfen.',
    },
    points: [
      {
        en: 'Tedashi means the hand just improved or changed.',
        de: 'Tedashi heißt: Die Hand wurde gerade besser oder anders.',
      },
      {
        en: 'Many Tsumogiri in a row can mean [[tenpai]].',
        de: 'Viele Tsumogiri in Folge können [[tenpai]] bedeuten.',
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
      en: 'Discarding the same tile someone has just safely discarded.',
      de: 'Denselben Stein abwerfen, der gerade sicher durchgegangen ist.',
    },
    points: [
      {
        en: 'Nobody took it, so nobody can Ron it until they discard again.',
        de: 'Niemand hat ihn genommen, also kann bis zum nächsten eigenen Discard niemand darauf Ron machen.',
      },
      {
        en: 'Useful against players who are not in Riichi too.',
        de: 'Hilft auch gegen Personen ohne Riichi.',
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
      en: 'Giving up the hand completely and discarding only the safest tiles.',
      de: 'Die Hand ganz aufgeben und nur noch die sichersten Steine abwerfen.',
    },
    points: [
      {
        en: 'Order: [[genbutsu]], then [[no-chance]] and [[suji]].',
        de: 'Reihenfolge: [[genbutsu]], dann [[no-chance]] und [[suji]].',
      },
      {
        en: 'Breaking up finished groups is fine.',
        de: 'Fertige Gruppen aufzulösen ist in Ordnung.',
      },
      {
        en: 'Decide early. Half a fold is the worst of both.',
        de: 'Entscheide dich früh. Halb gefoldet ist am schlechtesten.',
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
      en: 'Pushing every tile, however dangerous. No folding.',
      de: 'Jeden Stein durchdrücken, egal wie gefährlich. Kein Folden.',
    },
    points: [
      {
        en: 'Right with a big hand and a good wait.',
        de: 'Richtig mit einer großen Hand und gutem Wait.',
      },
      { en: 'Wrong as a habit.', de: 'Falsch als Gewohnheit.' },
    ],
    related: ['betaori', 'semegaeshi'],
  },
  {
    id: 'sokkou',
    categories: ['other'],
    level: 'advanced',
    aliases: ['quick win', 'speed'],
    summary: {
      en: 'Winning fast and cheap, usually with calls.',
      de: 'Schnell und billig gewinnen, meist mit Calls.',
    },
    points: [
      {
        en: 'Protects a lead or ends someone’s dealer turn.',
        de: 'Sichert eine Führung oder beendet die Dealer-Zeit von jemandem.',
      },
      {
        en: 'Typical: [[yakuhai]] or open [[tanyao]].',
        de: 'Typisch: [[yakuhai]] oder offenes [[tanyao]].',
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
      en: 'Tiles a player has already discarded. Because of [[furiten]], they can never Ron them.',
      de: 'Steine, die eine Person selbst abgelegt hat. Wegen [[furiten]] kann sie darauf nie Ron machen.',
    },
    points: [
      { en: 'Only safe against that one player.', de: 'Nur gegen diese eine Person sicher.' },
      {
        en: 'After Riichi, everything others discard and they let pass is safe too.',
        de: 'Nach Riichi ist auch alles sicher, was andere ablegen und sie durchlässt.',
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
      en: 'If a player discarded {4p}, they cannot Ron {1p} or {7p} with a two-sided wait.',
      de: 'Hat jemand {4p} abgelegt, geht kein Ron auf {1p} oder {7p} mit einem beidseitigen Wait.',
    },
    points: [
      {
        en: 'The lines are 1-4-7, 2-5-8 and 3-6-9.',
        de: 'Die Reihen sind 1-4-7, 2-5-8 und 3-6-9.',
      },
      {
        en: 'Why: {23p} waits for {1p} and {4p}. That would be [[furiten]].',
        de: 'Warum: {23p} wartet auf {1p} und {4p}. Das wäre [[furiten]].',
      },
      {
        en: 'Safer, not safe: middle, edge and pair waits still hit.',
        de: 'Sicherer, nicht sicher: Mitte, Rand und Paar treffen weiterhin.',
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
      en: 'A 4, 5 or 6 is only [[suji]] when both ends are discarded.',
      de: 'Eine 4, 5 oder 6 ist erst dann [[suji]], wenn beide Enden abgelegt sind.',
    },
    points: [
      { en: '{5p} needs {2p} and {8p}.', de: '{5p} braucht {2p} und {8p}.' },
      {
        en: 'With only {2p}, {67p} can still wait for {5p}.',
        de: 'Nur mit {2p} kann {67p} weiter auf {5p} warten.',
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
      en: 'A wait that looks safe by [[suji]] because you discarded the bait yourself.',
      de: 'Ein Wait, der durch [[suji]] sicher aussieht, weil du den Köder selbst abgelegt hast.',
    },
    points: [
      {
        en: '{135m}: discard {5m} and {2m} looks safe. You wait for it.',
        de: '{135m}: Wirf {5m} ab, und {2m} sieht sicher aus. Genau darauf wartest du.',
      },
      {
        en: 'Early trap: the bait was discarded well before Riichi.',
        de: 'Early Trap: Der Köder lag schon lange vor Riichi da.',
      },
      {
        en: 'Late trap: the bait is the Riichi tile itself. More suspicious.',
        de: 'Late Trap: Der Köder ist der Riichi-Stein selbst. Auffälliger.',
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
      en: 'The lines next to an early discard. They are said to be more dangerous.',
      de: 'Die Reihen neben einem frühen Discard. Sie gelten als gefährlicher.',
    },
    points: [
      {
        en: 'Early {5p}: watch {1p}-{4p} and {6p}-{9p}.',
        de: 'Frühe {5p}: Achte auf {1p}-{4p} und {6p}-{9p}.',
      },
      {
        en: 'A weak hint. [[genbutsu]] and [[suji]] matter far more.',
        de: 'Ein schwacher Hinweis. [[genbutsu]] und [[suji]] sind viel wichtiger.',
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
      en: 'Someone drops below 0 points and the match ends at once.',
      de: 'Jemand fällt unter 0 Punkte, und die Partie endet sofort.',
    },
    points: [
      { en: 'Exactly 0 is still fine here.', de: 'Genau 0 ist hier noch in Ordnung.' },
      {
        en: 'With a low score, avoid big deal-ins first.',
        de: 'Mit wenig Punkten vermeidest du zuerst große Deal-ins.',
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
      en: 'An optional rule: whoever never wins a hand in the match pays a penalty.',
      de: 'Eine Zusatzregel: Wer in der Partie keine einzige Hand gewinnt, zahlt eine Strafe.',
    },
    points: [{ en: 'Not used in this app.', de: 'In dieser App nicht verwendet.' }],
    related: ['match-result'],
  },
  {
    id: 'chance',
    categories: ['other'],
    level: 'useful',
    topics: ['one-chance', 'no-chance'],
    aliases: ['kabe', 'wall reading', 'nochance', 'onechance'],
    summary: {
      en: 'If you can see most copies of a tile, sequences through it become unlikely.',
      de: 'Siehst du fast alle Kopien eines Steins, werden Sequences damit unwahrscheinlich.',
    },
    points: [
      {
        en: 'No Chance: all four {8p} are visible. {78p} cannot wait for {9p}.',
        de: 'No Chance: Alle vier {8p} sind sichtbar. {78p} kann nicht auf {9p} warten.',
      },
      {
        en: 'One Chance: three are visible. Unlikely, but possible.',
        de: 'One Chance: Drei sind sichtbar. Unwahrscheinlich, aber möglich.',
      },
      { en: 'Pair waits can still hit.', de: 'Waits auf ein Paar können weiter treffen.' },
    ],
    related: ['suji', 'defense'],
  },
  {
    id: 'sashikomi',
    categories: ['other'],
    level: 'niche',
    aliases: ['intentional deal-in', 'feed'],
    summary: {
      en: 'Dealing into a cheap hand on purpose to end the round.',
      de: 'Absichtlich in eine billige Hand ablegen, um die Runde zu beenden.',
    },
    points: [
      {
        en: 'Stops a bigger hand or keeps a lead.',
        de: 'Stoppt eine größere Hand oder sichert eine Führung.',
      },
      { en: 'Mostly seen in the last hand.', de: 'Meist in der letzten Hand zu sehen.' },
    ],
    related: ['deal-in', 'sokkou'],
  },
  {
    id: 'shibori',
    categories: ['other'],
    level: 'niche',
    aliases: ['squeeze', 'withhold'],
    summary: {
      en: 'Holding back tiles that someone else wants to call.',
      de: 'Steine zurückhalten, die jemand anderes callen möchte.',
    },
    points: [
      {
        en: 'For example dragons against an open hand.',
        de: 'Zum Beispiel Dragons gegen eine offene Hand.',
      },
      { en: 'It costs your own speed.', de: 'Es kostet dich selbst Tempo.' },
    ],
    related: ['calling', 'yakuhai', 'defense'],
  },
  {
    id: 'nidouke',
    categories: ['other'],
    level: 'advanced',
    aliases: ['double acceptance', 'same wait twice'],
    summary: {
      en: 'Two unfinished shapes that need the same tile.',
      de: 'Zwei unfertige Formen, die denselben Stein brauchen.',
    },
    points: [
      { en: '{34m} and {67m} both want {5m}.', de: '{34m} und {67m} wollen beide {5m}.' },
      {
        en: 'Fewer useful draws, so break one of these first.',
        de: 'Weniger passende Steine, also löse so etwas zuerst auf.',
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
      en: '[[riichi]], [[tanyao]] and [[pinfu]] together: 3 han from a completely ordinary hand.',
      de: '[[riichi]], [[tanyao]] und [[pinfu]] zusammen: 3 Han mit einer ganz normalen Hand.',
    },
    points: [
      { en: '{234m}{567m}{345p}{678s}{55s}', de: '{234m}{567m}{345p}{678s}{55s}' },
      {
        en: 'One dora or Ippatsu and you are near a Mangan.',
        de: 'Mit Dora oder Ippatsu bist du nah am Mangan.',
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
      en: '[[tanyao]], [[pinfu]] and [[sanshoku]] in one hand: 4 han closed, before Riichi.',
      de: '[[tanyao]], [[pinfu]] und [[sanshoku]] in einer Hand: geschlossen 4 Han, noch ohne Riichi.',
    },
    points: [
      { en: '{345m}{345p}{345s}{678p}{22s}', de: '{345m}{345p}{345s}{678p}{22s}' },
      { en: 'With Riichi it is a Mangan.', de: 'Mit Riichi ist es ein Mangan.' },
    ],
    related: ['mentanpin', 'sanshoku'],
  },
];
