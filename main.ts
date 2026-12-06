import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "You ate six of us, left me the cold corner, and now you close the lid like I chose to stay.";
// Gate from the kit's competition.yaml: entry.txt must be 1-140 chars. Last slice, still waiting, lid half open.
// One line, one slice, no encore.
const chars = [...line].length;
if (chars < 1 || chars > 140) throw new Error(`entry is ${chars} chars, gate is 1-140`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
