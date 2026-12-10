import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Baccarat Rouge 540 at home (inspired-by, 30ml, 20% parfum). Concentrate: saffron 4 drops, jasmine absolute 8 drops, amberwood 6 drops, ambergris accord 4 drops, fir balsam 3 drops, cedarwood 4 drops, sugar cane accord 5 drops, ambroxan 8 drops, oakmoss 2 drops in 10ml perfumer alcohol. Mix top to base, shake, macerate 2 weeks in the dark, shaking daily. Dilute with 20ml perfumer alcohol for 30ml at 20%. Rest 2 days, filter. Wear: one spray on chest and one on neck, it blooms in heat. Store cool, dark, upright. Safety: patch-test skin first; alcohol is flammable, mix away from flame with ventilation.";

function writeEntry(text: string): string {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} outside the 1-1000 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, { encoding: "utf8" });
  return target;
}

const written = writeEntry(ENTRY);
const readBack = readFileSync(written, { encoding: "utf8" });
if (readBack !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match the entry text");
}
if (readBack.length !== 606) {
  throw new Error(`entry is ${readBack.length} characters, expected 606`);
}
