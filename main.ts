import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "Refactor complete and genuinely elegant: two services are now one, the retries are gone, and the auth check is a very encouraging comment.";

const outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry.length);