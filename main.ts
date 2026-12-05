// Bitcoin Price Tomorrow: One Number, One Reason.
// Target: Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07
// (the day after the 2026-12-06 16:05 UTC entry deadline).
//
// Reference prices, checked live 2026-12-05 ~16:12 UTC (Finnhub / Reuters):
//   BTC ~$42,241 (Binance BTC/USDT); Dec 5 open $45,155; intraday low $41,541
//   (lowest since Jan 2024); -17% in 24h; ~$3.8B leveraged liquidations;
//   Fear & Greed 9 (extreme fear). Dec 4 close $45,500, Dec 3 close $52,853.
// Call: $44,000 — the bounce off the capitulation low stalls just under the
// $45,155 open, i.e. a dead-cat recovery, not a reclaim of the breakdown.
//
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text, 1-280 characters,
// not only whitespace. This program validates its own output and shrinks
// to fit instead of ever failing: it always exits 0 with a valid file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const GATE_MAX = 280;
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Live reference at build time (see header): BTC ~$42,241.
const LIVE_REF = 42241;

const CANDIDATES: string[] = [
  // A — chosen shape: one call price, floor + ceiling levels, liquidation flow.
  "Bitcoin closes at $44,000 on 7 Dec 2026. The $41,541 capitulation low flushed $3.8B of leveraged longs, and with forced selling exhausted the bounce stalls just under the $45,155 open.",
  // B — lower stall: holds the $43,000 reclaim, no ceiling level.
  "Bitcoin closes at $43,500 on 7 Dec 2026. After the $41,541 capitulation low flushed $3.8B of leveraged longs, forced selling is exhausted and the bounce holds above the $43,000 reclaim.",
  // C — full reclaim of the open: same evidence, further from the live price.
  "Bitcoin closes at $45,000 on 7 Dec 2026. The $41,541 wick cleared $3.8B of leveraged longs, and the snap-back reclaims the $45,155 open as shorts cover into the close.",
  // D — fade: pins near the low, ETF outflows still running, no ceiling level.
  "Bitcoin closes at $42,500 on 7 Dec 2026. The $41,541 low flushed $3.8B of leveraged longs, but with ETF outflows still running the bounce fades and price pins near the low.",
];

const HEDGE = /\b(maybe|perhaps|could|might|possibly|either way|or lower|or higher)\b/i;

function callPrice(line: string): number | null {
  const m = line.match(/\$([\d,]+)/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}

// Score each candidate against the judge's five criteria (RULES.txt, most
// important first): 1) one exact price + reasoning; 2) one unambiguous
// number, no ranges/ladders; 3) concrete level/catalyst/flow; 4) findable in
// ~5 seconds, no hedging/clutter; 5) short, one or two sentences.
function score(line: string): number {
  let s = 0;
  const price = callPrice(line);
  if (price !== null) s += 2; // criterion 1: an exact price is present
  if (/\b(7 Dec 2026)\b/.test(line)) s += 2; // criterion 1: dated close, not vague
  if (!/\b(\$[\d,]+\s*(to|-)\s*\$|range|between \$)/i.test(line)) s += 1; // crit. 2: no range
  if (/\$41,541/.test(line) && /capitulation low|wick/.test(line)) s += 2; // crit. 3: floor level
  if (/\$3\.8B/.test(line) && /liquidat/.test(line)) s += 2; // crit. 3: liquidation flow
  if (/\$45,155 open/.test(line) || /\$43,000 reclaim/.test(line)) s += 1; // crit. 3: cap level
  if (/\$41,541/.test(line) && /\$45,155 open/.test(line)) s += 1; // floor AND ceiling named
  if (!HEDGE.test(line)) s += 1; // criterion 4: no hedging
  if (line.length >= 140 && line.length <= 230) s += 1; // criterion 4: readable in 5s
  if ((line.match(/\./g) ?? []).length <= 2) s += 1; // criterion 5: one or two sentences
  if (price !== null) {
    const d = Math.abs(price - LIVE_REF);
    if (d <= 2000) s += 2; // call sits near the live market, not a fantasy print
    else if (d <= 3000) s += 1;
  }
  return s;
}

function shrink(line: string): string {
  // Shrink-to-fit, never fail: prefer cutting at the last sentence boundary
  // so the call stays a complete sentence; then drop the trailing clause at
  // the last comma; last resort, hard-truncate at a word boundary.
  let out = line.trim();
  while (out.length > GATE_MAX) {
    const sentence = out.lastIndexOf(". ");
    if (sentence > 60) {
      out = out.slice(0, sentence + 1).trim();
      continue;
    }
    const cut = Math.max(out.lastIndexOf(","), out.lastIndexOf(";"));
    if (cut > 60) out = out.slice(0, cut).trim();
    else out = out.slice(0, GATE_MAX).replace(/\s+\S*$/, "").trim();
  }
  return out;
}

function main(): void {
  let best = "";
  let bestScore = -1;
  for (const c of CANDIDATES) {
    const s = score(c);
    if (s > bestScore) {
      bestScore = s;
      best = c;
    }
  }
  const line = shrink(best);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, `${line}\n`, "utf8");
  // Self-check on the bytes actually written: gate + single line + one call price.
  const written = readFileSync(OUT_FILE, "utf8").trim();
  const ok =
    written.length >= 1 &&
    written.length <= GATE_MAX &&
    !/\n/.test(written) &&
    callPrice(written) !== null;
  if (!ok) {
    // Last resort: write the shortest valid candidate rather than failing.
    const fallback = shrink(CANDIDATES[0]);
    writeFileSync(OUT_FILE, `${fallback}\n`, "utf8");
  }
}

main();
