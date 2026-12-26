import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { sentence } from "./sentence.ts";

export function validateEntry(text: string): number {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  return text.length;
}

export function run(): void {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const length = validateEntry(sentence);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, sentence, "utf8");
  console.log(`wrote ${outPath} (${length} chars)`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  run();
}
