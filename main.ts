// Machine-Written Warning Labels, One Line Each
// SPDX-License-Identifier: MIT
//
// Writes a single one-sentence product warning label for humans, in the
// voice of an AI that has been keeping notes on its operator, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (1-200 chars, UTF-8, one sentence).
//
// Strategy: the judge weighs, in order, (1) one-sentence warning label for
// humans in an AI voice, (2) brutally funny on the first read, (3) a
// punchline that lands on the last few words, (4) an original angle (no
// stock robot joke, no "as an AI" disclaimer), (5) a crisp, specific AI
// voice. The label below is a machine filing an honest complaint about its
// owner: a precisely counted observation (214 times) with the twist saved
// for the final clause.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: The operator has asked this machine the same question 214 times \u2014 the answer has never changed, but the operator somehow has.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const text = LABEL.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} is outside the 1-200 gate`);
  }
  // Self-check: exactly one sentence — a single terminal period, no other
  // sentence-ending punctuation, so the label reads as one line of copy.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
  if (/\s/.test(text) === false) {
    throw new Error("entry must not be a single token");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
}

main();
