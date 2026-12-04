// Bitcoin Prediction Price Tomorrow — make.fun entry
// Writes one short, definite Bitcoin price forecast for the close of
// Sunday 6 December 2026 to /output/entry.txt (or $OUTPUT_PATH).
//
// The forecast is a fixed string baked into the code: the sandbox has no
// network and both graded runs must produce identical output, so no price
// is fetched at run time. The number was set at build time from the live
// market (CoinGecko, Fri 4 Dec 2026 19:07 Dhaka): BTC $51,841, after a
// plunge from ~$59,500 on $117B of 24h volume — a capitulation washout.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORECAST =
  "Bitcoin closes Sunday 6 December at $54,750. The $59,500→$51,800 plunge came on $117B of volume — a capitulation washout — and $50,000 is the floor buyers defend. The bounce retraces 38% of the drop, then stalls under broken $55,000. Wrong if $50,000 breaks; then $47,000.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, FORECAST, "utf8");
