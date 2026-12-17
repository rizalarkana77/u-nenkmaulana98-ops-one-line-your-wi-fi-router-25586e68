// One Line: Your Wi-Fi Router Finally Confesses
// ------------------------------------------------
// Entry program for the make.fun one-line competition (Node 22, stdlib only).
//
// Contract:
//   * Write exactly one confession line to entry.txt inside the directory
//     named by MAKEFUN_OUTPUT_DIR, falling back to ./output when unset.
//   * The line is 1 to 280 characters, a single line, not only whitespace.
//   * Output is deterministic: identical bytes on every run, UTF-8 encoded,
//     with no trailing newline appended.
//   * After writing, the file is read back from disk and re-validated, so
//     what is checked is what actually landed, not what was intended.
//
// The confession itself is a grudge with a ledger. Forty pauses to check a
// phone during other people's scenes, repaid at the one moment that hurts
// most: the finale. Deadpan, one sentence, cause and effect in a single
// breath — the router does not malfunction, it retaliates, and it kept count.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

/** Inclusive character bounds imposed by the competition gate. */
const MIN_CHARS = 1;
const MAX_CHARS = 280;

/**
 * The confession line.
 *
 * Kept as a single literal so the exact bytes are reviewable at a glance:
 * no concatenation, no templating, no runtime variation of any kind.
 */
const LINE =
  "I don't die at the finale by accident; you paused me forty times to check your phone, so tonight I pause you.";

/**
 * Validate a candidate entry against the competition gate.
 *
 * Length is counted in Unicode code points rather than UTF-16 code units,
 * so the 1-280 window is measured the way a UTF-8 reader sees the text.
 * Beyond the gate itself, three stricter rules keep the artifact clean:
 *
 *   * Single line: no CR or LF anywhere in the text.
 *   * No padding: leading or trailing whitespace is rejected, so the
 *     file never carries invisible bytes around the confession.
 *   * No control characters: C0 controls and DEL are rejected outright,
 *     since a one-line confession has no business containing them and
 *     they would only confuse downstream UTF-8 readers.
 *
 * The text must also contain something other than whitespace.
 *
 * Returns the character count on success; throws with a specific reason
 * on the first rule that fails.
 */
function validate(text: string): number {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `length check failed: ${chars} chars, need ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("single-line check failed: newline found");
  }
  if (text !== text.trim()) {
    throw new Error("padding check failed: leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("content check failed: control character found");
  }
  if (text.trim().length === 0) {
    throw new Error("content check failed: only whitespace");
  }
  return chars;
}

/**
 * Resolve where entry.txt belongs.
 *
 * MAKEFUN_OUTPUT_DIR wins when set (the competition harness points it at
 * /output); otherwise the line lands in ./output next to wherever the
 * program is invoked from, which keeps local runs self-contained.
 */
function outputFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  return join(dir, "entry.txt");
}

/**
 * Write the confession to disk, creating the output directory first.
 *
 * The directory creation is recursive and idempotent, so repeated runs
 * and pre-existing directories are both fine. The write itself is a
 * single UTF-8 write of the literal line: no newline, no BOM, no
 * platform-dependent line-ending translation.
 */
function writeEntry(file: string): void {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, LINE, "utf8");
}

/**
 * Round-trip check: read entry.txt back and validate the bytes on disk.
 *
 * This guards against silent truncation, encoding surprises, or a stale
 * file from an earlier run masquerading as this run's output. The bytes
 * read back must pass the same gate as the source literal and must match
 * it exactly, character for character.
 *
 * Returns the character and byte counts of the verified file content.
 */
function verifyEntry(file: string): { chars: number; bytes: number } {
  const back = readFileSync(file, "utf8");
  const chars = validate(back);
  if (back !== LINE) {
    throw new Error("round-trip check failed: file content differs from LINE");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  return { chars, bytes };
}

/**
 * Program entry point.
 *
 * Order matters: validate the literal before touching the filesystem,
 * so a bad line fails fast without leaving a partial artifact behind.
 * Then write, then verify from disk, then report one summary line with
 * the character count, byte count, and the confession itself.
 */
function main(): void {
  validate(LINE);
  const file = outputFile();
  writeEntry(file);
  const { chars, bytes } = verifyEntry(file);
  console.log(`ok ${chars} chars ${bytes} bytes: ${LINE}`);
}

main();
