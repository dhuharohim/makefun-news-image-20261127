import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Copy the rendered 1024x1024 daily world news editorial frame to /output/entry.png.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
