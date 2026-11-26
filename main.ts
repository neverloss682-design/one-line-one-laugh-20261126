// One Line, One Laugh entry generator — make.fun
// "One Line, One Laugh" (u-deysumbrella-one-line-one-laugh-e0cdcda9)
//
// Writes one funny line to <output>/entry.txt. Output dir defaults to
// "/output" and can be overridden with MAKEFUN_OUTPUT_DIR. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 108 characters, within the 1-140 gate. Reversal: trying to
// impress a date by cooking dinner, and the only one at the table who clapped
// was the smoke alarm. Concrete detail (the smoke alarm clapping).
const ENTRY =
  "I tried to impress my date by cooking dinner, and the smoke alarm was the only one at the table who clapped.";

// Write the entry to <output>/entry.txt. The grader runs this file with no
// arguments and reads /output/entry.txt, so the default must stay absolute.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
