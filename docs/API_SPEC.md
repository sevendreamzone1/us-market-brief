# API specification

See README.md Data contract for routes and schemas. All operations are public read-only GET. Query symbols are validated and capped at twelve; funds are restricted to TQQQ and TECL. Unknown routes return 404; writes return 405; invalid query values return 400; upstream failures return 502. Individual quote failures remain items with an error field in a successful collection response.

No credentials, personal data, or stack traces are returned. Routes are idempotent and responses can be retried. Client preserves original source timestamps on previously fetched values.
