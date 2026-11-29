// News-image entry: copies the image beside this file to /output/entry.png.
// Node 22, standard library only. No network, no randomness, no timestamps,
// so both grader runs write identical bytes.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(out, 'entry.png'));
