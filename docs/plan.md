# Fourteen: a riichi mahjong learning app

## Context

The goal is a web app for teaching friends riichi mahjong. It has to teach in small steps, and in
different ways depending on what a friend is obsessed with. The first themed track is Minecraft,
reachable through a link that looks like a pure crafting puzzle and only later reveals that the
player has been learning mahjong. Around that sit a standard tutorial, a yaku list, scoring pages,
a searchable dictionary, Duolingo-style drills, and full games against bots (4-player and 3-player).

It is a tool for learning, not for professional play, and says so on the front page, in the header, before
and after every game and at the table. Its help exists to make learning effective and may be missing elsewhere.

The project folder is empty. This plan replaces the pasted guideline wherever the two differ.

## Decisions

| Topic | Decision |
|---|---|
| Name | **Fourteen** (14 tiles in a hand, 14 items in the crafting kit). Repo `seth-rah/fourteen`, site `seth-rah.github.io/fourteen/`, prank link `.../fourteen/craft/` |
| Tracks | Standard mahjong tutorial + Minecraft track. More tracks will come, so a track is a self-contained folder |
| Release | Nothing goes public until every phase is done |
| 3-player | Playable, including Kita |
| Languages | English is the default everywhere. German is a supported option for explanations **and** menus, using "du". Japanese words such as Riichi, Pon, Tenpai and all yaku names stay as they are; English words are always translated |
| Terms and yaku names | Always both names. Mechanics and yaku lead with the Japanese one, "Tanyao 断幺九 (All Simples)"; things that players name in their own language lead with that, "Sequence (Shuntsu 順子)" |
| Tile marks | Number or letter only, **top right** of the tile, can be switched off. Winds `E S W N`, dragons `Wh Gr Rd` |
| Reading tiles unaided | Own dictionary entry and own drill, with a memory hook per tile |
| Look | Calm dark green-grey table, ivory tiles brightest, one amber accent. Light theme as a setting |
| Semegaeshi (攻め返し) | Going on the offensive against a riichi or an obvious tenpai |
| "Statistics" | Player profile numbers: win rate, deal-in rate, riichi rate, call rate, average placement |
| Online play | Not built. The app never sends players to other mahjong apps |

**Left out on purpose:** accounts, backend, analytics, replays, liability payments (pao).

## Later (not part of this plan)

- **Balatro track.** A placeholder so the idea is not lost. Nothing is built or designed for it yet.
  Starting thought: fu and han already behave like chips and mult, and yaku like scoring hands.
- **Sound.** Not built now, but kept possible: the engine already reports everything that happens as
  `GameEvent`s, and animations react only to those. Sound can listen to the same events, with a
  volume entry in settings. No screen may trigger effects outside that event stream.

## Technical approach

Static Vite + Svelte 5 + TypeScript site. MIT libraries cover the hard maths:

| Package | Version | Used for |
|---|---|---|
| `riichi-score` | 3.0.0 | Grouping, yaku, itemised fu, double-yakuman switches. Returns every reading, best first |
| `mahjong-tile-efficiency` | 1.0.4 | Shanten and useful tiles |
| `riichi` from `github:1Computer1/riichi#bd950f2c3cf34cbcc9cb304d5f0702c49f8076ac` | 1.2.0 | Dev only: second, independent scorer to check ours against. Covers 3-player and Kita |
| `svelte` / `vite` / `@sveltejs/vite-plugin-svelte` | 5.61 / 8.4 / 7.3 | App |
| `typescript` | **6.0.3** | Not 7.0: `svelte-check` 4.8 does not support 7.0 |
| `vite-plugin-pwa` | 2.0 | Offline and install |
| `vitest`, `fast-check`, `jsdom`, `@testing-library/svelte`, `@testing-library/user-event`, `@playwright/test`, `prettier`, `sharp` | current | Dev only |

Known limits of these libraries, all handled in our own code:
- `riichi-score` only knows 4-player payments and has no Kita. We take its `han`, `fu`, `limit`
  and compute points and payments ourselves (`src/engine/points.ts`).
- `riichi-score` advances a 1-man dora indicator to 2-man. For 3-player, pass `8m` instead of `1m`.
- `mahjong-tile-efficiency` counts useful tiles as "4 minus own hand". We recount against all
  visible tiles, and drop 2–8 man in 3-player.
- `1Computer1/riichi` is the scorer behind riichi-tracker. It is not the main one because it returns
  Japanese yaku names and no list of the hand's groups, which the win breakdown needs.
- Licences: the **riichi-tracker app itself is AGPL** and `riichi-ts` is GPL. Never copy code, text
  or data from either. Only the separate MIT package above is used.

### Folder layout

