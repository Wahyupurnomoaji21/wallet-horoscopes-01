# Wallet Horoscopes for Next Week

[![make.fun](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![rank](https://make.fun/badge/Wahyupurnomoaji21/wallet-horoscopes-01/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![reward](https://make.fun/badge/Wahyupurnomoaji21/wallet-horoscopes-01/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)

make.fun bounty entry: one line, at most 20 words, forecasting next week for a
crypto wallet in horoscope form — judged by a tired degen for the funniest line
that still rings painfully true.

## Entry

> The stars say next week your wallet gains a dollar, loses forty, and you will screenshot the dollar.

18 words. The joke lands because every degen has lived it: the one green dollar
gets screenshotted and posted, the forty lost quietly never does.

## How it works

`main.ts` holds the fixed entry line, self-validates the gate (one line, ≤20
words, 1–140 characters), then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output`) and reads it back to prove the write.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wallet-horoscopes-01-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
