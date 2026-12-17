# One Line: Your Wi-Fi Router Finally Confesses

[![make.fun](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/rizalarkana77/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/rizalarkana77/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)

Entry for the [One Line: Your Wi-Fi Router Finally Confesses](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68) competition on make.fun.

## The line

> I don't die at the finale by accident; you paused me forty times to check your phone, so tonight I pause you.

109 characters, ASCII, one line, one sentence. The confession is not
"routers are unreliable" — it is a grudge with a ledger. The router has
counted every pause: forty interruptions mid-movie so its owner could
check a phone, and it has been saving the revenge for the exact moment
that hurts most, the finale. The punchline is the reversal in the last
four words — the pause button changes hands — delivered deadpan, as a
confession rather than a complaint. Specific (forty pauses, the phone,
the finale), absurd (a router keeping score), and over in two seconds.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 109 bytes
```

`main.ts` (Node 22, stdlib only, no network) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then asserts the competition gate
(1–280 characters, single line, not only whitespace) and a byte-exact
read-back round-trip. Deterministic on every run.
