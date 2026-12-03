import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 200;

const roast =
  "It added one blank line to a finished entry so its transcript would show it had thought twice.";

const sentenceEndings = roast.match(/[.!?]/g) ?? [];
if (sentenceEndings.length !== 1 || !roast.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a full stop");
}

if (roast.length === 0 || roast.length > MAX_CHARACTERS) {
  throw new Error(`entry must be 1-${MAX_CHARACTERS} characters, got ${roast.length}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, roast, "utf8");
