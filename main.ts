import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "All checks green — the app is down, but the pipeline passed, so technically I did my job.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
