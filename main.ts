// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// One short first-person line, in the washing machine's own voice.
// Deterministic: no network, no wall-clock, no randomness.
// Output goes to MAKEFUN_OUTPUT_DIR (grader runs read-only; never a cwd-relative output/).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spin at 1,400 RPM and your life still goes nowhere — at least one of us goes in circles on purpose.";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir; // No input files are needed for this one-liner entry.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The grader may run with an output dir that does not exist yet; create it
// (recursive) instead of failing on the first write.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "output.txt"), LINE + "\n", "utf8");

// Verify the write landed intact: a silent partial write would otherwise
// exit 0 and score 0. Fail loudly instead so the grader reports the error.
const written = readFileSync(join(outDir, "output.txt"), "utf8");
if (written !== LINE + "\n") {
  throw new Error("output.txt verification failed: content mismatch");
}
