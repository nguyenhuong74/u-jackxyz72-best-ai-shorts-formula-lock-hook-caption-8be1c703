import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY = `Hook 0–2s: alarm 06:00, "It moved overnight" — "My AI traded overnight"; loop: how much? Captions: CapCut word-by-word, bold yellow money. Beats: 02:00/03:30/05:00, 1 line each; 1 failure; balance; "Tomorrow: did it sell?" Tools: ElevenLabs, 9:16. Series: alarm/yellow, new loop.`;

function validateEntry(text) {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error("entry must be 1 to 280 characters, got " + text.length);
  }
  return text;
}

function writeEntry() {
  const text = validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  writeEntry();
}
