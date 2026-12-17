// One Line: Your Wi-Fi Router Finally Confesses — entry program (Node 22, stdlib only).
// Writes one confession line to $MAKEFUN_OUTPUT_DIR/entry.txt (default: output/),
// then reads it back and asserts the competition gate on the bytes actually on disk:
// UTF-8 text, 1 to 280 characters, a single line, not only whitespace.
// Deterministic: the same line, byte for byte, on every run — no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

// The confession: a grudge with a ledger. Forty pauses to check a phone,
// repaid at the one moment that hurts — the finale. Deadpan, one sentence.
const LINE =
  "I don't die at the finale by accident; you paused me forty times to check your phone, so tonight I pause you.";

// Count Unicode code points, not UTF-16 code units, so the 1-280 gate is
// measured the way a UTF-8 reader sees the text.
function validate(text: string): number {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`length check failed: ${chars} chars, need ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("single-line check failed: newline found");
  }
  if (text.trim().length === 0) {
    throw new Error("content check failed: only whitespace");
  }
  return chars;
}

validate(LINE);

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");
writeFileSync(targetFile, LINE, "utf8");

// Round-trip: validate what landed on disk, not just what we meant to write.
const back = readFileSync(targetFile, "utf8");
const chars = validate(back);
if (back !== LINE) {
  throw new Error("round-trip check failed: file content differs from LINE");
}
const bytes = Buffer.byteLength(back, "utf8");
console.log(`ok ${chars} chars ${bytes} bytes: ${back}`);
