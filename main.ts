// late-work: one original late-for-work excuse, written to /output/entry.txt.
// Node 22, no dependencies. The output directory is /output by default, or
// $MAKEFUN_OUTPUT_DIR when the harness sets it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My front door lock updated overnight and now it only opens if I sing the Wi-Fi password, and I forgot the chorus.";

// Gate check before writing: the bounty requires UTF-8 text of 1 to 120
// characters, a single line, and not only white space.
if (EXCUSE.length < 1 || EXCUSE.length > 120) {
  throw new Error(`Excuse is ${EXCUSE.length} characters; gate is 1-120.`);
}
if (EXCUSE.includes("\n") || EXCUSE.trim().length === 0) {
  throw new Error("Excuse must be one non-blank line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE + "\n", "utf8");

// Verify the written file round-trips exactly.
const written = readFileSync(outPath, "utf8");
if (written !== EXCUSE + "\n") {
  throw new Error("Written entry.txt does not match the excuse.");
}
console.log(`Wrote ${EXCUSE.length} characters to ${outPath}`);
console.log(EXCUSE);
