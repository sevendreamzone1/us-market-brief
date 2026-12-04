# US Market Brief

Confirmed 2026-12-04, Asia/Colombo: build and publish a public website with automatic updates for major U.S. news, TQQQ, TECL, HIMS and ORCL, and TQQQ/TECL underlying stock lists with prices. Visitors are read-only; owner maintains source. No visitor login, trading, payments or personal data storage.

Updated hosting requirement: user explicitly requested GitHub publication and hosting. Current stack: vanilla accessible HTML/CSS/JS exported to GitHub Pages, with GitHub Actions collecting news, prices and constituent snapshots every 30 minutes. The earlier Cloudflare Worker is retained for local development and data collection. Nasdaq quotes, Google News RSS, and Wikipedia stock lists. TECL is explicitly a sector proxy; upgrading to verified issuer benchmark data remains open.

See docs/PROGRESS.md for current state and README.md for runtime/API instructions.
