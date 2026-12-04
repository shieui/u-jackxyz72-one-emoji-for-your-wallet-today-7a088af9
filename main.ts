// One Emoji for Your Wallet Today — make.fun bounty
// Writes exactly one emoji to /output/entry.txt: the wallet's mood today.
//
// The wallet is dead. Not resting, not dipping, not "buying the dip" —
// dead. One headstone says it all: RIP wallet.
//
// Node stdlib only. No subprocesses, no external binaries, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// U+1FAA6 HEADSTONE — a single emoji, nothing else.
const EMOJI = "\u{1FAA6}";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