```
index.html                 main app
craft/index.html           prank entry: own title and link preview, no mahjong wording
assets/tiles-src/          vendored CC0 SVGs + licence
public/tiles/{regular,black}/*.webp
scripts/build-tiles.mjs    SVG -> WebP
scripts/build.mjs          release build into dist/fourteen-<YYYYMMDDHHmm>/
src/engine/                pure TS rules, no UI imports
src/ai/                    analysis, bots, coach
src/explain/               yaku/fu -> what to highlight or cross out
src/content/               all text: terms, dictionary, yaku, lessons, drill explanations
src/tracks/standard/  src/tracks/craft/
src/features/{learn,yaku,scoring,dictionary,drills,play,settings,credits}/
src/ui/                    Tile, Hand, Meld, RichText, TermPopover, Button...
src/app/                   router, language, settings, progress storage
```

### Shared contracts

```ts
// src/content/types.ts
type Text  = { en: string; de: string };          // compiler rejects a missing translation
type Term  = { jp?: string; en: string; de?: string; kanji?: string; leadsWith?: 'meaning' };   // yaku have no de
type Level = 'essential' | 'useful' | 'advanced' | 'niche'; // green, yellow, orange, red

// src/engine/tiles.ts
type TileType = `${1|2|3|4|5|6|7|8|9}${'m'|'p'|'s'}` | `${1|2|3|4|5|6|7}z`; // 1-4z ESWN, 5z white, 6z green, 7z red
interface Tile { id: number; type: TileType; red: boolean }   // id 0..135 = typeIndex*4 + copy; copy 0 of each 5 is red

// src/engine/match.ts
createMatch(rules: Rules, seed: number, script?: WallScript): MatchState
legalActions(state: MatchState, seat: Seat): Action[]
applyAction(state: MatchState, seat: Seat, action: Action): { state: MatchState; events: GameEvent[] }
viewFor(state: MatchState, seat: Seat): PlayerView            // hides other hands and the wall

type Action =
  | { type: 'discard'; tileId: number; riichi?: true }
  | { type: 'chi' | 'pon'; tileIds: [number, number] }
  | { type: 'kan'; kind: 'ankan' | 'daiminkan' | 'shouminkan'; tileIds: number[] }
  | { type: 'kita' } | { type: 'tsumo' } | { type: 'ron' } | { type: 'kyuushu' } | { type: 'pass' };

// src/engine/score.ts
scoreWin(input: WinInput): WinResult | null      // null = no yaku
interface WinResult { reading: HandInterpretation; han: number; fu: number; limit: LimitName | null;
                      payment: Payment; dora: DoraCount }
```

`RichText` renders two inline markers inside any `Text`: `{123p}` draws tiles, `[[furiten]]` links a
term and opens its dictionary entry in a popover. That is what makes the dictionary reachable
everywhere, along with a fixed dictionary button in the header.

In a game, a lesson and a drill, a "Look up" button opens Dictionary, Yaku & Han and Scoring in a window on top, and
links to these pages open there too. A game pauses meanwhile. The craft page has no such button.

Routing is hash-based (`#/learn/standard/sequences`, `#/dictionary/furiten`), because GitHub Pages
cannot serve app routes. Language is `?lang=de` or `?lang=en` from the link, else the saved setting,
else English. The browser language is not used.

### Rules used

| | 4-player | 3-player |
|---|---|---|
| Tiles | 136, red 5m 5p 5s | 108 (no 2–8 man), red 5p 5s |
| Start / target | 25,000 / 30,000 | 35,000 / 40,000 |
| Placement bonus | +15 / +5 / −5 / −15 | +15 / 0 / −15 |
| Calls | Chi, Pon, Kan | Pon, Kan, Kita |
| Honba | 100 per paying player | same (so 200 on ron) |
| Tenpai payments | 3,000 total | 2,000 total |
| Tsumo | normal | two payers, missing share is not made up |

- Open Tanyao on, Kuikae forbidden, no Kiriage Mangan, 13+ han counts as Yakuman.
- Double Yakuman: Daisuushii, Suuankou Tanki, 13-wait Kokushi, Junsei Chuuren. Different Yakuman add up.
- Several players may ron the same tile. Deposits and honba go to the first one in turn order.
- Riichi needs 1,000 points and at least 4 live tiles. Ankan after riichi only if the wait is unchanged.
- New dora: at once for Ankan, after the discard for other Kans.
- Match ends below 0 points. The dealer stops after the last hand if first and at target. If nobody
  has the target, play continues one more wind until someone does.
- Abortive draws (4-player): Kyuushu Kyuuhai, four same winds, four riichi, four kans by different
  players. 3-player: only Kyuushu Kyuuhai and four kans by different players.
- Kita: North set aside as dora, replacement tile from the dead wall, hand stays closed, breaks
  Ippatsu, can be ronned, gives Rinshan on a win. North is never Yakuhai.
- Rinshan tiles 1–4 come from the dead wall, later ones (3-player) from the end of the live wall.
  Each one shortens the live wall by 1.

These are the app's rules. The app must not claim they match Riichi City or Mahjong Soul exactly.

## Working rules for every phase

- One phase per session, in order. Each ends with `npm run check && npm test` green, screenshots
  at 390×844 and 1440×900, and a short summary.
- **Never commit, push, create the repo or deploy without asking right before doing so.**
  Stage the work, say what would go out, wait.
