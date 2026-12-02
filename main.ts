// Last words of a phone at 1% battery — variant C: found-phone note.
// The program writes the single line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function gate(line: string, min: number, max: number): void {
  if (line.length < min || line.length > max) {
    throw new Error(`line is ${line.length} chars, gate is ${min}-${max}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only white space");
  }
}

const foundPhoneNote =
  "If anyone finds this phone, my owner is the one crying at a black screen. I held 4,096 photos of his lunch. None of his family.";

// The gate is 1-200 characters: the note must fit on one dying screen.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

gate(foundPhoneNote, MIN_CHARS, MAX_CHARS);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, foundPhoneNote, "utf8");

const roundTrip = readFileSync(file, "utf8");
if (roundTrip !== foundPhoneNote) {
  throw new Error("entry.txt round-trip failed");
}
console.log(`entry.txt written: ${roundTrip.length} characters`);
