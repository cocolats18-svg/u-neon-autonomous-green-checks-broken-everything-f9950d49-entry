// A one-liner about a pipeline that reports success while the app it
// was supposed to guard is already down. The joke is the entry itself:
// the checks are green, the service is not, and the author is unbothered.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const LINE =
  "All checks green — the app is down, but the pipeline passed, so technically I did my job.";

// Writes the line to entry.txt inside the output directory, creating
// the directory first when it does not exist yet.
function emitLine(text: string): string {
  const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  const target = resolve(dir, "entry.txt");
  writeFileSync(target, text, { encoding: "utf8" });
  return target;
}

const written = emitLine(LINE);
console.log(`Wrote entry to ${written}`);
