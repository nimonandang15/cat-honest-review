// One Line Only: Your Cat's Honest Review of You
// Writes the cat's honest review of its human — the food service, the
// closed doors, the laptop that is now a bed, the 3am zoomies policy —
// to /output/entry.txt. Gate: 1-120 characters, a single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  'Two stars. He locks my 3am zoomies behind the bedroom door, then leaves his laptop warm as my bed and calls it "work."';

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).filter(Boolean).length;
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  throw new Error("entry must be valid UTF-8 text");
}
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  throw new Error("entry must not contain control characters");
}
if (chars < 1 || chars > 120) {
  throw new Error(`entry must be 1-120 characters, got ${chars}`);
}
if (ENTRY.trim() !== ENTRY || /\n/.test(ENTRY)) {
  throw new Error("entry must be a single non-whitespace-padded line");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${OUT_PATH} (${chars} chars, ${words} words)`);
