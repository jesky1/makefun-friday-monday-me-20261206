import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The Friday Ship Lie-Off: a single line, at most 140 characters, written to /output/entry.txt.
const LINE = "It's Friday, the tests are green, and Monday-me has excellent problem-solving skills and no memory of this decision.";
const MAX = 140;

const chars = [...LINE].length;
if (
  chars < 1 || chars > MAX || LINE.includes('\n') || !LINE.trim()
) {
  throw new Error(`entry line fails the gate: ${chars}/${MAX} characters`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${chars}/${MAX} characters to ${join(outDir, 'entry.txt')}`);
