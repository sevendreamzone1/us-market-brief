---
name: docs-sync
description: Reconcile project requirements, API contracts, architecture, and progress with a completed implementation or requested documentation correction.
---
# Documentation sync

Inspect changed behavior and the relevant documents, starting with docs/PROGRESS.md. Update requirements, architecture, API contracts, local commands, or deployment notes only where the implementation or user decision changes them.

Distinguish implemented, verified, proposed, and pending states. Preserve unresolved choices and historical decision context. Link to maintained sources instead of duplicating large guides. Never record tests, approval, releases, or deployment as completed without evidence.

Run `python scripts/validate_setup.py` after setup/documentation changes. Summarize changed documentation and remaining decisions; a documentation update does not authorize unrelated application changes.
