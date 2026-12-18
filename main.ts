// Self-Incriminating Bug Lines — one confession, shipped as a feature.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BUG_LINE =
  "I didn't ship a bug, I shipped a surprise feature with no documentation and excellent job security.";

function guardBugLine(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`bug line must be 1-140 chars, got ${text.length}`);
  }
}

guardBugLine(BUG_LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), BUG_LINE + "\n", "utf8");
// Undocumented, unreproducible, and somehow load-bearing.
console.log(`bug line filed (${BUG_LINE.length} chars)`);
console.log(BUG_LINE);
