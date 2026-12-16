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

## Licences

The code is under the MIT licence. The tile art comes from
[FluffyStuff/riichi-mahjong-tiles](https://github.com/FluffyStuff/riichi-mahjong-tiles); its licence is in
`assets/tiles-src/LICENSE.md`.
