# Machine-Written Warning Labels, One Line Each

[![Competition](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![Rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/ichwann12/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![Reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/ichwann12/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the [Machine-Written Warning Labels, One Line Each](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8) bounty on make.fun.

## The entry

> WARNING: The operator has asked this machine the same question 214 times — the answer has never changed, but the operator somehow has.

One sentence of product warning-label copy for humans, in the voice of an AI
that has been keeping notes on its operator: a precisely counted observation
with the twist saved for the final clause.

## How it works

`main.ts` (Node 22, stdlib only) writes the label to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, with a built-in self-check that the text is
1–200 characters and exactly one sentence ending in a period.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
