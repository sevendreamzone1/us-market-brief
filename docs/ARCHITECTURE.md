# Architecture

Selected 2026-12-04: single dependency-free Worker serves page and allowlisted API routes. This avoids exposing third-party fetches to browser CORS and needs no secret keys. Runtime fetch uses source-specific timeouts, per-item quote failures, validated query symbols, and short in-memory caches. HTML rendering escapes external strings.

Alternative: framework + database + scheduled ingestion. Deferred because the first module only needs current source data; it would add state and operations without a requested archive or editorial workflow.

Hosting changed to GitHub Pages at the user's explicit request. Node imports the existing Worker collector at build time and exports static HTML plus five JSON files. The browser API adapter loads relative data files, which supports repository subpaths. GitHub Actions runs every 30 minutes and on pushes/manual dispatch, caches snapshots, and deploys a Pages artifact. Failed collection retains the last snapshot with an outage banner and original dates. No runtime backend, authentication, or personal data storage. See README.md for provider and freshness limits.

Free delayed streaming: the Pages exporter adds TradingView widget mounts and publishes `market-widgets.js`. TradingView's official embedding script owns its cross-origin iframe and market stream. The site does not scrape or export widget values into its snapshot table. Nasdaq quote exchange metadata resolves the corresponding TradingView market; unknown TECL exchanges are omitted rather than guessed. A row observer follows table selection; stable symbol lists do not reload widgets every minute. No API key is placed in the browser. Third-party widget failure leaves collected snapshots and a direct provider link available.
