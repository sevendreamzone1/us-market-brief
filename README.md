# US Market Brief

Public news and market dashboard for TQQQ, TECL, HIMS and ORCL. Built as a dependency-free Cloudflare Worker for Sites hosting. Source is kept separate from the reusable GitHub starter.

Run `npm test`, `npm run build`, and `npm run dev` (http://localhost:4173). `node scripts/check-feeds.mjs` checks live upstream access.

## Data contract

- `GET /api/news`: Google News U.S. top, business and technology RSS headlines within 48 hours; cached five minutes. Each story includes publisher, publication time and source link. Failed categories are exposed.
- `GET /api/quotes?symbols=TQQQ,TECL,HIMS,ORCL`: Nasdaq last-reported quotes with price, change, market status, real-time flag and source trade date. Maximum 12 validated symbols. Cached one minute. Individual source failures return an unavailable item, never a fabricated price.
- `GET /api/constituents?fund=TQQQ|TECL`: Wikipedia constituent tables, cached six hours. TQQQ uses Nasdaq-100 companies. TECL uses the S&P 500 Information Technology sector as an explicitly labeled benchmark proxy. These are not complete fund holdings or guaranteed issuer index files. Source attribution and license are shown.
- `GET /health`: application health only; does not assert upstream availability.

The server fetches data on requests. Visitors receive fresh data subject to cache limits, and open pages refresh prices each minute and headlines every five minutes. There is no unattended ingestion job or stored historical database. No app login, trading, personalized advice, or API credentials are required. Public feeds may throttle requests; a licensed provider should replace them before relying on a high traffic commercial service. Browser rendering escapes source text and accepts only HTTPS news links. No arbitrary URL proxy is exposed.

## Current limitations

The TECL company list is a sector proxy, not a verified complete benchmark export. Prices may be delayed, and issuer closing values can differ from the Nasdaq feed. Both leveraged ETFs have daily objectives and use derivatives. Upstream data access must be checked after hosting; local checks alone do not establish Cloudflare source access.
