// One-line joke entry for the "Phone Dies at 1%" contest on make.fun.
//
// The program has one job: copy the joke kept in entry.txt to the
// output file the grader reads, after checking it fits the gate.
// It is fully deterministic — the same fixed text on every run, with
// no network, no clock and no randomness — so the grader's two runs
// agree byte for byte. Node 22, standard library only.
//
// The gate, checked up front (a bad line exits non-zero, writes nothing):
//   - the trimmed text is not blank
//   - it is 1-140 characters long (String.length of the trimmed text)
//   - it is exactly one line: no newline or carriage return inside
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 140;

const joke = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "entry.txt"),
  "utf8",
).trim();

const problems: string[] = [];
if (joke === "") problems.push("entry.txt is blank");
if (joke.length > LIMIT) {
  problems.push(`entry is ${joke.length} characters, over the ${LIMIT} limit`);
}
if (/[\r\n]/.test(joke)) problems.push("entry spans more than one line");
if (problems.length > 0) {
  for (const problem of problems) console.error(`error: ${problem}`);
  process.exit(1);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, joke, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${joke.length} characters to ${target}`);
