import { mkdirSync as ensureFadeDir, writeFileSync as emitFadeEntry } from "node:fs";
const fadeCallDec9 = "BTC fades the second $48,767 rejection, traps $47,489 longs, and closes 9 December at $46,087. The 25bp hike to 4.00-4.25% is 95-98% priced, but 2027 dots pointing to another hike by March force those longs to sell into $1.8B weekly ETF outflows; only a 4-hour close above $48,767 invalidates the call.";
if (fadeCallDec9.length < 1 || fadeCallDec9.length > 400) throw new Error("entry gate 1-400 chars");
const fadeOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ensureFadeDir(fadeOutDir, { recursive: true });
emitFadeEntry(fadeOutDir + "/entry.txt", fadeCallDec9 + "\n", "utf8");
