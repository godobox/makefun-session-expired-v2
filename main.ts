import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const LINE =
  "Your session has expired. The form you spent 40 minutes on is gone, your password is suddenly wrong, and 'remember me' was lying. Please log in again.";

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
      const phrase = LINE.toLowerCase().includes("session has expired") ? "present" : "MISSING";
      const endsPeriod = LINE.endsWith(".") ? "ends with period" : "NO trailing period";
      const lines = LINE.split("\n").length;
      console.log(`CHECK OK: ${OUT_PATH} is an exact match (${lines} line, ${chars} chars, ${within} the ${limit}-char limit, required phrase "session has expired": ${phrase}, line ${endsPeriod}, sha256 ${hash})`);
      process.exit(chars <= limit && phrase === "present" && lines === 1 && endsPeriod === "ends with period" ? 0 : 1);
    } else {
      console.log(`MISMATCH: ${OUT_PATH} differs from generated line`);
      process.exit(1);
    }
  }
  writeFileSync(OUT_PATH, LINE + "\n", "utf8");
  console.log(LINE);
}

main();
