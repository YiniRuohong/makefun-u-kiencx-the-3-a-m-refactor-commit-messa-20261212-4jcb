// Usage: MAKEFUN_OUTPUT=/path/to/entry.txt node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { entry } from "./sentence.ts";

const outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (entry !== entry.trimEnd()) {
  throw new Error("entry must not have trailing whitespace");
}
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
console.log(entry);
writeFileSync(outputPath, entry, "utf8");
console.log(entry.length);