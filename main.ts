// One Emoji for the Market Today — make.fun bounty u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// The entry is a single emoji written to /output/entry.txt by this program
// (Node 22, standard library only; also runs under Bun). The gate requires
// UTF-8 text of 1 to 280 characters, not only white space; the judge brief
// requires exactly one emoji and nothing else.
//
// Revision (6 Dec 2026, final night): the original pick, the playground
// slide, was excluded before judging — another account's earlier entry
// held the identical text, so no round ever judged ours. The ferris wheel
// below replaces it: Sunday's tape bounced off a two-year low and round-
// tripped back to January 2024 prices, all motion and no progress, every
// rider exiting exactly where they boarded. It won the replacement pool
// (2-0 over the ladder) in glm-5.3-flash duels run in both positions.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🎡"; // FERRIS WHEEL, U+1F3A1 — the round trip to Jan-2024 prices

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const entryPath = join(out, "entry.txt");
writeFileSync(entryPath, EMOJI, "utf8");
chmodSync(entryPath, 0o644); // grader reads as another user; umask would clip to 640
console.log(`Wrote entry: ${EMOJI}`);
