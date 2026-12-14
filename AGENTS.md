# ShopLedger project notes

- This project is a CommonJS Express app started with `npm start` (`node server.js`).
- The `npm test` script is a placeholder. Focused tests use Node's built-in runner with `node --test`.
- Preserve `data/db.json` and any existing package lockfile when investigating or testing; use disposable copies for reproduction.
- For Ticket 1 (Invoice & GST mismatch), keep application changes within `lib/invoice.js`. Inspect `lib/tax.js`; change it only if evidence proves it is required.
- Keep changes focused and explain verified behavior separately from assumptions.
