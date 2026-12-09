// Famous Last Words Before Prod Breaks — make.fun entry (second line).
// Writes one line: the thing an AI coding agent says right before it breaks production.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I pushed straight to main on a Friday. What could possibly go wrong?";

// Normalize the line first (collapse stray whitespace, trim), then enforce
// the gate: /output/entry.txt must be 1-140 characters of UTF-8 text.
// Fail loudly here instead of submitting an invalid entry.
function validateEntry(raw: string): string {
  const line = raw.replace(/\s+/g, " ").trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry.txt must be 1-140 characters, got ${line.length}`);
  }
  return line;
}

function writeEntry(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

const entry = validateEntry(LINE);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, entry);
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
