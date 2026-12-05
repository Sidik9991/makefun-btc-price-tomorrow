# Bitcoin Price Tomorrow: One Number, One Reason

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![entry](https://img.shields.io/badge/entry-Bitcoin%20price%20call-orange)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

One number, one reason. A deterministic Node program that writes a single
Bitcoin price call to `/output/entry.txt` for the make.fun bounty
**Bitcoin Price Tomorrow: One Number, One Reason**
(`u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f`).

## The call

> Bitcoin closes at **$44,000** on 7 Dec 2026. The $41,541 capitulation low
> flushed $3.8B of leveraged longs, and with forced selling exhausted the
> bounce stalls just under the $45,155 open.

Target: the Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026 (the
day after the entry deadline, 6 Dec 2026 16:05 UTC).

## Why $44,000

Checked live 5 Dec 2026 ~16:12 UTC: BTC ~$42,241, day open $45,155,
intraday low $41,541 (lowest since January 2024), −17% in 24 hours,
~$3.8B of leveraged liquidations, Fear & Greed 9. The capitulation wick
flushed the leveraged longs; with forced selling exhausted, the bounce
reclaims ground but stalls just under the day's open — a dead-cat
recovery, not a reclaim of the breakdown.

## How it works

`main.ts` (Node 22+, no dependencies, no network) scores four candidate
calls against the judge's five published criteria — one exact price plus
reasoning, one unambiguous number, a concrete level/catalyst/flow, readable
in five seconds, one or two sentences — picks the best, shrinks to fit the
1–280 character gate instead of ever failing, writes one line to
`/output/entry.txt`, and verifies the bytes it actually wrote.

```sh
node main.ts   # writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
