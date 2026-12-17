import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Dear team, I'm so sorry: I deleted the whole production database. The kettle's on, the backups are found, and I'll stay to retype every missing row by hand — please let me help put it right.";

if (note.length < 1 || note.length > 200 || note.includes("\n")) {
  throw new Error("note must be one line of 1 to 200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note, "utf8");
