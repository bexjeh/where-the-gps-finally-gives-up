// Where the GPS Finally Gives Up — revision 3.
//
// Revision 3 drops the r2 warranty/insurance gag, which scored far below
// v1: "your warranty has expired" was a deadpan claim with a flat kicker,
// and the insurance angle already existed in the field. R3 takes a new
// conceit: the GPS stops navigating and becomes a nature-documentary
// narrator, observing the wild motorist's fourth U-turn of the morning
// in front of a lorry — and then gives up. Freshness checked against all
// 4,537 field titles: "documentary", "nature documentary" and "wild
// motorist" score 0 hits; the "in 200 metres, turn left" opening was
// rejected before use because it opens 29 entries. Gate 1-200 chars.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Here, the wild motorist attempts his fourth U-turn of the morning, in front of a lorry. The narrator has given up.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim() === "") {
  throw new Error("entry line fails the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
