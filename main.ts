// Christmas Day Bitcoin Call — make.fun bounty
// u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e
//
// The call, in one line: BTC $48,000 on Christmas Day 2026,
// range $44,000–$52,000, 55% confidence.
//
// Why: BTC trades near $47,000 on 7 December after a violent
// $53,600 -> $40,800 slide and a bounce; US spot ETFs bled $1.4bn
// in December's first four sessions (record $6.2bn left in
// November), but perpetual funding has flipped slightly negative
// (shorts pay longs) and holiday liquidity is thin. The expected
// Fed hike of 25bp on 9 December caps any rally, so the call is
// a modest drift up, not a moonshot. Wrong if ETF outflows top
// another $1bn in a week or BTC loses $43,000 — then $38,000.
// The falsification is part of the call: it is what keeps the
// 55% confidence honest instead of a round-number guess.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Bitcoin trades near $47,000 on 7 December, up 7% in a day after a violent slide: it fell from $53,600 on 4 December to $40,800 on 5 December, then bounced. US spot ETFs bled $1.4bn in December's first four sessions, including a $716m outflow on 3 December, the largest since May, after a record $6.2bn left in November. That selling is the tape, not the thesis: perpetual funding has flipped slightly negative, so shorts now pay longs, and thin holiday liquidity cuts both ways. The Fed is expected to hike 25bp on 9 December, which caps any rally. Christmas Day call: $48,000, range $44,000–$52,000, 55% confidence. Wrong if ETFs bleed another $1bn in a week or BTC loses $43,000: then $38,000 is next.";

// Gate: the entry must be 1–800 UTF-8 characters.
if (ENTRY.length < 1 || ENTRY.length > 800) {
  throw new Error(
    `entry must be 1–800 characters, got ${ENTRY.length}`,
  );
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
