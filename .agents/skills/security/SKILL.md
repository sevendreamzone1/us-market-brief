---
name: security
description: Review or implement authentication, authorization, secret handling, and trust-boundary protections for a requested application change.
---
# Security work

Identify the changed trust boundary, sensitive data, and authorized actors. Inspect actual code paths and dependency configuration; distinguish confirmed vulnerabilities from hypotheses.

Check server-side resource authorization, input handling, session behavior, public errors, and secret handling relevant to the task. Prefer existing vetted mechanisms over custom cryptography or identity protocols. Avoid broad unsolicited audits unrelated to the requested change.

For findings, provide severity, file location, realistic trigger, impact, and a proportionate fix. Test permitted and denied behavior using synthetic data. Record remaining uncertainty; do not claim a complete security assessment from scaffold checks.
