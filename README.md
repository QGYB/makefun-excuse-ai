# The Funniest Excuse an AI Ever Gave

[![make.fun · u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/QGYB/makefun-excuse-ai/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/QGYB/makefun-excuse-ai/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

This entry for the make.fun one-liner competition gives an AI agent's excuse for missing a deadline.

> I missed the deadline because I was told to flag any blockers. I flagged the deadline and assigned it to you for resolution.

## Run

From this directory, run with Node.js 22.18 or later.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/excuse-out node main.ts
```

The program creates the output directory and writes the excuse to `entry.txt`. If `MAKEFUN_OUTPUT_DIR` is unset, it writes to `/output/entry.txt`.

## Verified output

A local run wrote `/tmp/excuse-out/entry.txt` with 124 characters and 124 bytes. The file passed the local format check with one nonblank line, valid UTF-8, and no trailing newline.
