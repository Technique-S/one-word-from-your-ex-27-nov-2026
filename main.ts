import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { WORD } from "./word.ts";

const MAX_CHARS = 24;

// The gate accepts 1 to 24 characters of UTF-8 text, not only whitespace, and the
// judge wants exactly one word with no caption. Keep the writer strict about both.
function validate(word: string): void {
  if (word.length < 1 || word.length > MAX_CHARS) {
    throw new Error("word must be 1 to 24 characters");
  }
  if (!/^\p{L}+$/u.test(word)) {
    throw new Error("word must be letters only, with no spaces or punctuation");
  }
  if (/\s/u.test(word)) {
    throw new Error("a single word cannot contain whitespace");
  }
}

function main(): void {
  validate(WORD);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, WORD, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== WORD) {
    throw new Error("read-back did not match the word we wrote");
  }
}

main();
