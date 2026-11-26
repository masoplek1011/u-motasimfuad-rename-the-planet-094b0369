import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Saturn is now 'The Pool Toy' — less dense than water, so the ringed giant would bob across the waves like a giant inflatable duck.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  process.exit(1);
}

const outPath = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
  : "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
