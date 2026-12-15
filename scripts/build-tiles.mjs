import { mkdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE_DIR = join(ROOT, 'assets', 'tiles-src');
const OUTPUT_DIR = join(ROOT, 'public', 'tiles');

const WIDTH = 180;
const HEIGHT = 240;
const SOURCE_WIDTH = 300;
const DENSITY = (72 * WIDTH * 2) / SOURCE_WIDTH;

const TILE_SETS = { regular: 'Regular', black: 'Black' };
const SUITS = { m: 'Man', p: 'Pin', s: 'Sou' };
const HONORS = ['Ton', 'Nan', 'Shaa', 'Pei', 'Haku', 'Hatsu', 'Chun'];

function faceSources() {
  const faces = {};
  for (const [suit, name] of Object.entries(SUITS)) {
    for (let rank = 1; rank <= 9; rank++) faces[`${rank}${suit}`] = `${name}${rank}`;
    faces[`0${suit}`] = `${name}5-Dora`;
  }
  HONORS.forEach((name, index) => {
    faces[`${index + 1}z`] = name;
  });
  return faces;
}

async function rasterize(sourceSet, name) {
  const svg = await readFile(join(SOURCE_DIR, sourceSet, `${name}.svg`));
  return sharp(svg, { density: DENSITY }).resize(WIDTH, HEIGHT, { fit: 'fill' }).png().toBuffer();
}

async function buildTileSet(outputName, sourceSet) {
  const outputDir = join(OUTPUT_DIR, outputName);
  await mkdir(outputDir, { recursive: true });

  await Promise.all(
    Object.entries(faceSources()).map(async ([code, source]) => {
      const face = await rasterize(sourceSet, source);
      await sharp(face)
        .webp({ quality: 88, alphaQuality: 90, effort: 6 })
        .toFile(join(outputDir, `${code}.webp`));
    }),
  );
}

for (const [outputName, sourceSet] of Object.entries(TILE_SETS)) {
  await buildTileSet(outputName, sourceSet);
}
