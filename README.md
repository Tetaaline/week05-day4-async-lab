# Async Lab

Class session: Week 5, Day 4 (Thursday): Asynchronous JavaScript (Promises & Async/Await)

## What it does

- **`day4.js` (Parts 1–2):** predicts and then proves the order in which the event loop runs normal code, promise callbacks and timers. It also builds promises by hand: `wait(ms)`, a `countdown(n)` with async/await, and a `coinFlip()` handled with `.then/.catch` and with `try/catch`.
- **Vite page (Parts 3–4):** each part has its own section.
  - `getJSON(url)` helper that throws when the response is not ok (`src/api.js`)
  - Random quote button with loading and error states (`src/quote.js`)
  - Product grid from DummyJSON with a loading skeleton (`src/products.js`)
  - Current Kigali temperature from Open-Meteo (`src/weather.js`)
  - Users with their number of posts, loaded together with `Promise.all`, plus a second version with a broken URL that uses `Promise.allSettled` so the users still show (`src/users.js`)

## How to run

Promise drills (Node.js 22 or newer):

```bash
node day4.js
```

Web page:

```bash
npm install
npm run dev
```

Then open the link Vite prints (usually http://localhost:5173).

## Author

Teta Aline
