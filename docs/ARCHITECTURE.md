# Architecture

Selected 2026-12-04: single dependency-free Worker serves page and allowlisted API routes. This avoids exposing third-party fetches to browser CORS and needs no secret keys. Runtime fetch uses source-specific timeouts, per-item quote failures, validated query symbols, and short in-memory caches. HTML rendering escapes external strings.

Alternative: framework + database + scheduled ingestion. Deferred because the first module only needs current source data; it would add state and operations without a requested archive or editorial workflow.

No persistent data, authentication, or user input storage. Request-time refresh means background ingestion while no one is visiting is not configured. See README.md for cache intervals and provider limits. Hosted network access may differ from local checks.
