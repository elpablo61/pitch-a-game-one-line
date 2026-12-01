// Pitch a Game in One Line — entry V10 (124 chars, within the 1–140 gate).
// The program writes exactly one line to /output/entry.txt: the pitch itself.
// No input, no clock, no randomness — the output is fully deterministic.
import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  "'Patch Notes' — you are the intern who writes the changelog for a god, and every typo you ship becomes a new law of physics.\n",
  "utf8"
);
