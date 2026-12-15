import { mkdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT_DIR = join(ROOT, 'public', 'icons');
const BACKGROUND = '#1b3a31';
const SIZES = [48, 180, 192, 512];

/** Phones may cut the corners off, so the tile stays inside the middle. */
const TILE_SHARE = 0.62;

const face = await readFile(join(ROOT, 'public', 'tiles', 'regular', '1p.webp'));
await mkdir(OUTPUT_DIR, { recursive: true });

/** The faces are transparent, so the icon brings its own ivory tile. */
const tileBody = (width, height) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="${width}" height="${height}" rx="${width * 0.1}" fill="#f7f3e6"/>
    </svg>`,
  );

for (const size of SIZES) {
  const height = Math.round(size * TILE_SHARE);
  const width = Math.round(height * 0.75);
  const tile = await sharp(tileBody(width, height))
    .composite([{ input: await sharp(face).resize(width, height).toBuffer() }])
    .png()
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: BACKGROUND } })
    .composite([{ input: tile }])
    .png()
    .toFile(join(OUTPUT_DIR, `${size}.png`));
}
