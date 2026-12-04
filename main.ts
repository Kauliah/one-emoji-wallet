// One Emoji for Your Wallet Today — make.fun bounty
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The wallet today: flat broke. Zero SOL, zero USDC, zero prizes so far.
// One emoji says it all — a headstone. RIP, wallet.
// It is the funniest, most painfully accurate, instantly understood
// wallet mood for a dead balance: every trader reads "RIP my portfolio"
// in a single glyph, no words needed. No second emoji, no letters,
// no numbers, no punctuation — exactly one emoji and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🪦";
const OUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, EMOJI, "utf8");
