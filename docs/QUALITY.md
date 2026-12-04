# Quality

Run `npm.cmd test` and `npm.cmd run build` (network required). Data tests check XML decoding, unsafe news URL rejection, changed constituent schemas, malformed requests, and HTML/health responses. Pages tests check relative paths, browser script syntax, adapter compatibility and preservation of original dates with an outage warning. Complete collection verifies all featured and underlying quotes plus both constituent sources. After publishing verify GitHub Actions and public HTML/data HTTP responses. No browser automation is available in this session.

No scaffold validator is copied from the starter because this application does not preserve the full scaffold file inventory; use application checks above.

Delayed-streaming tests cover TradingView exchange mapping, rejection of malformed/unknown symbols, selection configuration and separation from snapshots. All eleven tests pass. Widget browser rendering cannot be verified in this environment; direct access to the official script CDN returns a connection reset. Public deployment checks verify the integration HTML and local script, not the cross-origin prices themselves.
