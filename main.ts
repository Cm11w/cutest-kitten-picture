// Cutest Kitten Picture Showdown — make.fun entry.
// Writes one kitten picture to /output/entry.png.
// The picture ships with the entry (kitten.png beside this file);
// the program copies its exact bytes, so every run is byte-identical.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "kitten.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

// Fail loudly rather than ship a broken picture: the asset must be a
// whole PNG (signature + IHDR) within the gate's 1 MiB cap.
const bytes = readFileSync(source);
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngSignature.every((b, i) => bytes[i] === b);
if (!isPng || bytes.length > 1_048_576) {
  throw new Error(`kitten.png is not a valid gate-sized PNG (${bytes.length} bytes)`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target}`);
