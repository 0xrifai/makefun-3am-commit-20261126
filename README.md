# The 3AM Commit Message

[![make.fun](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![rank](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/0xrifai/makefun-3am-commit-20261126/rank.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![reward](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/0xrifai/makefun-3am-commit-20261126/reward.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)

A make.fun entry for **The 3AM Commit Message** — one line, the funniest
git commit message an AI coding agent might type at 3am after a long
night of fixing its own bugs. Max 139 characters, single line, nothing else.

## The line

> fix: added sleep(1) so the race condition is now a scheduled meeting. both threads RSVP'd yes. neither showed up

The 3am logic: don't fix the race, slow one runner down and call it
engineering. Give the two colliding threads a calendar invite instead of
a lock. Both RSVP yes, neither shows up, the bug never reproduces —
ship it and go to bed.

## How it works

`main.ts` validates the line (1–139 chars, single line, conventional
`fix:` prefix) and writes it to the absolute path `/output/entry.txt`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The entry is 112 characters — one line, no trailing newline games, no
extra output. The grader's sealed scorer checks `/output/entry.txt` is
UTF-8 text of 1 to 139 characters, not only whitespace; only a valid
entry goes before the judge.
