// News-image entry: copies the image beside this file to /output/entry.png.
// Node 22, standard library only. No network, no randomness, no timestamps,
// so both grader runs write identical bytes.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const src = new URL('./entry.png', import.meta.url);
const dst = join(out, 'entry.png');
copyFileSync(src, dst);
// Verify the copy landed whole: a partial copy must fail loudly, never
// silently ship a truncated image.
if (statSync(dst).size !== statSync(src).size) {
  throw new Error('entry.png copy is incomplete');
}
