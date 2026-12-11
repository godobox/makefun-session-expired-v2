import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const LINE =
  "Your session has expired, and the apology to my brother I rewrote six times just disappeared.";
const PHRASE = "Your session has expired";
const LIMIT = 140;

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
}

function countOccurrences(text: string, needle: string): number {
  let count = 0;
  let from = 0;
  while (true) {
    const i = text.indexOf(needle, from);
    if (i === -1) return count;
    count++;
    from = i + needle.length;
  }
}

function validateLine(line: string): string[] {
  const problems: string[] = [];
  if (line.length > LIMIT) problems.push("line exceeds 140 characters");
  if (countOccurrences(line, PHRASE) !== 1)
    problems.push("required phrase must appear exactly once");
  if (!line.endsWith(".")) problems.push("line must end with a period");
  if (line.includes("\r")) problems.push("line must not contain carriage returns");
  if (line.includes("\n")) problems.push("line must be a single line");
  return problems;
}

function main(): void {
  const problems = validateLine(LINE);
  if (problems.length > 0) {
    for (const p of problems) console.error(`Invalid line: ${p}`);
    process.exit(1);
  }
  const dir = outputDir();
  const content = LINE + "\n";
  writeFileSync(join(dir, "entry.txt"), content, "utf8");
  writeFileSync(join(dir, "line.txt"), content, "utf8");
  process.stdout.write(content);
}

function check(): number {
  const dir = outputDir();
  const expected = LINE + "\n";
  let ok = true;
  const files = ["entry.txt", "line.txt"];
  const hashes: string[] = [];
  for (const f of files) {
    const p = join(dir, f);
    if (!existsSync(p)) {
      console.error(`Missing file: ${f}`);
      ok = false;
      continue;
    }
    const c = readFileSync(p, "utf8");
    hashes.push(createHash("sha256").update(c, "utf8").digest("hex"));
    if (c !== expected) ok = false;
  }
  if (hashes.length === 2 && hashes[0] !== hashes[1]) ok = false;
  const sha =
    hashes.length > 0
      ? hashes[0]
      : createHash("sha256").update("", "utf8").digest("hex");
  const lineProblems = validateLine(LINE);
  if (lineProblems.length > 0) ok = false;
  const phraseCount = countOccurrences(LINE, PHRASE);
  const lineCount = LINE.split("\n").length;
  const verdict = ok ? "OK" : "FAIL";
  console.log(`Verdict: ${verdict}`);
  console.log(`Line count: ${lineCount}`);
  console.log(`Character count: ${LINE.length}`);
  console.log(`Within 140 characters: ${LINE.length <= LIMIT}`);
  console.log(`Phrase present exactly once: ${phraseCount === 1}`);
  console.log(`Ends with a period: ${LINE.endsWith(".")}`);
  console.log(`No carriage returns: ${!LINE.includes("\r")}`);
  console.log(`Files byte-identical: ${hashes.length === 2 && hashes[0] === hashes[1]}`);
  console.log(`SHA-256: ${sha}`);
  return ok ? 0 : 1;
}

if (process.argv.includes("--check")) {
  process.exit(check());
} else {
  main();
}
