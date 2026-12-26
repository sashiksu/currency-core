// AUTO-GENERATED — do not edit by hand. Run `npm run codegen:currencies` to regenerate.
// Source of truth: src/data/{fiat,crypto,historical}.ts.
// Drift is enforced in CI via `npm run codegen:currencies:check`.

import type { Currency } from "../types";

export const BGN: Currency = {
  "code": "BGN",
  "numericCode": 975,
  "name": "Bulgarian Lev",
  "symbol": "лв",
  "symbols": [
    "лв",
    "lv",
  ],
  "decimals": 2,
  "rounding": 1,
  "countries": [
    "BG",
  ],
  "status": "historical",
  "withdrawnDate": "2026-01-01",
  "successor": "EUR",
  "type": "fiat",
};
