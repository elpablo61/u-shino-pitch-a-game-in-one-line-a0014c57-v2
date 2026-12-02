import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
// Pitch a Game in One Line: copies entry.txt byte-for-byte into the
// grader output directory (MAKEFUN_OUTPUT_DIR, default /output).
const entry = readFileSync(join(dir, "entry.txt"));
if (entry.length === 0) throw new Error("entry.txt is empty");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
