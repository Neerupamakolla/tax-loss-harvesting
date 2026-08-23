# Tax Loss Harvesting — KoinX Frontend Assignment

A responsive React tool that shows realised capital gains before and after
tax-loss harvesting, with a live-updating "after harvesting" view driven by
holding selection.

## Stack

- React 18 + Vite
- Plain CSS (design tokens in `src/index.css`, no framework)
- Mock API layer (`src/mockApi.js`) — Promise-based with simulated latency
  and an occasional simulated failure so loading/error states are real, not
  hardcoded. Append `?safe=1` to the URL to force every mock call to succeed.

## Setup

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to /dist
npm run preview   # preview the production build
```

Node 18+ recommended.

## Project structure

```
src/
  App.jsx                     — data fetching, selection state, gain math
  mockApi.js                  — mock Holdings & Capital Gains endpoints
  index.css                   — design tokens + all styling
  components/
    CapitalGainsCard.jsx      — pre/post harvesting summary card
    HoldingsTable.jsx         — selectable holdings table
  utils/format.js             — INR currency + quantity formatting
```

## How the numbers work

- **Pre-Harvesting** always reflects the raw Capital Gains API response.
- **After Harvesting** starts as a mirror of Pre-Harvesting, then for every
  selected holding: a positive `stcg`/`ltcg` gain is added to that term's
  profits, a negative one is added (as a positive number) to that term's
  losses. Net and realised gains are recalculated from the adjusted totals.
- The savings banner appears only when
  `Pre-Harvesting realised gains > Post-Harvesting realised gains`, and shows
  the difference between the two.

## Assumptions

- The assignment's Figma/API-response links weren't reachable from this
  environment, so holdings and capital-gains mock data were authored by hand
  to match the documented schema (`coin`, `coinName`, `logo`,
  `totalHoldings`, `averageBuyPrice`, `currentPrice`, `stcg`/`ltcg`
  `{gain, balance}` per holding; `stcg`/`ltcg` `{profits, losses}` for the
  capital gains summary) and are close enough in shape to swap for the real
  responses with no component changes — just edit `HOLDINGS` and
  `CAPITAL_GAINS` in `src/mockApi.js`.
- "Amount to Sell" is populated with the full `totalHoldings` of a row when
  selected (partial-sell input wasn't specified in the brief).
- Currency is formatted as INR since the worked example in the brief used ₹.

## Bonus items included

- Mobile responsive (cards stack under 760px, table scrolls horizontally)
- Reusable, prop-driven components with no duplicated markup
- Visual feedback on row selection (highlighted row, live-updating card)
- Loading (skeleton) and error (retry) states for both mock API calls
- Select-all / indeterminate checkbox in the table header

## Screenshots

Add screenshots here after running `npm run dev` and capturing the app —
placeholders were intentionally left out rather than fabricated.

## Deploying

Push this repo to GitHub, then import it into Vercel or Netlify with the
default Vite build settings (`npm run build`, output directory `dist`).