- Text limits: a lesson screen has at most 2 short sentences. A dictionary summary has at most 2
  sentences, plus up to 4 bullets and 3 risks. Write everything in our own words.
- Tests cover requirements through public entry points (`applyAction`, `scoreWin`, rendered roles
  and text), never internal helpers or CSS classes. They take wording from the content files, so texts can change freely.
- Colour never carries meaning alone: levels also show their name, red fives also show a dot.

---

## Phase 1: Foundation and tiles

1. Copy this plan to `docs/plan.md`. Create `CLAUDE.md` with commands, folder layout, the rules
   table and the text limits. Run `git init`, check `git config user.email` is a GitHub noreply address.
2. Create `package.json` (`name: fourteen`, `private: true`, `license: MIT`), strict
   `tsconfig.json`, `vite.config.ts` (`base: '/fourteen/'`; the second
   input `craft/index.html` is added in Phase 6), `.gitignore` (`node_modules`, `dist`, `test-results`), `LICENSE`.
   Scripts: `dev`, `check` (svelte-check + prettier), `test`, `build` (runs `scripts/build.mjs`), `tiles`.
3. `assets/tiles-src/`: vendor `Regular/*.svg`, `Black/*.svg` and `LICENSE.md` from
   `FluffyStuff/riichi-mahjong-tiles` at commit `26e127ba2117f45cdce5ea0225748cc0cfad3169`.
   `scripts/build-tiles.mjs` writes the transparent faces as 180×240 WebP files named `1m`–`9m`,
   `1p`–`9p`, `1s`–`9s`, `0m 0p 0s` (red fives) and `1z`–`7z`. The tile body and back are CSS, because
   the artwork fills the whole tile and the mark needs its own strip above it.
   Source names: `Man1–9`, `Pin1–9`, `Sou1–9`, `*5-Dora`, `Ton Nan Shaa Pei Haku Hatsu Chun`.
4. `src/ui/Tile.svelte` — props `tile, size, marks, state ('normal'|'selected'|'highlight'|'dim'|'crossed'), sideways, faceDown`.
   The mark is HTML text over the image, top right. Accessible name such as "5 Pin, red".
   `src/ui/Hand.svelte` and `src/ui/Meld.svelte` build on it.
5. `src/app/`: `router.ts`, `language.svelte.ts`, `settings.svelte.ts` (language, theme, tile set,
   marks, reduced motion), `progress.svelte.ts`. Storage is `localStorage` key `fourteen`, shape
   `{ version: 1, settings, progress: { lessons, drillBest } }`, with a `migrate()` step. Corrupt data is kept under
   `fourteen.broken` and replaced with defaults.
6. `src/content/terms.ts` (every Japanese/English term once), `src/content/ui.ts` (menu text as
   `Text`), `src/ui/RichText.svelte`, `src/ui/TermPopover.svelte`.
7. App shell: header with dictionary button and language switch; home with Tutorial, Yaku & Han,
   Scoring, Dictionary, Drills, Play.

**Done when:** every tile shows in both tile sets with marks on and off; switching to German
changes menus but not terms; a missing `de` string fails `npm run check`.

## Phase 2: Rules engine

1. `src/engine/tiles.ts`, `rng.ts` (seeded), `wall.ts` (shuffle, deal, dead wall, dora). `WallScript`
   = `{ hands: string[]; draws: string; dora: string }` in tile notation. Everything not scripted is
   filled from the seed, so lessons can guarantee a win.
2. `src/engine/match.ts` as a state machine: `turn → calls → turn … → handEnd → matchEnd`.
   Call priority: ron, then pon/kan, then chi. Covers riichi, ippatsu, all three kans, robbing a kan,
   Kuikae, all three Furiten kinds, all draws, honba, deposits, dealer repeat, match end.
3. `src/engine/score.ts` adapts our state to `riichi-score` `calculate()` and picks the most
   valuable reading. `src/engine/points.ts`: `basicPoints(han, fu, yakuman)`, `paymentFor(...)` for one
   win and `settle(...)` for the changes of all players.
4. `src/engine/score.crosscheck.test.ts` scores seeded random winning hands with `scoreWin` and with
   `1Computer1/riichi`, and compares yaku, han, fu and payments. Settings for the second scorer:
   `{ doubleWindFu: true, sanma: players === 3 }`, rest default. It takes the dora tiles themselves
   (`+d…`), not the indicators, and Kita as `+n<count>`. A small table maps its Japanese yaku names
   to ours.
5. Build the engine for `players: 3 | 4` from the start, including Kita. The 3-player screen comes
   in Phase 10.

**Done when** these tests pass:
- `scoreWin` agrees with the second scorer on 5,000 four-player and 2,000 three-player hands, open
  and closed, with dora and Kita. Any disagreement is settled against the written rules and recorded
  in `CLAUDE.md`.
- One test per rule in "Rules used", named after the rule.
- Property tests: tile count is always 136 / 108; points plus deposits stay constant during a match;
  same seed and actions give the same state; random legal play finishes 500 matches per mode.

## Phase 3: The win breakdown

This is the part you marked as important. It appears after every win: tutorial, drills and games.

