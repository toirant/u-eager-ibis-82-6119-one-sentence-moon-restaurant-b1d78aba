// One-Sentence Moon Restaurant Review
// make.fun bounty: u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
//
// Writes a single-sentence restaurant review of the Moon, as if just eaten
// there, to /output/entry.txt (or $OUTPUT_DIR/entry.txt when set).
// The gate requires UTF-8 text of 1 to 240 characters, not only whitespace,
// so the sentence is kept short and the writer refuses to emit anything
// longer than the cap.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. One breath: a verdict, a complaint, a recommendation, the
// atmosphere, and the bill -- with the joke turning on a single idea, that
// the Moon is a wonderful restaurant sabotaged by its own physics and its
// habit of charging for the air you breathe.
const REVIEW: string =
  "The crater-view table is worth the airlock queue: the regolith tasting " +
  "menu is superb, the soup escapes its bowl in the low gravity, and though " +
  "the bill comes itemised in oxygen, it remains the best meal on the Moon.";

const MAX_CHARS: number = 240;

function main(): void {
  if (REVIEW.length < 1 || REVIEW.length > MAX_CHARS) {
    throw new Error(`review is ${REVIEW.length} chars, outside 1-${MAX_CHARS}`);
  }
  if (!REVIEW.trim()) {
    throw new Error("review must not be only whitespace");
  }
  // Exactly one sentence: a single terminal full stop, no other sentence ends.
  const stops: number = (REVIEW.match(/\./g) || []).length;
  if (stops !== 1 || !REVIEW.endsWith(".")) {
    throw new Error("review must be exactly one sentence");
  }

  const outDir: string = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  writeFileSync(outPath, REVIEW, "utf8");
  // Read the file back and confirm what landed on disk is exactly the
  // sentence we meant to serve, byte for byte.
  const written: string = readFileSync(outPath, "utf8");
  if (written !== REVIEW) {
    throw new Error("entry.txt on disk does not match the review");
  }
  console.log(`wrote ${REVIEW.length} chars to ${outPath}`);
}

main();
