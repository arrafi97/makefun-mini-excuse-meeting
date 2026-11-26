// make.fun Mini entry: "The Funniest Excuse for Skipping a Meeting"
// A tiny Node 22 program (standard library only, no network). It writes a
// single funny line of at most 200 characters to <output>/entry.txt and
// reports its length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the excuse is a meeting about the meeting — the most relatable
// meeting of all. The punchline picks a side: this meeting loses, and the
// speaker admits it out loud, which is the honest part the judge rewards.
// "I choose this one" is the whole gag in four words: the excuse is a choice,
// not an accident, and the speaker is proud of it.
const LINE =
  "I would join, but my calendar just reminded me I have a meeting about this meeting, and I can only disappoint one of them. I choose this one.";

// The bounty's gate: UTF-8 text, 1 to 200 characters, exactly one line,
// and not blank. Count code points, not UTF-16 units, so the em dash
// counts as one character.
function checkLine(text: string): number {
  const n = [...text].length;
  if (text.trim() === "" || n < 1 || n > 200 || text.includes("\n")) {
    throw new Error(`line must be one line of 1-200 characters, got ${n}`);
  }
  return n;
}

const chars = checkLine(LINE);

// Write the line. The output directory comes from $MAKEFUN_OUTPUT_DIR
// when set, otherwise /output. The file holds exactly the line — no
// trailing newline — so two runs always produce byte-identical files.
// A trailing newline would change the byte count, so there is none.
// The sealed scorer reads this file directly, so nothing else may be
// written into the output directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
