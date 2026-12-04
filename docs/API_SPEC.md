# API specification

See README.md Data contract for routes and schemas. All operations are public read-only GET. Query symbols are validated and capped at twelve; funds are restricted to TQQQ and TECL. Unknown routes return 404; writes return 405; invalid query values return 400; upstream failures return 502. Individual quote failures remain items with an error field in a successful collection response.

No credentials, personal data, or stack traces are returned. Routes are idempotent and responses can be retried. Client preserves original source timestamps on previously fetched values.

GitHub Pages serves `data/news.json`, `data/quotes.json`, `data/constituents-TQQQ.json`, `data/constituents-TECL.json`, and `data/status.json`. The first four reuse the collector response schemas; status includes build time, collection failure notice, and quote data timestamp. All are public read-only static resources. The static browser adapter filters requested quote symbols locally. No `/api/` endpoints run on GitHub Pages.

Quotes also carry the source `exchange` field for widget symbol resolution. TradingView delayed quotes are displayed by its official iframe integration; no API for extracting those prices is exposed or used by the app. The local widget script loads `data/quotes.json` only for exchange metadata.
