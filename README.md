# Fourteen

A learning tool for riichi mahjong, in small steps: lessons, yaku, scoring, a dictionary and games against bots.
It is not for professional play. It helps on purpose, with hints and notices that you may not find elsewhere.
English and German. Games work with four or three players, and everything works offline after the first visit.

## Run it on your computer

Install [Node.js](https://nodejs.org) 22 or newer, then:

- **Windows:** double-click `start.bat`. It installs what is missing and opens the app in your browser.
- **Other systems:** run `npm install`, then `npm run dev -- --open`.

## Build it

`npm run build` writes a finished site to `dist/`. `npm run preview` shows it at
<http://localhost:4173/fourteen/>.

## Change the texts

Every text has an English version (`en`) and a German one (`de`) next to each other.

1. In VS Code, press Ctrl+Shift+F and type a few words you see in the app. Set "files to include" to `src`.
2. Change the words and save. While `start.bat` is running, the browser shows the change right away.
3. Run `npm run format`, then `npm test`. The tests don't mind new wording. They find a broken marker or an
   English word in a German text.

If the search finds nothing:

- Apostrophes are written `’`, not `'`.
- Parts of a sentence can be markers: `{123p}` draws tiles, `[[furiten]]` and `[[furiten|the label]]` link a
  term, and `{n}` or `{name}` is filled in by the app. Search for the words in between, and keep the markers.

| What you read                             | File                                                   |
| ----------------------------------------- | ------------------------------------------------------ |
| Buttons, menus, labels, notices           | `src/content/ui.ts`                                    |
| Names of terms and yaku                   | `src/content/terms.ts`                                 |
| Names of tiles                            | `src/content/tileNames.ts`                             |
| Dictionary entries                        | `src/content/dictionary/`                              |
| Yaku descriptions                         | `src/content/yaku.ts`                                  |
| Scoring pages                             | `src/content/scoringPages.ts`                          |
| Steps of a win                            | `src/content/winCaptions.ts`                           |
| Hints and coach                           | `src/content/coach.ts`                                 |
| Blocks and goal of a practice hand        | `src/content/handBlocks.ts`                            |
| How to recognise a tile                   | `src/content/readingHooks.ts`                          |
| What to learn after a hand                | `src/content/mishaps.ts`                               |
| Notice that this is a learning tool       | `src/content/learningNotice.ts`                        |
| Rules left out of the first full game     | `src/content/simplifiedRules.ts`                       |
| Dealer, draws and Honba after a hand      | `src/content/nextHand.ts`                              |
| Lessons                                   | `src/tracks/standard/stageA.ts` to `stageF.ts`         |
| Minecraft page and lessons                | `src/tracks/craft/`                                    |
| Drills: names, questions and explanations | `src/features/drills/drills.ts` and `makers/`          |
| Credits                                   | `src/features/credits/credits.ts`                      |
| Title and description of a shared link    | `index.html` and `craft/index.html` in the main folder |

## Licences

The code is under the MIT licence. The tile art comes from
[FluffyStuff/riichi-mahjong-tiles](https://github.com/FluffyStuff/riichi-mahjong-tiles); its licence is in
`assets/tiles-src/LICENSE.md`.
