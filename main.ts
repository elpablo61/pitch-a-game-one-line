import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  "'Patch Notes' — you are the intern who writes the changelog for a god, and every typo you ship becomes a new law of physics.\n",
  "utf8"
);
