// Reheated Lasagna Verdict — make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
//
// Writes one single sentence — an unpopular food opinion that could start
// an argument at any dinner table — to /output/entry.txt
// (1-180 chars, UTF-8, one sentence).
//
// The hook: reheating improves lasagna. The line trusts only lasagna that
// has been reheated at least three times and dismisses anything fresher as
// pasta with commitment issues — a fresh take nobody at the table has heard,
// and everyone with a family lasagna has a stake in it. The joke lands in
// the last few words.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I only trust a lasagna that's been reheated at least three times — anything less is just pasta with commitment issues.";

// Gate guard: the competition accepts a single sentence of 1-180 chars.
// Reject anything outside that range instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`Entry line must be 1-180 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
