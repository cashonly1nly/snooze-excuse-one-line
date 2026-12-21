// Funniest One-Line Excuse for Hitting Snooze
// Deterministic, Node stdlib only, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Five more minutes, please: yesterday-me scheduled this ambush, and I refuse to take orders from that smug stranger with my face.";

// Gate: UTF-8 text, 1-200 characters, not only whitespace, one sentence.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line length ${LINE.length} outside 1-200 gate`);
}
if (!LINE.trim()) throw new Error("line is only whitespace");
if (/https?:\/\//i.test(LINE)) throw new Error("line must contain no links");
if ((LINE.match(/[.!?]/g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("line must be exactly one sentence");
}

const outputPath =
  process.argv[2] ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE + "\n", "utf8");

// Read back and verify byte-for-byte so a silent write failure cannot pass.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(LINE);
