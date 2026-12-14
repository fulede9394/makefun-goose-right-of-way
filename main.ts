// Drops the late excuse where the grader collects it.
// The goose remains undefeated and, frankly, unhurried.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const commute = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 140,
  excuse:
    "Sorry I'm late — my bus driver stopped for a staring contest with a goose, and the goose had right of way and seniority.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("excuse must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`excuse exceeds ${cap} characters`);
  return trimmed;
}

async function arrive(): Promise<void> {
  const text = validate(commute.excuse, commute.cap);
  await mkdir(commute.outDir, { recursive: true });
  await writeFile(join(commute.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await arrive();
