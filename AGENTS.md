# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a Node.js/Express app with a browser-based point-of-sale UI. `server.js` mounts the handlers in `routes/` and serves `public/` (`index.html`, `js/app.js`, and `css/style.css`). Business logic lives in `lib/`: orders, inventory, pricing, coupons, tax, customer ledger, invoices, reports, dates, and JSON persistence. `config.js` holds shop and business settings. `data/db.json` is the local data store; `docs/architecture.svg` diagrams the application. There is no test directory or test suite currently.

## Build, Test, and Development Commands

- `npm install` installs dependencies from `package-lock.json`.
- `npm start` runs the app at `http://localhost:3000` (or the `PORT` environment value).
- `npm test` is currently a placeholder that exits with an error; no automated tests are configured.

There is no build, lint, or formatting script. For UI changes, run the server and check the relevant browser screen and API behavior manually.

## Coding Style & Naming Conventions

Follow the existing CommonJS style (`require` / `module.exports`) and use two-space indentation. Keep route handlers focused on HTTP input/output and put reusable business rules in `lib/`. Use lower camel case for variables and functions; use descriptive lower-case filenames such as `gst-reconciliation` only where established (most modules use names such as `pricing.js`). Preserve the existing JSON API shapes unless a change explicitly requires an API update. No formatter or linter is configured.

## Testing Guidelines

There is no test framework, coverage target, or established test naming convention. When adding tests, document the chosen runner and add a runnable npm script. For order-related changes, cover stock checks and release, coupon and tax totals, Khata balances, cancellations, and persisted records. Do not treat the current `npm test` placeholder as validation.

## Commit & Pull Request Guidelines

Recent commits use short, lowercase, descriptive summaries (for example, `customer khata credit ledger and order cancellation`). Follow that pattern and describe the user-visible change. Pull requests should explain the behavior changed, list manual checks or tests run, include screenshots for UI changes, and call out data or API-shape changes.

## Security & Data Handling

Keep credentials and environment-specific values out of source control. `data/db.json` contains operational records; use disposable local data when experimenting and avoid committing customer or transaction changes. Validate and escape user-supplied values at API and UI boundaries.
