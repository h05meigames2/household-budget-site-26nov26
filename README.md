[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/h05meigames2/household-budget-site-26nov26/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/h05meigames2/household-budget-site-26nov26/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Dompet Keluarga — Household Budget Site

A household budget site for the Arunika family (father, mother & 1 child), built for the
[best-household-budget-site-20261126-1457 bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457)
on make.fun. Static files only — no build step, no network requests, works on desktop and on a phone.

## What it does

- **Dashboard** (`#/dashboard`): November at a glance — income Rp12.500.000, spending Rp8.770.000,
  remaining Rp1.730.000, savings rate 16%, a donut of spending by category, a 6-month income-vs-spending
  chart, tightest budgets, biggest expenses, and savings-goal progress.
- **Transaksi** (`#/transaksi`): 38 November + 30 October 2026 transactions with real dates, merchants
  and amounts; filter by category, search, add a transaction (totals update everywhere, saved in
  localStorage), delete any row.
- **Anggaran** (`#/anggaran`): monthly budget vs actual per category with progress bars and
  over/under flags — Tagihan exceeds budget by Rp120.000, Hiburan by Rp135.000, the rest stay inside.
- **Tujuan** (`#/tujuan`): two savings goals — Dana Darurat Rp9.400.000 of Rp15.000.000 and Liburan
  Keluarga Rp3.850.000 of Rp6.000.000 — with +Rp100rb / +Rp250rb / +Rp500rb contribution buttons.
- **Laporan** (`#/laporan`): category breakdown with shares, top-5 expenses, 6-month trend, and an
  October-vs-November comparison table, plus concrete tips for next month.

Everything the household edits is saved on the device (localStorage); a "Reset data contoh" button in
the footer restores the original November figures. Month selector switches between October and
November 2026, and every view recomputes from the same data.

## Run it

```sh
# serve app/ at http://localhost:8080
python3 -m http.server 8080 --directory app
# or: node serve.ts
```

Then open http://localhost:8080 — no internet needed.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — shell, navigation, footer
- `app/style.css` — the whole design (deep green + warm paper)
- `app/data.js` — household figures: income, categories, budgets, 68 transactions, goals, 6-month trend
- `app/charts.js` — hand-drawn SVG donut + grouped-bar charts
- `app/views.js` — one renderer per route
- `app/main.js` — hash router, store (localStorage) and all form/button wiring
- `screenshots/` — 4 screenshots of the site (desktop dashboard, budget, phone dashboard, report)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?ref=77v1ce78&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
