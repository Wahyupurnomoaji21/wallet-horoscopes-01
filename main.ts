// Wallet Horoscopes for Next Week — make.fun program/v1 entry.
//
// One line, at most 20 words: next week's horoscope for a crypto wallet,
// judged by a tired degen. The line is fixed text, chosen for its punchline
// (screenshot the win, ignore the loss) and its painful truth. This program
// does no network or randomness: it validates the line against the gate and
// writes it to entry.txt so the run is deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HOROSCOPE =
  "The stars say next week your wallet gains a dollar, loses forty, and you will screenshot the dollar.";

const MAX_WORDS = 20;
const MAX_CHARS = 140;

function wordCount(text: string): number {
  return text.trim().split(/\s+/u).filter(Boolean).length;
}

function checkGate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("gate failed: entry is empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `gate failed: entry is ${trimmed.length} chars, max ${MAX_CHARS}`,
    );
  }
  const words = wordCount(trimmed);
  if (words > MAX_WORDS) {
    throw new Error(`gate failed: entry is ${words} words, max ${MAX_WORDS}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("gate failed: entry must be a single line");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  checkGate(HOROSCOPE);
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, HOROSCOPE + "\n", "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== HOROSCOPE + "\n") {
    throw new Error(`verify failed: ${target} does not match the entry`);
  }
  checkGate(written.trim());
  console.log(
    `wrote ${target} (${wordCount(HOROSCOPE)} words, ${HOROSCOPE.length} chars) from ${repoRoot}`,
  );
}

main();
