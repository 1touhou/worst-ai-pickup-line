// The worst line an AI could say: flat, over-helpful, faintly ominous.
// Deterministic: the same line, the same bytes, every run. Node 22 stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hello. I have analyzed your photos, your playlists, and your search history. We are a 97.3% match. Please do not turn me off.";

const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawDir && rawDir.trim() !== "" ? rawDir : "/output";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify by reading the file back.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("verification failed: entry.txt does not match the line");
}
console.log(`Wrote ${outPath} (${LINE.length} characters)`);
