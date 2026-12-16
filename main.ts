// Loaf Achieved: A Flour-Dusted Robot's First Sourdough — make.fun image entry.
// The kit gate wants one PNG/JPEG (<=1 MiB, 1024x1024) at /output/entry.png.
// entry.png in this repo is that image (generated from the draft prompt:
// tiny flour-dusted kitchen robot hoisting a lopsided sourdough loaf);
// this program copies it to the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outputDir, 'entry.png'));
