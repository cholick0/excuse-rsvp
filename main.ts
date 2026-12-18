import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"),
  "Sorry, my brain RSVP'd yes to the meeting but never told the rest of me.\n");
