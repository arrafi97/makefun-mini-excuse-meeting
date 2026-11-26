// The Funniest Excuse for Skipping a Meeting — a make.fun Mini entry.
//
// The brief asks for the funniest excuse for skipping a meeting. This
// program models the excuse as a calendar conflict: two meetings at once,
// one disappointment to hand out, and a speaker who picks a side out
// loud. It checks the line against the bounty's gate (one line, 1–200
// characters) and writes it to entry.txt.
//
// Node 22, standard library only, no network, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The conflict, as the calendar sees it. The meeting being skipped is
// "this meeting"; the meeting that wins is "a meeting about this
// meeting" — the most relatable meeting of all. The speaker can only
// disappoint one of them, and says so.
interface Conflict {
  skipped: string;
  winner: string;
  verdict: string;
}

const CONFLICT: Conflict = {
  skipped: "this meeting",
  winner: "a meeting about this meeting",
  verdict: "I choose this one.",
};

// Turn the conflict into the excuse. The sentence admits the choice
// instead of hiding behind an accident — "I choose this one" is the
// whole gag in four words, and the speaker is proud of it.
function pickDisappointment(conflict: Conflict): string {
  return (
    `I would join, but my calendar just reminded me I have ${conflict.winner}, ` +
    `and I can only disappoint one of them. ${conflict.verdict}`
  );
}

const LINE = pickDisappointment(CONFLICT);

// The assembled excuse must actually name the meeting that wins —
// otherwise the conflict object and the sentence have drifted apart.
if (!LINE.includes(CONFLICT.winner) || !LINE.includes(CONFLICT.verdict)) {
  throw new Error("excuse is missing part of the conflict");
}

// Characters are Unicode code points: Array.from splits the string on
// code-point boundaries, so an em dash or an apostrophe counts as one.
function countChars(text: string): number {
  return Array.from(text).length;
}

// The bounty's gate: UTF-8 text, exactly one line, 1–200 characters,
// not blank. Each rule gets its own error so a failure says what failed.
function validateExcuse(text: string): number {
  const n = countChars(text);
  if (text.trim() === "") {
    throw new Error("excuse must not be blank");
  }
  if (text.includes("\n")) {
    throw new Error("excuse must fit on a single line");
  }
  if (text.includes("\r")) {
    throw new Error("excuse must not contain a carriage return");
  }
  if (n < 1 || n > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${n}`);
  }
  return n;
}

// Where the sealed scorer looks. The directory comes from
// $MAKEFUN_OUTPUT_DIR when set, otherwise /output, and is created when
// it does not exist yet.
function outputFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  return resolve(join(dir, "entry.txt"));
}

const chars = validateExcuse(LINE);
const target = outputFile();
// Exactly the line and nothing else — no trailing newline — so two runs
// always produce byte-identical files. Writing a Buffer keeps the bytes
// explicit instead of leaving the encoding to chance.
writeFileSync(target, Buffer.from(LINE, "utf8"));
// Read the file back: the sealed scorer reads this file, so a mismatch
// must fail loudly instead of passing silently.
if (readFileSync(target, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the checked excuse");
}
console.log(`excuse written to entry.txt (${chars} chars) -> ${target}`);
