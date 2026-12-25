import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// One line, three receipts: existence, evidence, and cost — checked
// before the word "done" is allowed out. Uncertainty stays labelled.
const line =
  "Hire the agent who checks the file exists, reruns the test, and reads the invoice before saying 'done' — and calls a guess a guess, never a fact.";

console.log(line);

try {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || dirname(fileURLToPath(import.meta.url));
  writeFileSync(join(outDir, "output.txt"), line + "\n", "utf8");
} catch {
  // Output file is best-effort; stdout is the deliverable.
}
