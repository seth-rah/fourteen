import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { runnerImport } from 'vite';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const WIDTH = 1200;
const HEIGHT = 630;
const BLOCK = 105;
const GROUND = HEIGHT - BLOCK;

const { module } = await runnerImport(join(ROOT, 'src/tracks/craft/sprites.ts'));

const spriteAt = async (id, x, y, size = BLOCK) => ({
  input: await sharp(Buffer.from(decodeURIComponent(module.spriteUrl(id).split(',')[1])), {
    density: 72 * 8,
  })
    .resize(size, size, { kernel: 'nearest' })
    .png()
    .toBuffer(),
  left: x,
  top: y,
});

const stars = [
  [90, 80],
  [260, 170],
  [430, 60],
  [610, 130],
  [700, 40],
  [820, 190],
  [1120, 250],
]
  .map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="8" fill="#dfe6f5"/>`)
  .join('');

const sky = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
    <defs><linearGradient id="dusk" x2="0" y2="1">
      <stop offset="0" stop-color="#111a33"/><stop offset="0.7" stop-color="#3b3a63"/>
      <stop offset="1" stop-color="#c8734a"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#dusk)"/>${stars}
    <rect x="960" y="70" width="110" height="110" fill="#eceadb"/>
    <rect x="985" y="95" width="28" height="28" fill="#cfcdbb"/>
  </svg>`,
);

const ground = Array.from({ length: Math.ceil(WIDTH / BLOCK) }, (_, column) =>
  spriteAt('dirt', column * BLOCK, GROUND),
);
const scene = [
  spriteAt('cobblestone', 0, GROUND - BLOCK),
  spriteAt('cobblestone', 0, GROUND - 2 * BLOCK),
  spriteAt('cobblestone', BLOCK, GROUND - BLOCK),
  spriteAt('bread', 270, GROUND - 190, 190),
  spriteAt('bed', 505, GROUND - 190, 190),
  spriteAt('stone-pickaxe', 740, GROUND - 200, 190),
  spriteAt('chest', 1000, GROUND - BLOCK),
];

await sharp(sky)
  .composite(await Promise.all([...ground, ...scene]))
  .png({ palette: true })
  .toFile(join(ROOT, 'public/craft-preview.png'));

const icon = await spriteAt('stone-pickaxe', 0, 0, 64);
await sharp(icon.input).toFile(join(ROOT, 'public/craft-icon.png'));
