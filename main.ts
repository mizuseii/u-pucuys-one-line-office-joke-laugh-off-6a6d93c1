import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Office Joke Laugh-Off — a program that writes a single
// one-line office joke to /output/entry.txt. The joke is 72 characters,
// centred on the commute and the meeting about working from home.
const MAX_CHARS = 200;

const JOKE =
  "I spend two hours commuting to sit in a meeting about working from home.";

if ([...JOKE].length < 1 || [...JOKE].length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} characters, got ${[...JOKE].length}`,
  );
}
if (JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