1. `src/explain/explainWin.ts` → `explainWin(result: WinResult): Explanation`:

```ts
interface YakuStep { term: Term; han: number; caption: Text;
  highlight: TileRef[];                 // tiles that earned it
  crossed: ('terminals' | 'honors' | 'chi' | 'pon' | 'ron' | TileType)[];  // what is absent
  badge?: 'riichi-stick' | 'last-tile' | 'dead-wall' | 'first-turn' }
```

2. How each yaku is shown:

| Yaku | Highlight | Crossed out |
|---|---|---|
| Riichi, Double Riichi | riichi stick beside the hand | Chi and Pon badges |
| Ippatsu | winning tile, "within one turn" track | Chi and Pon badges |
| Menzen Tsumo | winning tile coming from the wall | Chi, Pon, Ron badges |
| Pinfu | four sequences, then the two-sided wait | a ghost triplet, Yakuhai pair |
| Tanyao | all tiles | 1, 9 and honors flash, then get crossed |
| Yakuhai (each kind) | that triplet, with its wind or dragon badge | – |
| Iipeikou, Ryanpeikou | the twin sequences, stacked on each other | Chi and Pon badges |
| Sanshoku Doujun / Doukou | the three matching sets, stacked by suit | – |
| Ittsuu | 123 456 789 joined into one strip | – |
| Chanta, Junchan | the terminal or honor in every group | Junchan: honors |
| Honroutou | all tiles | 2–8 |
| Toitoi | four triplets | a ghost sequence |
| Sanankou, Suuankou | the concealed triplets with a lock badge | Pon badge |
| Sankantsu, Suukantsu | the kans | – |
| Shousangen, Daisangen | dragon sets (and pair) | – |
| Honitsu, Chinitsu | the one suit | the two other suits; Chinitsu also honors |
| Chiitoitsu | seven pairs spaced apart | – |
| Kokushi | the 13 kinds in a row, then the double | 2–8 |
| Shousuushii, Daisuushii | wind sets (and pair) | – |
| Tsuuiisou, Chinroutou, Ryuuiisou | all tiles | everything outside the set |
| Chuuren | shown as 1112345678999 + 1 | other suits, honors |
| Haitei, Houtei, Rinshan, Chankan, Tenhou, Chiihou | winning tile with its badge | – |
| Dora, Ura, Kan Dora, Red, Kita | indicator → matching tile, marked "han, not a yaku" | – |

3. `src/ui/WinBreakdown.svelte`: the hand splits into its 4 groups and pair, with the dora and ura dora
   indicators below it. All yaku stand in a list; each one plays as a step with Back, Next and Replay. After that come fu chips on the groups that earned them, and
   finally `han + fu → points` with the matching cell of the score table lit. The win show at the table marks
   the tiles of each yaku in the same way. Reduced motion shows the same
   steps without movement. Crossing out uses both a line and a dimmed tile.

**Done when:** one test per yaku row checks `explainWin` for the right tiles and crossings; a
component test steps through a Riichi + Tanyao win by button name; every row is checked by screenshot.

## Phase 4: Dictionary, Yaku & Han, Scoring

1. `src/content/dictionary/{faq,tiles,match,scoring,other}.ts` hold the entries below. Shape:
   `{ id, term, categories, level, topics?, aliases?, summary: Text, risks?: Text[], points?: Text[], related?, tryIt? }`.
   `topics` are grouped headings: each appears in search as its own title and opens the shared entry.

Levels: 🟢 essential (needed to play your own hand while ignoring the others, apart from calling their tiles) 🟡 useful 🟠 advanced 🔴 niche. "+" marks grouped topics.

**FAQ** — 🟢 Yaku · 🟢 Having Yaku & No Yaku · 🟢 Winning Hand · 🟢 Furiten · 🟢 Riichi · 🟢 Yakuhai ·
🟢 Dora & Dora Indicators · 🟠 3-Player Mahjong (Sanma) · 🟠 Kita

**Tiles** — 🟢 Mahjong Tiles · 🟠 Reading Tiles Without Marks · 🟢 Number Tiles · 🟢 Terminals & Honors
(+ Terminal Tiles) · 🟢 Simple Tiles · 🟢 Honor Tiles · 🟢 Wind Tiles (+ Prevailing Winds, Seat Winds) ·
🟢 Dragon Tiles · 🟢 Blocks / Groups · 🟢 Sequences · 🟢 Triplets · 🟡 Quads · 🟢 Pairs · 🟡 Taatsu ·
🟢 Red Tiles · 🟢 Doras (same entry as FAQ) · 🟡 Kandora & Uradora (+ each) · 🟡 Dead Wall & Rinshan Tiles (+ each)

