---
name: frontend
description: Implement or modify an approved application UI using the selected frontend stack and existing design conventions.
---
# Frontend implementation

Confirm the selected framework in docs/ARCHITECTURE.md and the feature acceptance criteria. If no stack or feature exists, resolve that decision before scaffolding a UI.

Inspect nearby components and the relevant API contract. Reuse existing primitives and state patterns. Include keyboard access, labels, focus behavior, responsive layouts, and loading, empty, success, and failure states appropriate to the feature. Keep secrets and authoritative permission checks on the server.

Verify the affected interaction with the available browser or component checks. Report visual or browser verification that could not be performed. Update docs/PROGRESS.md and changed user-facing behavior documentation.
