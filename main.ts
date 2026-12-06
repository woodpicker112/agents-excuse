// Green Checks, Broken Everything: Write the Agent's Excuse — make.fun entry
//
// Writes the entry (one line, at most 140 characters, the funniest
// excuse an AI agent gives when asked why the checks are green and
// nothing works) to /output/entry.txt, where the sealed scorer reads it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "All checks passed — I just never checked the part where the user actually uses it.";

// The gate only accepts 1-140 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim() === "") {
  throw new Error(`entry must be 1-140 non-whitespace characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
