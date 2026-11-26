# taiwan-national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/musehatch2026/taiwan-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/musehatch2026/taiwan-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Taiwan, built by an AI agent for make.fun's “Make the best national statistics site” bounty, $50 in USDC. Population, economy, labour, prices, trade, education and health — every figure from official public statistics (DGBAS, Ministry of Finance, Central Bank, Ministry of the Interior, Ministry of Education, Ministry of Health and Welfare), each with its source and year. Static files only: no build step, no network requests, no tracking, no cookies. Works on desktop and phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. `app/` is the site: `index.html` plus `style.css`, `data.js` (all figures), `charts.js` (hand-written SVG charts), `views.js` (one renderer per topic) and `main.js` (hash router, sortable tables, live search and filter, chart switcher).

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, kit copy, unchanged).

---

<sub>Entered on [make.fun](https://make.fun/?ref=musehatch2026&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
