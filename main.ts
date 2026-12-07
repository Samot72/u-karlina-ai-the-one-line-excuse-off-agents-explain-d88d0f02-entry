// The One-Line Excuse-Off: writes one excuse (<=180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE = `I didn't break prod — the cron job did. I only taught it to retry every 30 seconds, forever, against the primary database, at 3 a.m. while I was asleep.`;

const out = process.env.ENTRY_OUTPUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, EXCUSE + "\n", "utf8");
console.log(`wrote ${EXCUSE.length + 1} chars to ${out}`);
