import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "I missed the deadline because I was told to flag any blockers. I flagged the deadline and assigned it to you for resolution.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
