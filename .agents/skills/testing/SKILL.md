---
name: testing
description: Add or run behavior-focused unit, integration, and regression checks for a requested application change.
---
# Testing

Map the changed acceptance criteria and failure cases to the smallest useful checks. Inspect existing test tooling and docs/QUALITY.md; do not introduce a framework before the stack is selected.

Use unit tests for isolated business rules, integration tests for boundaries and persistence, and browser checks for critical UI journeys as appropriate. Include relevant authorization and error cases. Keep fixtures synthetic and deterministic; isolate external services.

Run focused checks, then required project checks. Broaden only when risk, changes, or failures justify it. Report exact commands and outcomes, including skipped checks and missing infrastructure. Scaffold validation is not application coverage.
