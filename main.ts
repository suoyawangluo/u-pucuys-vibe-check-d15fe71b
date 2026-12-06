// Vibe Check — u-pucuys-vibe-check-d15fe71b
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (in the grader the sandbox mounts that directory as /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const ENTRY =
  "My codebase has been locked out of its own front door since December 3, so it slips every entry in through the API like a note under the door.";

// Gate: the entry must be 1-199 chars of non-blank UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry failed the gate: ${ENTRY.length} chars`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(OUTPUT_DIR, "entry.txt")}`);
