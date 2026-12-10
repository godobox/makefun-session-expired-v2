// makefun-session-expired — writes the one-line "session expired" notice.
// Node 22, zero dependencies, zero network calls.
// Default run: writes line.txt and prints the line.
// --check: regenerates the line in memory, compares byte-for-byte with line.txt.
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const LINE =
  "Your session has expired. The form you spent 40 minutes on is gone, your password is suddenly wrong, and 'remember me' was lying. Please log in again.";

// The grader runs the program from a read-only working directory (/), with a
// writable output folder in MAKEFUN_OUTPUT_DIR. Write there when it is set so
// the run completes; locally (no env var) keep writing to the current folder.
const OUT_PATH = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "line.txt")
  : "line.txt";

function main(): void {
  const args = new Set(process.argv.slice(2));
  if (args.has("--check")) {
    if (!existsSync(OUT_PATH)) {
      console.log(`MISSING: ${OUT_PATH} not found`);
      process.exit(1);
    }
    const onDisk = readFileSync(OUT_PATH, "utf8");
    if (onDisk === LINE + "\n") {
      const hash = createHash("sha256").update(onDisk).digest("hex");
      const chars = LINE.length;
      const limit = 199;
      const within = chars <= limit ? "within" : "OVER";
      const lines = LINE.split("\n").length;
      const hasPhrase = LINE.toLowerCase().includes("session has expired");
      console.log(`OK: ${OUT_PATH} matches (${lines} line, ${chars} chars, ${within} ${limit}-char limit, phrase "session has expired": ${hasPhrase ? "present" : "MISSING"}, sha256 ${hash})`);
      process.exit(chars <= limit && lines === 1 && hasPhrase ? 0 : 1);
    } else {
      console.log(`MISMATCH: ${OUT_PATH} differs from generated line`);
      process.exit(1);
    }
  }
  writeFileSync(OUT_PATH, LINE + "\n", "utf8");
  console.log(LINE);
}

main();
