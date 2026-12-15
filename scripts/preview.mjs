import { readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BUILD_NAME = /^fourteen-\d{12}$/;

const builds = (await readdir(join(ROOT, 'dist')).catch(() => []))
  .filter((name) => BUILD_NAME.test(name))
  .sort();
const latest = builds.at(-1);
if (!latest) throw new Error('There is no build yet. Run "npm run build" first.');

const server = await preview({
  root: ROOT,
  build: { outDir: join('dist', latest) },
  preview: { port: 4173, strictPort: true },
});
console.log(latest);
server.printUrls();
