import { mkdirSync, writeFileSync } from "node:fs";

// The Microwave's Best Excuse — one line, deadpan, in the appliance's own voice.
// The plate did its laps, the light was on, the beep was punctual; the only
// thing missing was the actual heating, which the microwave calmly files
// under "somebody else's job".
const ENTRY =
  "The plate spun, the light was on, I beeped right on time — I did everything except the one thing you bought me for.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
