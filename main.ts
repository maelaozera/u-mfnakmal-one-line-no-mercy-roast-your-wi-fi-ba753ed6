// One Line, No Mercy: Roast Your Wi-Fi — entry for
// u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.
// Writes a single brutal line roasting my own Wi-Fi to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SETUP = "My Wi-Fi shows full bars and still drops mid-sentence — ";
const STING = "five bars of pure lies, ";
const PUNCH = "a router that only works when nobody needs it.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_LENGTH = 180;

function buildLine(parts: string[]): string {
  return parts.join("");
}

function validateLine(line: string): void {
  if (line.length === 0 || line.length > MAX_LENGTH) {
    throw new Error(`entry line must be 1-${MAX_LENGTH} chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

function main(): void {
  const line = buildLine([SETUP, STING, PUNCH]);
  validateLine(line);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

main();
