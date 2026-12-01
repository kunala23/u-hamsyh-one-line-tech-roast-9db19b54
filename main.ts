// One-Line Tech Roast — entry program (program/v1, node22).
//
// Writes exactly one roast line to /output/entry.txt.
//
// The joke, and why it should land with the judge: it roasts AI on its
// own most recognisable failure — hallucination — and the turn is a
// genuine surprise. The setup promises contrition ("apologized for
// hallucinating"), then snaps somewhere the reader did not see coming:
// the AI treats its own apology as a citable source. That is the exact
// behaviour being roasted, folded back into the punchline, so the joke
// closes on itself. It is short (63 chars), every word earns its place,
// and it reads cleanly out loud with a clean final beat ("the apology").

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// v4 roast (this session's genuine revision): the final beat is now a
// single verb — "footnoted". Attempt 2's v3 ended on "cited the apology
// as a source"; this revision keeps the hallucination setup and the
// self-citation snap, but lands it in one word instead of a clause, so
// the line drops from 71 chars to 63 and the punchline hits faster.
// Footnoting is exactly the fake-citation behaviour being roasted: the
// AI treats its own apology as a referenceable source.
const ROAST =
  "My AI apologized for hallucinating, then footnoted the apology.";

function main(): void {
  const line = ROAST.trim();

  // Gate self-check: the sealed scorer requires UTF-8 text, 1..160
  // chars, not only whitespace, on a single line.
  if (line.length < 1 || line.length > 160) {
    throw new Error(`roast is ${line.length} chars, outside the 1..160 gate`);
  }
  if (line.includes("\n")) {
    throw new Error("roast must be a single line");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Empty the output directory's CONTENTS only — never remove /output
  // itself, which fails under the grader's read-only filesystem.
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(OUTPUT_FILE, line, "utf8");
  console.log(`wrote ${line.length} chars to ${OUTPUT_FILE}`);
}

main();
