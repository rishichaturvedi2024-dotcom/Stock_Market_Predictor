# StockMind: a stock dashboard interface

A front-end demo of a trading dashboard: market overview, stock analysis and model comparison pages.

**All data is simulated.** Prices, signals, predictions and accuracy figures are randomly generated in the browser. There is no trained model, no market data feed and no backend, so nothing here should inform a trade.

## What it demonstrates

- A multi-page dashboard layout with Next.js, TypeScript and Tailwind CSS
- Interactive price, MACD, RSI and sector charts with Recharts
- Components that update on a timer, as they would with a live feed

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## To make it real

1. Load daily prices from a real source and store them.
2. Predict the next day's return, and compare against "no change" and a moving average.
3. Test on later dates than the model was trained on, and include trading costs.
4. Replace the simulated values page by page, and remove the notice only when none are left.
