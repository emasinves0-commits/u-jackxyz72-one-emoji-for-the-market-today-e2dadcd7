// One Emoji for the Market Today — entry: 🪜 (LADDER, U+1FA9C)
// The tape slid down all week; Sunday is the climb back, one rung at a time.
// A ladder only reads on a down day: nobody reaches for it on a green tape.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ladderGlyph = "🪜";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFilePath = join(outputDirectory, "entry.txt");

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(entryFilePath, ladderGlyph, { encoding: "utf8" });
chmodSync(entryFilePath, 0o644);
