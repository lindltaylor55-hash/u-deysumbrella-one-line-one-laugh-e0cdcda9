import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Line, One Laugh — writes the single funny line to /output/entry.txt.
// The gate: /output/entry.txt must be UTF-8 text of 1–140 characters,
// not only white space, so validate before writing and fail loudly
// instead of submitting an invalid entry.
const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf-8");

const text = raw.replace(/\r\n/g, "\n");
const lines = text.split("\n").filter((line) => line.length > 0);
if (lines.length !== 1) {
  throw new Error(`entry.txt must contain exactly one non-empty line, found ${lines.length}`);
}
const entry = lines[0];
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry must be 1–140 characters, found ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf-8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
