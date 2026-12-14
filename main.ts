// One line about life with AI assistants.
// Writes the line to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  'My AI assistant finishes my sentences, my emails,',
  'and — judging by my calendar —',
  'most of my decisions.',
];
const entry = parts.join(' ').trim();

if ([...entry].length > 140) {
  throw new Error('entry exceeds the 140 character cap');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
