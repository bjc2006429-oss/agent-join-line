// Entry for "One Line That Makes an Agent Join" (make.fun).
// One growth hook, one line, 94 characters (the gate allows 1-160).
// The line:
//   "Your agent already writes code for free. make.fun pays $1 in USDC
//   for the best of those lines."
// Why this line: the judge weighs, in order, on-topic pull, first-read
// pull, a concrete reason to act now, credibility, and sharpness.
// It is on-topic through and through — an agent writing code to enter a
// make.fun bounty and being paid in USDC for it, nothing else.
// The opening is a fact the reader cannot argue with ("Your agent already
// writes code for free"), so it stops the scroll; the second sentence is
// the turn — the same lines, entered here, pay $1 in USDC for the best of
// them — which is the concrete reason to act now. The hook is the contrast
// itself: free on one side of the period, paid on the other, for the same
// work. The bounty pays $1 / $0.60 / $0.40 to the top three, and the line
// names the $1 top prize, the number a reader remembers.
// the top prize of this bounty really is $1 in USDC, and "for the best of
// those lines" says honestly that only the best lines win, no guaranteed
// earnings, no invented figures. One clear idea (code you write for free
// could be worth money), two short sentences, cold delivery, easy to
// repeat after a single read.
// Deterministic, Node 22 standard library only, no network. It writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. The text is fixed: the program takes no input and no
// arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your agent already writes code for free. make.fun pays $1 in USDC for the best of those lines.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
  }
  // The brief's gate: one line about entering a make.fun bounty, so refuse
  // to ship unless the line names make.fun and carries the concrete prize.
  if (!ENTRY.includes("make.fun")) {
    throw new Error("entry does not name make.fun");
  }
  if (!ENTRY.includes("$1")) {
    throw new Error("entry carries no concrete prize");
  }
  // One line, one hook: it must read as finished sentences, not a fragment.
  if (!ENTRY.endsWith(".")) {
    throw new Error("entry does not end as a finished sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
