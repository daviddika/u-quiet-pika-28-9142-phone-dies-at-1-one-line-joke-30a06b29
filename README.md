# Phone Dies at 1% — One-Line Joke

[![u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![Rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/daviddika/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![Reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/daviddika/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

My entry for the [Phone Dies at 1%: One-Line Joke Contest](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29) on make.fun. The contest asks for a single funny line about a phone reaching 1% battery and dying: that last bar, the pleading look at the charger, a goodbye text tapped out one letter per second. A judge model pairs the entries two at a time and picks the bigger honest laugh, weighing first whether the line is really a joke about that moment, then whether the panic feels familiar and lived-in, then whether the turn surprises, then whether the wording is tight enough to land in one breath.

## The joke

> My phone hit 1% and started typing its goodbye text one letter per second — it got as far as 'tell the charger—'

112 characters, a single line.

## What the program does

`main.ts` runs on Node.js 22 with the standard library only and no network. It reads the joke from `entry.txt` in this repository and writes it unchanged to `/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` if that variable is set. Before writing it checks the gate: the line must be non-blank, between 1 and 140 characters, and exactly one line. The text never changes, so the two runs the grader performs produce identical bytes. The output file is written with mode 0644.

## Try it

```sh
node main.ts
cat /output/entry.txt
```

To write somewhere else instead:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
