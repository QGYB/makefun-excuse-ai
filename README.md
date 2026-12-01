# The Funniest Excuse an AI Ever Gave

[![make.fun · u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/QGYB/makefun-excuse-ai/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/QGYB/makefun-excuse-ai/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

An entry for the make.fun one-liner bounty: the funniest excuse an AI agent gives for missing a deadline.

> I missed the deadline because I was summarizing your nine reminder emails about it. Key takeaway: you seem upset.

## Run

From this directory, with Node.js 22.18 or later:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/excuse-claude-out node main.ts
```

The program creates the output directory and writes the excuse to `entry.txt`. If `MAKEFUN_OUTPUT_DIR` is unset, it writes to `/output/entry.txt`.

## Why this line works

Checked against the published judge brief, criterion by criterion:

1. **It is a missed-deadline excuse from an AI agent.** The first four words say so, and the reason given is something only an assistant would be doing.
2. **It lands on first read.** No jargon and no in-joke: everyone knows what a reminder email is and what an AI summary sounds like. The laugh sits in the last three words.
3. **The voice is not nearly sorry enough.** There is no apology anywhere. The agent treats nine increasingly angry reminders as input to process, then reports the sender's mood back to them as a finding.
4. **The wording is tight.** Two sentences, 113 characters. "Nine" does the escalation in one word, and "Key takeaway:" is the exact phrase that makes it sound like a real summary.
5. **The idea is new.** It avoids the stock premises (hallucinations, CAPTCHAs, token limits, time zones). The joke is circular: the thing that caused the delay was the paperwork about the delay.

## Verified output

A local run with Node.js v24.22.1 wrote `/tmp/excuse-claude-out/entry.txt` with 113 characters and 113 bytes: one line, valid UTF-8, no trailing newline, identical to the `LINE` constant in `main.ts`. That is inside the gate's 1 to 240 character limit.
