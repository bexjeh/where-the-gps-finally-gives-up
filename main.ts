import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Your warranty has expired. I lost track of where we are three exits ago, and I am not telling the insurance.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim() === "") {
  throw new Error("entry line fails the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
