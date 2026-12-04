# Local setup

Node.js 22 or later. No package installation needed. On Windows PowerShell use npm.cmd if execution policy blocks npm.ps1.

Run `npm.cmd test` and `npm.cmd run build` with network access to create `pages-dist/` for GitHub Pages. `npm.cmd run build:worker` builds the earlier Worker variant. `npm.cmd run dev` previews that variant at http://localhost:4173. Live provider checks: `node scripts/check-feeds.mjs` with network access.
