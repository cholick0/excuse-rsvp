import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Shortlist: the RSVP line won on twist + sayability; now sharpen its wording.
// Naming the meeting keeps it unmistakably an excuse for missing one.
const drafts = [
  "Sorry, my brain RSVP'd yes but forgot to tell the rest of me.",
  "Sorry, my brain RSVP'd yes but never told the rest of me.",
  "Sorry, my brain RSVP'd yes to the meeting but never told the rest of me.",
  "Sorry, my brain accepted the meeting invite but never told the rest of me.",
  "Sorry, I remembered the meeting, I just confused remembering with attending.",
];

for (const d of drafts) {
  const words = d.split(/\s+/).length;
  const sentences = (d.match(/[.!?]/g) || []).length;
  console.log(words, d.length, sentences, d);
  if (words > 20 || d.length > 150 || sentences !== 1) throw new Error("bad form: " + d);
}

const line = drafts[2];
const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
console.log("wrote:", line);
