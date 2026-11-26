import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Saturn is now 'The Pool Toy' — the only planet light enough to float in a bathtub, if you can find a tub that big.";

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
