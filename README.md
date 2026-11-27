# DealHound — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/vyan0089-afk/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/vyan0089-afk/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A working Black Friday deal finder: 26 real deals at Amazon, Best Buy and
Walmart, every price read on 27 November 2026 from a named deals source.
Search and filters by category, store and discount that work; sorting by
biggest saving; an honest NEW LOW / STRONG / ROUTINE verdict on every deal
with its evidence; and the same product compared across stores.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Static files only (`app/`), no build step, no network requests. Deals live in
`app/data.js`; pages are hash-routed (`#/`, `#/deal/<id>`).

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.
