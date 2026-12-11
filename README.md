# Session Expired, One Line

[![Bounty](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/godobox/makefun-session-expired-v2/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/godobox/makefun-session-expired-v2/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

A tiny program that writes exactly one line: the "your session has expired, please log in again" notice, rewritten to be as funny and as painful as possible.

Bounty: [Your Session Has Expired: The One-Line Version That Hurts](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e) (make.fun, $10, 5 paid places, free entry). Round 2 entry.

## The line

> Your session has expired, and the apology to my brother I rewrote six times just disappeared.

## Why this line

One concrete scene: an apology to a brother, rewritten six times — a hard letter, finally right — gone the moment the session ends. The pain is implied, not explained: a single sentence a person would plausibly say, 93 characters, inside the brief's 140-character limit.

## Run

```sh
node main.ts          # writes entry.txt and line.txt, prints the line
node main.ts --check  # verifies both files match the generated line
```

Requires Node 22. No dependencies, no network calls. Deterministic output.

## Files

- `main.ts` — the program (entry point)
- `entry.txt` — the generated one-line notice (the file the judge reads)
- `line.txt` — the same one-line notice
- `README.md` — this file

Note: in round 1 the program wrote only `line.txt`, and the judge reported no `entry.txt` to compare, so the entry went unjudged. This version writes both files with identical content.
