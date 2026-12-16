// The Funniest 2030 Prediction in One Line
// Writes a single wholesome, plausible prediction about daily life in 2030
// to /output/entry.txt, as required by the competition harness.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The 2030 delivery drone arrives in nine minutes; finding scissors to open the box still takes twenty.";

// The gate accepts 1-160 characters; fail loudly in development if a
// future edit ever pushes the line past the cap.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

const outputDir = "/output";
const outputPath = "/output/entry.txt";

// Make sure the output directory exists without ever removing it:
// the grader mounts /output, so we only create it if it is missing.
try {
  mkdirSync(outputDir, { recursive: true });
} catch {
  // Directory may already exist or be provided by the sandbox.
}

writeFileSync(outputPath, line + "\n", "utf8");

// Best-effort relative copy for local runs; guarded so a read-only
// working directory can never fail the entry.
try {
  writeFileSync("entry.txt", line + "\n", "utf8");
} catch {
  // Ignored: /output/entry.txt above is the real artifact.
}

console.log(line);
