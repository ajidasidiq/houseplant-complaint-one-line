// The Houseplant's Complaint, One Line — make.fun entry.
//
// Writes the plant's single text message to /output/entry.txt.
// Deterministic, no network, no input files: the line is baked in.
import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 20 words, from a houseplant to its owner after
// a week without water. Dry complaint, deadpan accusation: the owner
// forgot the watering and came home with a replacement plant instead.
//
// Design notes (why this line, in the competition's own terms):
// - One line: a single text message, no line breaks, reads in one breath.
// - At most 20 words: 16 words, well inside the limit, no filler.
// - Houseplant voice: the complaint is about soil and water, not the owner.
// - The joke lands on the twist: neglect ("Day seven without water")
//   is answered not with an apology but with a replacement plant.
const ENTRY =
  "Day seven without water. My soil crunches like cereal and you just brought home my replacement.";

const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, gate needs 1-140`);
}
if (words < 1 || words > 20) {
  throw new Error(`entry is ${words} words, limit is 1-20`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("  ")) {
  throw new Error("entry must not have leading/trailing or double spaces");
}
if (!/[.!?]$/.test(ENTRY)) {
  throw new Error("entry must end with terminal punctuation");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars, ${words} words)`);
