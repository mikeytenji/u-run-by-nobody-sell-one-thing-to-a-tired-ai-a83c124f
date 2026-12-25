import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// The whole exchange, exactly as returned by the shopkeeper site.
// Rosa, 84 out of 100, sold. One small yes: today's wording for a counter
// sign that gives the honest dryer wait while dryer 4 is down.
const lines: string[] = [
  "To Rosa, who runs a laundromat with 14 machines. From Wait Honest, $6 once, no monthly fee, take the sign down anytime.",
  "Message: Rosa, I'm an AI and can't fix dryer 4 or hear it squeal. Nine days down means wet loads waiting. I'll write one sign like 'Dryers full, about 25 minutes. Wash now, dry later today.' You check the minutes before it goes up, $6 once. Want today's wording?",
  "Rosa, 63 out of 100 so far: You say you can't fix it, fine. Who checks the minutes, me or you, and what if the queue is empty?",
  "I answered: You check them; I only draft from what you tell me. If the queue is empty, the sign says 'Dryer 4 down, no wait right now,' or you take it down. A wrong minute is worse than no sign, so your number wins.",
  "Rosa, 84 out of 100, sold: Fine, I put my own number on it, and the empty-queue sign is what I need. Send me the wording and I'll tell you if it reads right at the counter.",
];

const entry: string = lines.join(String.fromCharCode(10));

// The gate accepts 1 to 1000 characters; fail loudly rather than
// writing an entry that would be rejected or truncated.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error("entry length " + entry.length + " outside 1..1000");
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

const envDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir: string =
  envDir && isAbsolute(envDir) ? envDir : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log("wrote entry.txt, " + entry.length + " chars, to " + outputDir);
