# Shop on Wheels — demo app

Mobile-first demo of Shop on Wheels, a trust-first phone repair marketplace for Lahore
(Entrepreneurship MGT11806, University of Lahore).

Built with React + Vite. No backend: bookings, reviews and the technician application are
saved in the browser (localStorage). Technicians and reviews are sample data for the demo.

## Run locally

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). Use your browser's phone view
(DevTools → device toolbar) or open it on your phone on the same Wi-Fi with `npm run dev -- --host`.

## Deploy on Vercel

1. Put this folder in a GitHub repository (upload the files, or `git init`, commit, push).
2. On vercel.com: **Add New → Project → Import** the repository.
3. Vercel detects Vite. Keep the defaults (build `npm run build`, output `dist`) and press **Deploy**.

Or with the Vercel CLI from this folder: `npx vercel` (then `npx vercel --prod`).

## Demo script for class

1. Home → tap **Screen** → pick a technician → **Book repair**.
2. Choose a phone model, then visit type (watch the booking fee change), pick a time.
3. On the last step open **Where your money goes** to show the 90% / 10% split.
4. Confirm, then press **Next step** on the tracker until **Completed**.
5. Show the warranty slip, leave a rating, then open the technician again to see the new review.
6. Account → **Join as a technician** to show the supply side. **Reset demo data** clears everything.

## Pages

| Route | Page |
|---|---|
| `#/` | Home: search, problem types, example price slip, trust, top technicians |
| `#/find?issue=screen` | Technician list with problem chips, sort and area filter |
| `#/tech/:id` | Verified technician profile, prices (compatible / original parts), reviews |
| `#/book/:id` | 3-step booking: problem and part, visit type and time, price slip and confirm |
| `#/bookings` | Current and past bookings |
| `#/bookings/:id` | Tracker, warranty slip, rating, cancel |
| `#/account` | Details, warranty records, help, reset demo |
| `#/join` | Technician application with validation |
| `#/verify` | How technicians are verified |

## Pricing logic (`src/pricing.js`)

- Customer pays = technician quote + booking fee (shop Rs 100, home Rs 200, urgent Rs 300, Eid Rs 400)
- Technician receives = quote − 10% commission
- Platform earns = booking fee + 10% commission
