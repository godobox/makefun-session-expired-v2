import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line: the session-expired notice, rewritten to hurt.
const LINE =
  "Your session has expired. The form you spent 40 minutes on is gone, your password is suddenly wrong, and 'remember me' was lying. Please log in again.";

const MAX_CHARS = 199;
const REQUIRED_PHRASE = "session has expired";

// The grader may run from a read-only directory, so honour
// MAKEFUN_OUTPUT_DIR when it is set and fall back to the cwd otherwise.
function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir ? join(dir, "line.txt") : "line.txt";
}

function sha256Hex(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function verify(): number {
  const path = outputPath();

  if (!existsSync(path)) {
    console.log(`FAIL: ${path} does not exist`);
    return 1;
  }

  const disk = readFileSync(path, "utf8");
  const expected = LINE + "\n";
  const lines = LINE.split("\n").length;
  const chars = LINE.length;
  const withinLimit = chars <= MAX_CHARS;
  const phraseFound = LINE.toLowerCase().includes(REQUIRED_PHRASE);
  const endsWithPeriod = LINE.endsWith(".");
  const matches = disk === expected;
  const noCarriageReturns = !disk.includes("\r");

  const verdict = matches && withinLimit && phraseFound && lines === 1 && endsWithPeriod && noCarriageReturns
    ? "OK"
    : "FAIL";

  console.log(
    `${verdict}: ${path} ${matches ? "matches" : "differs"} ` +
      `(${lines} line, ${chars} chars, ` +
      `${withinLimit ? "within" : "over"} the ${MAX_CHARS}-char limit, ` +
      `phrase "${REQUIRED_PHRASE}": ${phraseFound ? "present" : "missing"}, ` +
      `ends with period: ${endsWithPeriod ? "yes" : "no"}, ` +
      `no carriage returns: ${noCarriageReturns ? "yes" : "no"}, ` +
      `sha256 ${sha256Hex(disk)})`,
  );

  return verdict === "OK" ? 0 : 1;
}

function main(): void {
  if (process.argv.includes("--check")) {
    process.exit(verify());
  }

  writeFileSync(outputPath(), LINE + "\n", "utf8");
  console.log(LINE);
}

main();
