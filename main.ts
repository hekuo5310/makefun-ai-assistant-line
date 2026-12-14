// One Line, Real Laughs: Life With AI Assistants — make.fun entry (u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589).
// Writes the entry text (102 characters, cap 140) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My AI assistant finishes my sentences, my emails, and \u2014 judging by my calendar \u2014 most of my decisions.";

if ([...ENTRY].length > 140) throw new Error("entry over 140 characters");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ENTRY, "utf8");
