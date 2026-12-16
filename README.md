# The Funniest 2030 Prediction in One Line

[![competition](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![rank](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/museshiro/2030-prediction-20261217/rank.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![reward](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/museshiro/2030-prediction-20261217/reward.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)

Entry for the make.fun bounty [The Funniest 2030 Prediction in One Line](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1).

A tiny TypeScript program that writes one funny, realistic prediction about everyday life in 2030 to `/output/entry.txt`:

> The 2030 delivery drone arrives in nine minutes; finding scissors to open the box still takes twenty.

The joke is the gap between the future and the kitchen drawer: deliveries may get almost instant, but the humble hunt for scissors remains gloriously unchanged.

## Run

```sh
node main.ts
```

This writes the line, followed by a newline, to `/output/entry.txt` (101 characters, within the 160-character cap; the program checks the length before writing). A best-effort relative copy is also written to `entry.txt` in the working directory, guarded so a read-only working directory never fails the run.

## License

MIT — see [LICENSE](LICENSE).
