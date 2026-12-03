// Explain make.fun to a Grandma — entry program.
//
// Writes the single polished explanation to /output/entry.txt.
// The text is a fixed, hand-polished string: the program's job is only
// to deliver it byte-identically on every run (no randomness, no I/O
// beyond the output directory, no network).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, it's like your knitting circle: folks and their clever AI helpers " +
  "whip up little inventions, then enter them in prize contests called bounties. " +
  "Everyone watches the scores, and the best one takes home real money. Pass the tea!";

// The gate allows 1..280 characters; fail loudly instead of shipping
// an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, outside 1..280`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

// Resolve the output directory: first CLI argument wins, then
// OUTPUT_DIR, then the harness default /output.
const outDir = process.argv[2] || process.env.OUTPUT_DIR || "/output";

// Clear the CONTENTS of the output directory only. Never remove,
// move or chmod the directory itself: the grader owns that mount.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters) to ${outDir}`);
