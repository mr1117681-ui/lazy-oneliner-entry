// The Funniest Lazy One-Liner
// Writes a single lazy one-liner (100-200 characters) to the harness
// output directory. Deterministic, no network, no wall clock.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I told my smart speaker to turn off the lights, then realized I was too lazy to say please, so now I just sit in the dark out of spite.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The gate refuses anything outside 1-200 characters, so refuse to
// write a bad line rather than ship an invalid entry.
if (line.length < 1 || line.length > 200) {
  throw new Error(`one-liner is ${line.length} characters, must be 1-200`);
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
// The grader reads outputs as another user: leave the file world-readable.
chmodSync(entryPath, 0o644);
