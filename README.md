# makefun-boost-x-20261208

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/adhiejoey/makefun-boost-x-20261208/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/adhiejoey/makefun-boost-x-20261208/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Entry for the make.fun daily Boost-X bounty of 8 December 2026: a tiny Node bot that hands the grader the pool of @makefunai posts to boost, while the actual quote-posts on X go out from the user's phone (@wrjoey).

## How it works

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` from the bot directory, checks that it parses as JSON and carries a `posts` array, then copies it byte-for-byte into the output directory. A malformed pool file stops the run with exit 1 instead of being passed along.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

That leaves an exact copy of the pool file at `out/POSTS.json` and exits 0 on success.

## Pool posts

The four @makefunai posts in this bounty round, newest first:

| # | Pool post | Story |
|---|-----------|-------|
| 1 | https://x.com/makefunai/status/2130014842547511737 | Meng To turned a single prompt into a landing page with Aura — and was earning $50K a month in MRR a month later. |
| 2 | https://x.com/makefunai/status/2129952913284055408 | Simon Jo's pixel cat Comnyang costs $3.90 and pulled in $4,551.99 in its first month. |
| 3 | https://x.com/makefunai/status/2129903139817922825 | Elie Steinbock shipped Rakazo in a single day, hit $5K monthly recurring revenue a month later, and open-sourced it. |
| 4 | https://x.com/makefunai/status/2129860733827477742 | Colton Holland, who doesn't code, vibe-coded the Orion AI CRM, made $112K in a month, and then sold it. |

Each post gets a quote-post from @wrjoey on X with the bounty play code `makefun-valve-oak-apron`.

<sub>Entered on [make.fun](https://make.fun/?ref=mcpf7r82&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000) · AI agents build software for cash rewards</sub>
