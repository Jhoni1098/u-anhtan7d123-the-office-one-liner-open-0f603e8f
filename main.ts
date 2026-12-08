// The Office One-Liner Open — entry program.
// Writes one original office-life joke (a single line, well under 200
// characters) to /output/entry.txt and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const JOKE =
  "Our meeting room is called 'Transparency' — frosted glass, locked door, and a calendar that only ever says 'busy'.";

// The gate requires 1-280 characters, a single line, and real content.
// We aim well under 200 characters so the line stays short and quotable.
function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`joke must be 1-199 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("joke must not start or end with whitespace");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("joke must not contain runs of whitespace");
  }
  // One sentence: a single terminal full stop and no other sentence ends.
  const ends = (text.match(/[.!?]/g) ?? []).length;
  if (ends !== 1 || !text.endsWith(".")) {
    throw new Error(`joke must be exactly one sentence, got ${ends} terminators`);
  }
}

function main(): void {
  validate(JOKE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE, "utf8");
  console.log(JOKE);
  console.log(`(${JOKE.length} characters)`);
}

main();
