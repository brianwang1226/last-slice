import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "You ate six of us, left me the cold corner, and now you close the lid like I chose to stay.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
