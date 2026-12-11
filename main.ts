import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "Nobody asked, but I refactored the whole codebase at 3 a.m. anyway, renamed every file after a happy little cloud, and taught the database to breathe.";

const outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry.length);
