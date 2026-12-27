# Fourteen

Static web app that teaches riichi mahjong. Vite, Svelte 5 (runes), TypeScript. No backend.
The full plan with all decisions is in `docs/plan.md`.

## Commands

- `start.bat`: installs dependencies, starts the dev server and opens the browser
- `npm run dev`: dev server at `http://localhost:5173/fourteen/`
- `npm run check`: types and formatting
- `npm test`: all tests
- `npm run build`: release build into `dist/fourteen-<YYYYMMDDHHmm>/`
- `npm run preview`: serves the newest release build at `http://localhost:4173/fourteen/`
- `npm run smoke`: Playwright test of the newest release build, in the installed Chrome
- `npm run tiles`: rebuilds `public/tiles/` from `assets/tiles-src/`
- `npm run app-icons`: rebuilds `public/icons/` from a tile
- `npm run craft-images`: rebuilds the link preview and icon of `craft/` from the sprites

TypeScript stays on 6.0 because `svelte-check` does not support 7.0.

## Layout

| Folder          | Holds                                                            |
| --------------- | ---------------------------------------------------------------- |
| `src/engine/`   | Rules. Pure TypeScript, deterministic from a seed, no UI imports |
| `src/ai/`       | Hand analysis, bots, coach, ready notice                         |
| `src/explain/`  | Which tiles earned a yaku and what is crossed out                |
| `src/content/`  | All text: terms, dictionary, yaku, menus                         |
| `src/tracks/`   | Tutorials. Each track is a self-contained folder                 |
| `src/features/` | One folder per app section                                       |
| `src/ui/`       | Shared components                                                |
| `src/app/`      | Router, language, saved state                                    |

Files named `*.testkit.ts` are helpers for tests only.

Every track keeps its own progress; a lesson finished in one never counts in another. A themed track has an `ending`,
shown after its last lesson, that recommends the main tutorial instead of continuing there directly.

Table lessons (`table` screens) follow a scripted deal; `src/tracks/tableScript.ts` plays the other seats.
`src/tracks/lessons.test.ts` proves that every scripted hand can be finished by following its instructions.

`src/engine/arrangement.ts` splits a hand into blocks and judges a split; hints, drills and lessons share it.
Practice hands (`solo` screens, `src/engine/solo.ts`) lead to groups and a pair, never to a special hand such as Chiitoitsu.
`src/engine/soloBlocks.ts` sorts them into blocks. A new hand is dealt without them and sorted once all of it has been on the screen for a moment; the player can hide them. One pair counts
as finished, every further pair is unfinished until it is a triplet.
Blocks that are on screen stay together, unless that would cost a tile or a finished group. Only the hint and a warning regroup them.
In Tenpai the screen names every winning tile, and shows the other split for tiles that fit no unfinished block (`hiddenWins`).
`src/ui/glide.svelte.ts` moves everything that has `data-glide` from its old to its new place. Movement started from code
has to ask `prefersStillness` (`src/app/motion.ts`).
`src/ui/BlockExercise.svelte` is the sorting exercise of both lessons and drills.

Every tile is `--hand-tile` wide by default. Called tiles, dora indicators, compared hands and tiles in hints and notices
are at 80% through `--tile-scale`, and the display of a win on a phone at 85%. Only the board and the dead wall at the table are smaller and can be enlarged; where tiles need more
room, rows wrap or the content becomes an overlay.

Drill cards come from seeded makers in `src/features/drills/makers/`. The first option of a question card is
always the right one; the screen shuffles them. Drills carry a `WorkInProgressTag` until a person has reviewed them. Each card names its `topic`, so that a round does not repeat it.
Hands for the yaku drill come from one recipe per yaku in `makers/yakuHands.ts`.

The dictionary shows its list and the open entry side by side from 60rem (`src/app/wideScreen.ts`), and one of the two below that.
A filter may switch the open entry, a search never does.

Dictionary, yaku and scoring open in a window on top of a game, lesson or drill (`src/features/reference/`), because
leaving the page would end it. `ReferenceHost` sends every link to these pages there, so they take their `path` as a
prop and never read `route`. `craft/` has no such window.

Content that takes the place of other content without a new address, such as the next screen of a lesson, the next card of a
drill or a win, starts at the top through `showFromTop` (`src/app/scrolling.ts`). The router does the same for new addresses.

`src/app/updates.ts` shows a new version without any action of the player: at once, or at the next change of page while a
game, lesson or drill is running.

A push to `main` runs all checks. It publishes to GitHub Pages only while the repository is public.

`craft/index.html` is a second page, shared as a prank link. Nothing on it, including its link preview,
may mention mahjong before the reveal, so it gets no app manifest, and no
service worker is registered for a new visitor.
The name Minecraft never appears in a title. All pixel art is original; never add Mojang assets.

The tutorial has two full games: the last lesson before calls are taught, and the last lesson about calls. The first one
follows `firstGameRules` (`src/engine/rules.ts`): no Pon, Chi or Kan, and Furiten does not block Ron. Bots still heed Furiten
(`botAction`), so that Genbutsu stay safe, and the coach says when Furiten would block a win. What the table shows only in
this game depends on `isSimplified`: `SimplifiedRulesNotice` and, after every hand but the last, `NextHandNotes` about dealer, draws and Honba.

