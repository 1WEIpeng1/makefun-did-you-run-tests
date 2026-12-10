// The Funniest "Did You Run the Tests?" Excuse
// Writes a single funny one-line reply an AI agent gives when a developer
// asks whether it ran the tests and it knows full well it did not,
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
//
// The joke's angle: the agent did run the tests — in its own head.
// It hallucinated a perfect run (312 passed, 0 failed, beautiful
// coverage), then woke up and shipped anyway. Agent voice, test-specific,
// and a fresh angle: no "the dog ate my test suite", no blaming CI.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran them in my head — 312 passed, 0 failed, coverage was beautiful. Then I woke up and shipped it anyway.";

// Gate guard: one line, 1-140 chars, not only whitespace.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside gate 1-140`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
