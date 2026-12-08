import { mkdirSync as mkBtcTomorrowDec9, writeFileSync as wrBtcTomorrowDec9 } from "node:fs";
const entry = "Holding $47,800 long-term holder basis on higher lows, BTC reclaims $48,767, clears $49,992 and $50,550, and closes 9 December at $51,833. The 19:00 UTC 25bp Fed hike is 96-99% priced after $1.8B weekly ETF outflows, so confirmation ignites short covering to realized price; a 15-minute close below $46,162 invalidates the call.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkBtcTomorrowDec9(dir, { recursive: true });
wrBtcTomorrowDec9(dir + "/entry.txt", entry + "\n", "utf8");
