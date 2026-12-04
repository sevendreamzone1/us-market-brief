# US Market Brief

Public news and market dashboard for TQQQ, TECL, HIMS and ORCL. Published with GitHub Pages. A dependency-free Node build collects data snapshots, then GitHub Actions deploys the static HTML and JSON. Source is kept separate from the reusable GitHub starter. The earlier Worker implementation remains available for local development.

Run `npm test`, then `npm run build` with network access to produce `pages-dist/`. `npm run dev` previews the original Worker at http://localhost:4173. `node scripts/check-feeds.mjs` checks live upstream access. On Windows use `npm.cmd` if PowerShell blocks `npm.ps1`.

Website: https://sevendreamzone1.github.io/us-market-brief/

Source: https://github.com/sevendreamzone1/us-market-brief

## GitHub Pages publication

`.github/workflows/pages.yml` builds and publishes on main pushes, manual runs, and a 30-minute UTC schedule. GitHub can delay scheduled runs. Each build collects news, both constituent lists, and all featured/underlying quotes. Static clients read relative `data/` JSON files and check for newly published data each minute. No server or browser cross-origin proxy is required. GitHub Pages must use the GitHub Actions publishing source.

The workflow caches the last snapshot. If collection fails, it retains that snapshot and shows an outage banner with original timestamps. A checked initial snapshot is included as the first-run fallback; it is not represented as current data. Failed collections do not advance the data timestamp.

## Continuously updating delayed quotes

The public site now embeds free TradingView market watchlists for the four featured tickers and the visible ETF company page. They update in the visitor's browser independently of the 30-minute snapshot schedule. Fund selection, company search and pagination update the company watchlist. Collected prices stay in a separately labeled snapshot table. Unknown TECL symbol exchanges are omitted rather than guessed.

TradingView states that its free stock widgets stream delayed exchange data: https://www.tradingview.com/widget-docs/faq/data/ . A paid personal TradingView subscription does not remove the widget delay. The provider iframe owns its quote dates and market status; the app does not claim a live connection or freshness merely because its script loaded. TradingView attribution and fallback links remain visible. Browser blocking or provider outages can prevent widgets from loading.

## Collector data contract

- `GET /api/news`: Google News U.S. top, business and technology RSS headlines within 48 hours; cached five minutes. Each story includes publisher, publication time and source link. Failed categories are exposed.
- `GET /api/quotes?symbols=TQQQ,TECL,HIMS,ORCL`: Nasdaq last-reported quotes with price, change, market status, real-time flag and source trade date. Maximum 12 validated symbols. Cached one minute. Individual source failures return an unavailable item, never a fabricated price.
- `GET /api/constituents?fund=TQQQ|TECL`: Wikipedia constituent tables, cached six hours. TQQQ uses Nasdaq-100 companies. TECL uses the S&P 500 Information Technology sector as an explicitly labeled benchmark proxy. These are not complete fund holdings or guaranteed issuer index files. Source attribution and license are shown.
- `GET /health`: application health only; does not assert upstream availability.

The routes above describe the retained Worker implementation and the build-time collector. GitHub Pages serves static snapshot files instead of these API endpoints. Its scheduled workflow updates data while no visitors are present. No historical database, app login, trading, personalized advice, or market API credentials are required. Public feeds may throttle requests. Browser rendering escapes source text and accepts only HTTPS news links. No arbitrary URL proxy is exposed.

## Current limitations

The TECL company list is a sector proxy, not a verified complete benchmark export. Prices may be delayed, and issuer closing values can differ from the Nasdaq feed. Both leveraged ETFs have daily objectives and use derivatives. Upstream data access must be checked after hosting; local checks alone do not establish Cloudflare source access.
