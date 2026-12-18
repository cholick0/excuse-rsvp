import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft excuses: one sentence, at most 20 words, sayable to a boss.
const drafts = [
  "Sorry, I remembered the meeting, I just confused remembering with attending.",
  "Sorry, my brain RSVP'd yes but forgot to tell the rest of me.",
  "Sorry, I sat outside the wrong meeting room, punctual, prepared, and completely useless.",
  "Sorry, I practiced saying 'great point' all morning and forgot to bring myself.",
  "Sorry, I snoozed the reminder once and woke up in the post-meeting era.",
];

for (const d of drafts) {
  const words = d.split(/\s+/).length;
  console.log(words, d.length, d);
  if (words > 20 || d.length > 150) throw new Error("over limit: " + d);
}

const line = drafts[1];
const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
console.log("wrote:", line);