**Match** — Winning Hand, Furiten, Riichi (same entries as FAQ) · 🟢 Round · 🟡 Honba · 🟡 East Only & Hanchan ·
🟡 Dealer & Non-Dealer (+ Oya / Parent, Ko / Child) · 🟡 Renchan & Rinchan (+ each) · 🟢 Pon · 🟢 Chi ·
🟠 Kuikae · 🟡 Kan · 🟢 Calling Tiles (+ Fuuro) · 🟢 Tenpai · 🟢 Closed Hand (Menzenchin) · 🟢 Open Hand · 🟢 Ron · 🟢 Tsumo ·
🟡 Ryuukyoku (+ Exhaustive Draw) · 🔴 Nagashi Mangan · 🟠 Tochuu Ryuukyoku (Abortive Draw) · 🟡 Deal-in · 🟡 Deposit

**Scoring** — 🟡 Hand Scoring · 🟡 Point Payments · 🟡 Match Result · 🟠 High Score Rule

**Other** — 🟠 Statistics · 🟢 Tile Efficiency · 🟠 Tesuji · 🟡 Defense · 🟡 Reading Discards · 🟡 Dama ·
🟠 Mawashiuchi · 🟠 Semegaeshi · 🟠 Minogashi · 🟡 Phases of a Hand (+ Early, Middle, Late Turns) ·
🟡 Tsumogiri & Tedashi (+ each) · 🟠 Awaseuchi · 🟡 Betaori · 🟠 Zentsuppa · 🟠 Sokkou · 🟡 Genbutsu ·
🟡 Suji Tiles · 🟡 Nakasuji · 🟠 Hikkake (+ Early Suji Trap, Late Suji Trap) · 🔴 Urasuji · 🟡 Tobi ·
🔴 Yakitori · 🟡 One Chance & No Chance (+ each) · 🔴 Sashikomi · 🔴 Shibori · 🟠 Nidouke · 🟡 Mentanpin ·
🟠 Tanpin Sanshoku

2. Fixed meanings for the terms that are easy to get wrong:

| Term | Meaning |
|---|---|
| Rinchan (輪荘) | The dealer seat moves on. Opposite of Renchan. Not Rinshan |
| High Score Rule (高点法) | If a hand can be read several ways, the most valuable reading counts |
| Deposit (供託) | Riichi sticks on the table, taken by the next winner |
| Match Result | Final points plus the placement bonus decide the result |
| Nidouke (二度受け) | Two unfinished shapes need the same tile, e.g. `{34m}` and `{67m}` both want 5 |
| Shibori (絞り) | Holding back tiles that someone else wants to call |
| Awaseuchi (合わせ打ち) | Discarding the same tile someone just safely discarded |
| Sashikomi (差し込み) | Dealing into a cheap hand on purpose to end the hand |
| Minogashi (見逃し) | Passing on a win. Leads to temporary Furiten, or permanent after riichi |
| Mawashiuchi (回し打ち) | Playing safe tiles while keeping the hand alive |
| Semegaeshi (攻め返し) | Attacking back against a riichi or obvious tenpai |
| Zentsuppa (全ツッパ) | Pushing everything, no folding |
| Sokkou (速攻) | Winning fast and cheap |
| Yakitori (焼き鳥) | Optional rule: penalty for never winning a hand in the match |
| Urasuji (裏筋) | The suji pairs next to an early discard, e.g. 5 discarded → 1-4 and 6-9 |
| Early Suji Trap | The bait tile was discarded well before riichi |
| Late Suji Trap | The bait tile is the riichi tile itself, e.g. `{135m}` discards 5 and waits on 2 |

