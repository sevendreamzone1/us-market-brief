# Quality

Run `npm.cmd test` and `npm.cmd run build`. Data tests check XML decoding, unsafe news URL rejection, changed constituent schemas, malformed requests, and HTML/health responses. Live feed verification exercises news, all four featured quotes and both constituent sources. Client inline JavaScript syntax is checked separately. No browser automation is available in this session.

No scaffold validator is copied from the starter because this application does not preserve the full scaffold file inventory; use application checks above.
