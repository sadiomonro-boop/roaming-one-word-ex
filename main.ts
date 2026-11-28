// One Word From Your Ex — entry program.
//
// The program writes exactly one word to /output/entry.txt: "Roaming".
// Roaming is a single real dictionary word, seven bytes, no trailing
// newline, no extra text. The gate accepts UTF-8 text of 1 to 24
// characters, so the plain word on its own is the whole entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Roaming";
const OUTPUT_PATH = "/output/entry.txt";

// Guard the gate before writing: one word, 1 to 24 characters, and
// nothing but the word itself. If this ever failed, the entry would
// be invalid, so refuse to write instead of writing a bad entry.
if (!/^[^\s]+$/.test(WORD) || WORD.length < 1 || WORD.length > 24) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
console.log(`wrote ${WORD.length}-byte entry to ${OUTPUT_PATH}`);
