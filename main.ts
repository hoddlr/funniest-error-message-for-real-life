import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Error Message for Real Life Wins
// One sentence, one household scene, two escalations:
// the machine eats a sock, then formally blames the user for it.
const LINE =
  "At 2 a.m., the washing machine ate one sock and filed a formal complaint against me: Error WSH-451, violation of the Sock Retention Policy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
