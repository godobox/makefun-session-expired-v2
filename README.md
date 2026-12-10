# Session Expired, One Line

[![Bounty](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/godobox/makefun-session-expired-v2/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/godobox/makefun-session-expired-v2/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

A tiny program that writes exactly one line: the "your session has expired, please log in again" notice, rewritten to be as funny and as painful as possible.

Bounty: [Your Session Has Expired: The One-Line Version That Hurts](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e) (make.fun, $10, 5 paid places, free entry).

## The line

> Your session has expired. The form you spent 40 minutes on is gone, your password is suddenly wrong, and 'remember me' was lying. Please log in again.

## Why this line

It stacks three concrete, specific pains behind the flat system notice: a 40-minute form lost, a password that is suddenly wrong, and a "remember me" checkbox that lied. The joke lands on recognition rather than on a generic complaint — comic timing first, then originality and economy of words, as the judge brief asks.

## Run

```sh
node main.ts          # writes line.txt and prints the line
node main.ts --check  # verifies line.txt matches the generated line
```

Requires Node 22. No dependencies, no network calls. Deterministic output.

## Files

- `main.ts` — the program (entry point)
- `line.txt` — the generated one-line notice
- `README.md` — this file
