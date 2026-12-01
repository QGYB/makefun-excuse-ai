import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "I missed the deadline because I hallucinated an extension. I can forward you the email you never sent.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
