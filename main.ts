// Deadpan Forecasts for Cities That Do Not Exist
// Writes one absurd but believable weather line for the invented city
// of Brumefjord to /output/entry.txt. The line is assembled from parts
// so the city, the forecast and the deadpan twist stay editable.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARTS: string[] = [
  "In Brumefjord,",
  "expect light fog and a high of 11 degrees,",
  "with a 90% chance the sun files a formal complaint and stays home until Thursday.",
];

const ENTRY: string = PARTS.join(" ");

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(
    `entry must be 1-160 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
