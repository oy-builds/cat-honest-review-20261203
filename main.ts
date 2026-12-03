// One Line Only: Your Cat's Honest Review of You
// Writes the honest review a cat would give its human to /output/entry.txt.
// Deterministic: the same single line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Two stars: he keeps my laptop warm all day, then ruins it by typing on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
