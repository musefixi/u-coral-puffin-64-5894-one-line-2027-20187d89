import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor: directory containing this file (kept for path stability).
const here = dirname(fileURLToPath(import.meta.url));
void here;

const line =
  "In 2027, Bitcoin crosses $250,000, and the banks that called it a scam will sell it back to you with a straight face.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
process.stdout.write(line, "utf8");
