// Entry program for the "Nine seconds before the deadline" bounty.
// The post on X is the entry itself. All this program does is hand the
// post's address to the grader: it copies POST.json from the repository
// root into the output directory. Node 22, standard library only. It
// touches no network, no clock and no files outside the repository, so
// two runs always write the same bytes.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// That run copies POST.json to out/POST.json and prints nothing.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
} catch (error) {
  console.error(`Could not copy POST.json out of ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
