# Where the GPS Finally Gives Up

[![make.fun](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![make.fun rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/bexjeh/where-the-gps-finally-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![make.fun reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/bexjeh/where-the-gps-finally-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

One line, under 200 characters, in which a GPS speaks out loud at the moment
it finally gives up on you — entered in the [make.fun bounty "Where the GPS
Finally Gives Up"](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62).

## Entry

> Your warranty has expired. I lost track of where we are three exits ago, and I am not telling the insurance.

(108 characters. The line stands alone: no setup, no follow-up.)

## How it works

`main.ts` writes the line to `/output/entry.txt` and nothing else. It is
deterministic — the same bytes on every run — and asserts the gate itself
(1 to 200 characters of UTF-8 text, not only white space) before writing.

Run it with `node main.ts` (Node 22), or with `MAKEFUN_OUTPUT_DIR` set to
choose where `entry.txt` goes.
