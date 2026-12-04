# Deployment

Current target: public GitHub repository `sevendreamzone1/us-market-brief` and GitHub Pages using Actions. `npm run build` produces `pages-dist/` with static HTML and JSON snapshots. `pages.yml` tests, collects data, uploads a Pages artifact and deploys. It runs on main pushes, manual dispatch and every 30 minutes. Permissions are read-only source plus narrowly scoped Pages write/OIDC in the deploy job. No user-provided secrets are required.

No database migrations. Rollback: revert the specific application commit and run the Pages workflow. Cached source-dated snapshots cover feed outages; a banner identifies failed refreshes. Check Actions logs, the Pages URL, key JSON files, quote timestamps and both company lists after publishing. The earlier Sites deployment remains online; no unpublishing was requested.
