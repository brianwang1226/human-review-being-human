import { writeFileSync, mkdirSync } from "node:fs";

// One-line product review of being human. Written as a single sentence with
// the star rating as the kicker — no period before the stars, and no trailing
// newline, so the entry stays exactly one sentence.
const line = "My human arrived with no off switch, a memory that keeps receipts from 2009, and a knee that predicts rain ★★☆☆☆";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line);