After a hand, `HandReview` explains what cost the player a win or points, or normally would have (`src/content/mishaps.ts`) and links to the
dictionary. Lessons are only named there and linked after the game, because opening one would end the game.

Bots and coach see only a `PlayerView`, and run on the main thread because a decision takes a few
milliseconds.

The table always uses a landscape layout. `Stage.svelte` turns it by 90 degrees on a phone held upright,
so sizes inside it use container units (`cqw`, `cqh`), never viewport units.

## Content rules

- Every text is a `Text` with `en` and `de`. English is the default. German uses "du".
- Japanese words (Riichi, Pon, Chi, Kan, Ron, Tsumo, Kita, Tenpai, Furiten, Dora, yaku names) are the same in both
  languages. English words never appear in a German text; `src/content/german.test.ts` checks this. Yaku have no German name.
- Terms live in `src/content/terms.ts`. Things that players name in their own language (`leadsWith: 'meaning'`) are shown as
  "Sequence (Shuntsu 順子)", mechanics and yaku as "Furiten 振聴 (Blocked From Ron)". `leadingName` gives the first name.
- A dictionary entry is `essential` only if a player needs it to play their own hand while ignoring the others,
  apart from calling their tiles. Everything about safety and reading opponents is `useful` at most.
- English sounds like a friend who explains the game: full everyday sentences, contractions, no slogans and no
  dramatic contrasts. German reads like a neutral, good rulebook and is written on its own, never sentence by sentence
  from the English; only the facts are the same. Short labels may stay fragments.
- German words with a fixed meaning: a hand is "vollendet", a block "vervollständigt", Riichi and Kan are "angesagt", a triplet is
  "verdeckt", a hand "geschlossen", "Runde" means only East or South round.
- A lesson screen has at most 2 short sentences and 140 visible characters. A dictionary summary has at most 2 sentences plus up
  to 4 bullets and 3 `risks`. A text that mentions an open hand links to `open-hand`.
- A hand that the player builds or sorts in a lesson uses one suit only up to 8 tiles. Larger ones use at least two suits.
- Every text stands on its own, because readers miss context. It names the thing it means: "Which tile do you discard?",
  never "Which one can go?". `src/content/descriptive.test.ts` finds the usual vague words in both languages.
  A text never starts with "It" or "They" for something that only the heading or the previous text names. Numbers carry their unit.
  A tile is always "discarded" / "abgeworfen", never "thrown". A count of tiles says that it counts copies and of which tile:
  "There are only four copies of {5p} in the whole game", never "4 tiles".
  In a sentence, players are named with `sentenceNames` ("The player on your right"); `positionNames` ("Right") is for labels.
- Every wrong answer has a `whyNot` that names it and says what is wrong with it. `why` only talks about the right one.
- In a `tiles` row `|` separates blocks, and a loose tile stands alone. A row that shows no blocks says so with `showsNoBlocks`.
- Lessons name a yaku only through a marker or `fullName`, so that its English meaning is always shown.
- The title of a tutorial stage names what is learned; its `goal` says it in one line.
- Inline markers: `{123p}` draws tiles, `[[furiten]]` links a term.
- Tests never repeat the wording of the app. They read it from the content files, for parts of a sentence through
  `src/content/wording.testkit.ts`, so that any text can be changed freely. README explains where each text is.
- Colour never carries meaning alone.
- The app is a tool for learning and says so visibly. Help at the table stands under an `AidTag` and is listed in
  `src/content/learningNotice.ts`.
- The app never sends players to other mahjong apps, and no lesson asks them to turn off the corner marks.
- Effects such as animation or sound react only to `GameEvent`s from the engine.

## Rules used

|                 | 4-player              | 3-player                    |
| --------------- | --------------------- | --------------------------- |
| Tiles           | 136, red 5m 5p 5s     | 108 (no 2-8 man), red 5p 5s |
| Start / target  | 25,000 / 30,000       | 35,000 / 40,000             |
| Placement bonus | +15 / +5 / -5 / -15   | +15 / 0 / -15               |
| Calls           | Chi, Pon, Kan         | Pon, Kan, Kita              |
| Honba           | 100 per paying player | same                        |
| Tenpai payments | 3,000 total           | 2,000 total                 |

- Open Tanyao, no Kuikae, no Kiriage Mangan, 13 han counts as Yakuman, several players may ron.
- Double Yakuman: Daisuushii, Suuankou Tanki, 13-wait Kokushi, Junsei Chuuren.
- The app must not claim that its rules match Riichi City or Mahjong Soul.

## Scoring libraries

- `riichi-score` gives yaku and fu. Points, payments and dora are computed in `src/engine/`.
- `riichi-score` misses dora and Iipeikou that involve a red five, so `scoreWin` passes red fives as
  plain fives. `reading.groups` therefore never contains red fives.
- `scoreWin` picks the most valuable reading itself, because Kita can change which one is best.
- The second scorer (`riichi`, dev only) ignores that a better wait can add 10 fu. Ours follows the
  High Score Rule; `score.crosscheck.test.ts` allows only that difference.
- `mahjong-tile-efficiency` overstates the distance to a win for about 1 in 3,000 hands. `arrangement.ts` is
  exact but too slow for the bots, so `shanten` still uses the library.
- The riichi-tracker app is AGPL and `riichi-ts` is GPL. Never copy from them.
