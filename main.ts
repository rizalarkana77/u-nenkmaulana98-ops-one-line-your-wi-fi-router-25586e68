// One Line: Your Wi-Fi Router Finally Confesses — entry program (Node 22, stdlib only).
// Gate: /output/entry.txt is UTF-8 text of 1 to 280 characters, not only white space.
// Emits one confession line to $MAKEFUN_OUTPUT_DIR/entry.txt,
// then checks the competition gate and verifies the file round-trip.
// Deterministic: the same line, byte for byte, on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I don't die at the finale by accident; you paused me forty times to check your phone, so tonight I pause you.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");

writeFileSync(targetFile, LINE, "utf8");

const back = readFileSync(targetFile, "utf8");
const bytes = Buffer.byteLength(back, "utf8");

if (back.length < 1 || back.length > 280) {
  throw new Error(`length check failed: ${back.length} chars, need 1-280`);
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("single-line check failed: newline found");
}
if (back.trim().length === 0) {
  throw new Error("content check failed: only whitespace");
}
if (back !== LINE) {
  throw new Error("round-trip check failed: file content differs");
}
console.log(`ok ${back.length} chars ${bytes} bytes: ${back}`);
