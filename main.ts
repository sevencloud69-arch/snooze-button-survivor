// EVICTED AT 6:30 — a four-star review of the clock that rents back my sleep.
// Mock-judge winner C of 5 original candidates (drafts-mockjudge-20261220a.md).
// 115 of 140 gate characters. Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★★★☆ It doesn't wake you; it evicts you from sleep at 6:30, then " +
  "sells you nine-minute extensions like a landlord.";

if (review.length > 140 || review.includes("\n")) throw new Error("review breaks the 140-char one-line gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote ${review.length} chars to entry.txt`);