3. Reading hooks, each checked against the actual artwork. Man: 一 二 三 count the lines, 四 a window
   with curtains, 伍 (the artwork's 5, not 五) a person leaning on an angular 5, 六 a hat on two legs, 七 an upside-down 7, 八 two strokes falling
   apart, 九 a 9 with a kicked-out leg. Pin: count dots, 7 is a diagonal three over four, 8 is two
   columns of four. Sou: 1 is the bird, 5 has a red centre, 7 has one red on top, 8 is an M over a W,
   9 has a red middle. East: the sun behind a tree. Red dragon: an arrow through a target.
   White: a completely blank tile.
4. `src/features/dictionary/search.ts` → `searchEntries(query, language)`. Ranking: title or topic
   starts with the query, title or topic contains it, alias matches, then text matches. Ignores case,
   accents, hyphens and long-vowel spelling (`ryuukyoku` = `ryukyoku`). Yaku are included as titles.
5. `src/features/dictionary/`: tabs All, FAQ, Tiles, Match, Scoring, Other; level filter; search on top.
   From a width of 60rem, search, filters and list stay on the left and the open entry is on the right, marked in the list.
   Without a choice the first entry is open. A filter keeps the open entry if the new list has it, otherwise the first one
   of the new list opens. A search never switches the entry. Narrower screens show the list or the entry.
6. `src/content/yaku.ts` + `src/features/yaku/`. Each card shows the Japanese and English name, the example hand and the Phase 3
   breakdown, closed and open han, and "closed only" where it applies. Tabs:
   - **1 Han (no yaku):** Dora, Red Five, Kan Dora, Ura Dora, Kita
   - **1 Han:** Riichi, Ippatsu, Menzen Tsumo, Pinfu, Tanyao, Iipeikou, Yakuhai, Haitei, Houtei, Rinshan, Chankan
   - **2 Han:** Double Riichi, Chiitoitsu, Sanshoku Doujun*, Ittsuu*, Chanta*, Toitoi, Sanankou, Sanshoku Doukou, Sankantsu, Honroutou, Shousangen (*1 when open)
   - **3–6 Han:** Ryanpeikou 3, Junchan 3/2, Honitsu 3/2, Chinitsu 6/5
   - **Yakuman:** Kokushi, Suuankou, Daisangen, Shousuushii, Tsuuiisou, Chinroutou, Ryuuiisou, Chuuren, Suukantsu, Tenhou, Chiihou, Counted Yakuman
   - **Double Yakuman:** Kokushi 13-wait, Suuankou Tanki, Junsei Chuuren, Daisuushii
   - **Ryuukyoku:** Exhaustive Draw, Nagashi Mangan, Kyuushu Kyuuhai, four winds, four riichi, four kans
7. `src/features/scoring/`: three short pages (Han, Fu, Payments) and a double-sided score table:
   dealer on the left, non-dealer on the right, Ron above Tsumo in every cell. It is computed from
   `src/engine/points.ts`.

**Done when:** every topic above, grouped ones included, is found by its own name as a top title
result; title matches rank above text matches; every yaku example scores as its tab says via `scoreWin`.

## Phase 5: Tutorial framework and solo lessons

1. `src/tracks/types.ts`: `Track { id, title, stages, entry?, ending? }`, `Lesson { id, title, screens, teaches: SkillId[] }`.
   Every track keeps its own progress: a finished lesson is saved as `<track>/<lesson>` and changes nothing in
   other tracks. The list highlights the topmost unfinished lesson. Lessons are suggested in order but never locked.
2. Screen types, one component each in `src/features/learn/screens/`:
   `say`, `pick` (3 options; each wrong one says what speaks against it, `whyNot`), `build` (tap tiles into a set), `blocks` (split a hand
   into 5 blocks and finish the one that lacks a tile), `solo`, `table` (Phase 8), `compare` (Phase 8).
3. `src/engine/solo.ts`: one player, draw and discard only, no opponents and no calls. Hand sizes
   5, 8, 11 or 14. Draws are either scripted or *assisted*: every second draw is taken from the tiles
   that improve the current hand, so **any** sensible play ends in a win. The screen shows discard and
   draw as two separate steps and names the tile that completed the hand. The hand is sorted into blocks
   once all of it has been on the screen for 1.5 seconds, and a button hides or shows them at once. The screen counts the finished ones and names
   the next goal: Tenpai, and Riichi where it can be declared. In Tenpai it names every winning tile, also those that
   only fit once the blocks are split another way. A drawn tile fades in on the right, then glides into its block and
   stays marked as drawn until the next discard. With more blocks than the hand has room for, a sentence says so.
   `src/engine/arrangement.ts` judges how a hand is split: `BlockExercise.svelte` praises a real block that
   strands other tiles and asks for a better split. It accepts every tile that finishes the **hand**, and says
   beforehand when there are more of them than the unfinished block alone would take ({23456} waits for three).
4. `src/tracks/standard/`:

| Stage | Lessons |
|---|---|
| A. The basics: sets and pairs | 1 The Pin tiles · 2 Sequences · 3 Triplets · 4 The pair · 5 Mini hands (5 → 5 → 8 tiles, Pin only) |
| B. Building a full hand | 6 Sou and Man (8 → 11 tiles in two suits) · 7 Five blocks: 4 sets + 1 pair, drop the sixth block · 8 Your first full hand, three suits · 9 Simples and terminals · 10 Winds and dragons · 11 Tenpai: find the blocks and what is missing, good or bad waits |
| C. Yaku: what you need to win | 12 Why you need a yaku · 13 Riichi and the closed hand · 14 Menzen Tsumo and Pinfu · 15 Tanyao · 16 Yakuhai |

Chi and Pon are neither shown nor mentioned as buttons before stage E.

**Done when:** each solo lesson is won by a test player that always discards the least useful tile,
over 200 seeds; a lesson finished in one track stays unfinished in the other; stages A–C play through
on a phone-sized screen in both languages.

## Phase 6: Minecraft track

Suits in this track: oak planks = Man, cobblestone = Pin, bamboo = Sou. Column height = number.

1. **C1 First-night kit** (the prank), on `craft/index.html`. A 3×3 crafting grid and an inventory
   that also holds coal, a feather and dirt as wrong choices. Real recipes:

| Recipe | Gathered items | Becomes | Why it fits |
|---|---|---|---|
| Bread | 3 wheat | Green Dragon ×3 | A plant, the green tile |
| Bed | 3 wool | White Dragon ×3 | White wool, the blank tile |
| Bed | 3 oak planks | 3 Man ×3 | Three black strokes |
| Stone pickaxe | 3 cobblestone, plus 2 sticks | 3 Pin ×3 | Three round stones |
| Sticks | 2 bamboo planks | 2 Sou ×2 | Two pieces of bamboo: the pair |

   The last bamboo plank is missing and waits in a chest. The reveal then plays by itself, with a skip
   button: recipe by recipe, each item turns into its tile, with the reason in one sentence, and fills
   an empty hand of four groups and one pair. It ends on a summary that says what a mahjong hand is.
2. **C2 Stairs = sequence:** the stairs recipe has columns 1-2-3. **C3 Slab and wall = triplet:**
   slab is 1-1-1, cobblestone wall is 2-2-2. **C4 Door = pair:** two columns of 3.
   Taller columns (4–9) are introduced honestly as "same shape, taller", not as real recipes.
3. **C5 House = full hand:** four stairs or walls plus one door, including dropping the sixth block.
   **C6 Gather and drop:** the solo engine with block graphics. **C7 Recipe book = yaku:** a finished
   house only counts if it matches a recipe (closed house = Riichi, then Tanyao and Yakuhai).
   Every puzzle ends with blocks turning into tiles. After the last
   lesson, a screen (`ending`) recommends the main tutorial and links to its list and to the home page.
4. `src/tracks/craft/sprites.ts`: our own 16×16 pixel art, drawn from scratch. No Mojang textures,
   sounds, fonts or logo.
5. `craft/index.html`: neutral title ("Can you survive the first night?"), a link preview in English
   with our own pixel-art image, no app manifest, and no mahjong wording in title, description or
   visible text before the reveal. The page is English; a German friend gets `craft/?lang=de`.
6. The footer and the credits carry the notice that Minecraft's usage guidelines ask for ("not an official
   product"). The name Minecraft never appears in a title. All recipes match the Minecraft Wiki.

**Done when:** a test completes the kit by role and label and sees the reveal; text before the reveal
contains none of "mahjong", "riichi", "tile" in either language; `scoreWin` rates the kit hand a double
Yakuman; a wrong recipe explains itself and consumes nothing.

## Phase 7: Table, bots and coach (4-player)

1. `src/ai/analysis.ts`: shanten, useful tiles against visible tiles, waits, and danger per tile
   (Genbutsu, Suji, No Chance, One Chance, live honors).
2. `src/ai/bots.ts`: `chooseAction(view: PlayerView, level, seed): Action`. Bots only see `PlayerView`.
   - **Beginner:** improves the hand, picks a second-best discard one time in five, rarely calls.
   - **Normal:** most useful tiles, calls only with a clear yaku, riichi when tenpai.
   - **Strong:** Normal, plus folding or pushing by hand value, distance and danger.
3. `src/ai/coach.ts`: `advise(view)` gives the move, one short reason, the blocks of the hand, the tiles
   that help next, and a question that leads to the move. A hint asks that question first and names the
   move on request. The question, the blocks shown and the reason always point to the same tile. A Kan that is
   possible but not advised is explained. The coach, which names every move, is off by default.
   `src/ai/readiness.ts` tells which discards leave one tile missing, which waits have a yaku, and which yaku an
   open hand can still reach. This notice can be switched off in the settings.
4. Bots and coach run on the main thread, because a decision takes a few milliseconds. The screen adds
   a short natural delay.
5. `src/features/play/`: setup (length, bot level, coach), table, win show (call, yaku one by one, total),
   hand end with `WinBreakdown` and a review of missed wins and deal-ins, match result with lessons to repeat. The table shows the whole dead wall, what the hand waits for
   with the copies left, where other copies of the selected tile lie, dora as shiny tiles, and for each call the finished meld and the own tiles it uses. Buttons and hints
   sit right above the own hand. Tap to select, tap again to discard, full keyboard play. The table
   fills the screen in landscape, with the hand along the bottom edge. A phone held upright shows it turned
   by 90 degrees.
   Animate only `transform` and `opacity`.

**Done when:** 200 bot-only matches finish with legal actions only; Strong places better than
Beginner on average; a full East game can be played on phone and desktop sizes; no main-thread task
over 50 ms during play in a recorded trace.

## Phase 8: Tutorial with other players

Uses `table` screens: the real table with a `WallScript` and scripted opponent discards, so every
lesson hand is winnable.

| Stage | Lessons |
|---|---|
| D. Playing against others | 17 Turns and discards · 18 Ron and Tsumo · 19 Furiten (all three kinds) · 20 Riichi at the table: deposit, Ippatsu, and the danger of being locked in · 21 Dora, Red Fives, Ura Dora · 22 First full game with the coach: no Pon, Chi or Kan, and Furiten does not block Ron |
| E. Taking tiles from others | 23 Pon · 24 Chi · 25 Closed or open: what you give up · 26 Calling without a yaku · 27 Kan and its danger · 28 Kuikae · 29 Full game with calls and the coach |
| F. Extended learning | 30 Draws, dealer, Honba · 31 Defense: Genbutsu, Suji, folding · 32 From han to points · 33 Counting fu · 34 More yaku · 35 Bigger waits: five in a row, triplet with a neighbor, four in a row, two pairs · 36 Playing with three |

Lesson 26 uses the `compare` screen: the same 14 tiles scored twice, closed on one side and called on
the other. Lost yaku are crossed out, reduced ones show both values, and "Ron possible?" is answered
for each. After stage E, Pon and Chi stay available in lessons.

**Done when:** every scripted lesson is completable by following its instructions (automated);
lesson 26 ends with a refused win and the reason; both languages are complete.

## Phase 9: Drills

1. `src/features/drills/`: 10 cards per round (Finding Blocks: 5), 3 answers each, explanation after **every** answer,
   right or wrong. Wrong cards return at the end of the round, and the app says so. A round never asks about the
   same thing twice, as long as there is enough to ask. No lives, no timers. Best score and
   mastery per drill are saved.
2. Question makers in `src/features/drills/makers/`, each `(rng, difficulty) => Card` with
   `{ prompt, hand?, options: [right, wrong, wrong], why }`, where each wrong option has its own `whyNot`:

| Drill | Question | Wrong answers come from |
|---|---|---|
| Learning Tiles | Name this tile | Neighbouring numbers, same number in another suit |
| Reading Without Marks | Name this tile, marks forced off; the player picks the tiles to practise, and the choice is saved | Look-alikes and neighbours among the chosen tiles |
| Finding Blocks | Sort a full hand into blocks, then finish it | No answers to pick; counts as right without a wrong tile and without help. A weaker split is praised and compared with the better one |
| Forming Winning Hands | Which 14th tile completes it? | Near-miss tiles |
| Counting Shanten | How far away is this hand? | Other distances |
| Pure Tile Efficiency | Which discard leads to tenpai fastest? A note says that waits, value and safety are left out. Hands that can be tenpai at once are never dealt | Slower discards |
| Learning Yaku | Which yaku is this, or which is the most valuable? Which still works when open? Every yaku that depends on the tiles comes up; first 1 to 2 han, then up to Yakuman | Look-alikes the hand does not have |
| Counting Han | How many han? | Forgot a dora, used the open value |
| Counting Fu | How much fu? | Unrounded, missing wait or ron fu |
| Counting Points | How many points? Han and fu are named only with the result; the first half of a round has at most 4 han and 40 fu | Neighbouring table cells, dealer / non-dealer swapped |

Hands for yaku are built from one recipe per yaku in `makers/yakuHands.ts`, the others come from
`src/engine/randomWins.ts`. Answers come only from `scoreWin`. Explanations
reuse the Phase 3 breakdown.

**Done when:** over 1,000 cards per drill, each has exactly 3 different answers and exactly one
correct one; wrong answers return within the round; explanations appear for both outcomes.

## Phase 10: 3-player games

1. Table layout for three seats, Kita button and Kita tiles beside the hand, no Chi.
2. Bots: call Kita unless North is needed (Kokushi or a North triplet), no Chi, 3-player wall counts.
3. Setup screen gets a 3-player switch. Dictionary and lesson 33 link to it.

**Done when:** 200 bot-only 3-player matches finish; tests cover Kita as dora, winning on the
replacement tile, ron on a Kita, the 1-man → 9-man dora step, and two-payer Tsumo.

## Phase 11: Finish and release

1. Progress export and import as a code or a file, with a confirmation before overwriting.
   Invalid input changes nothing. After the first progress the app asks the browser for persistent storage.
   Only Firefox puts that question to the player, so only there a notice first explains it.
2. Offline support with `vite-plugin-pwa`. `craft/` is excluded from the app fallback. Show an
   "Add to Home Screen" hint on iPhone, only in the main app.
3. Credits: tile art, libraries (with 1Computer1's scorer), riichi.wiki as further reading, Riichi City and Mahjong Soul as
   inspiration without a link, the Minecraft notice, and "not affiliated" for all of them.
4. Full German read-through: no German term equivalents inside texts, "du" throughout. Keyboard and screen-reader
   pass. First load at most 200 KB of compressed script.
5. `e2e/smoke.spec.ts` (Playwright, own build only, phone and desktop): prank link to reveal, one
   lesson, one drill round, dictionary search, one East game, reload while offline.
6. `scripts/build.mjs` writes `dist/fourteen-<YYYYMMDDHHmm>/`. `.github/workflows/deploy.yml` runs
   check, test and build, then publishes that folder to GitHub Pages.
7. Check the full history and contents for personal information. Then **ask** before creating
   the public repo, pushing and turning on Pages.

**Done when:** the smoke test passes on the release build; the live prank link shows a neutral preview
in a chat app; the app opens offline after one visit.

---

## Verification

- Every phase: `npm run check`, `npm test`, then run `npm run dev` and walk through the new screens at
  phone and desktop size in both languages.
- Rules: 7,000 hands compared with the scorer behind riichi-tracker, property tests, and bot-only
  matches. Spot-check odd cases by hand at riichi.onecomp.one.
- On a real phone before release: `npm run dev -- --host` on the home network.
- With a real beginner: can they finish stage A without asking you anything?

## Needs you

- Judge the German texts and whether lessons feel clear, from Phase 4 on.
- Confirm or correct the Early and Late Suji Trap meanings in Phase 4. A Riichi City screenshot helps.
- Approve each commit, and the repo and release in Phase 11.
