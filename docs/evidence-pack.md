# Codex Evidence Pack — Invoice GST Mismatch

## Change

The invoice used a separate tax and coupon calculation from order pricing. It now uses the shared pricing calculation and honors the discount stored on each order, including when a coupon is deactivated later.

- Pull request: [#1 — Fix invoice totals and GST breakdown](https://github.com/nabinbasak/shopledger-legacy-workshop/pull/1)
- Commit: [`0f3ef0d`](https://github.com/nabinbasak/shopledger-legacy-workshop/commit/0f3ef0d)

## Verification

- Before the fix, the corrected characterization expectations failed against the old invoice calculation.
- After the fix, `node --test` passed: **5 tests, 0 failures**.
- The running app's reconciliation API reported **8 orders checked, 0 mismatches, ₹0.00 delta** after restarting the stale server.
- Browser check used an isolated project copy. The test order was written only to that copy; repository `data/db.json` was not modified.

## Screenshots

- [Dashboard reconciliation status](evidence/dashboard-reconciliation.png)
- [Invoice for isolated test order 1010](evidence/invoice-order-1010.png) — subtotal ₹660.00, discount ₹66.00, GST ₹29.70, total ₹623.70.
