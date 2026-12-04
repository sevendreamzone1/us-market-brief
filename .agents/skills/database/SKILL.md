---
name: database
description: Design or change database schemas, migrations, and queries for a selected persistence technology.
---
# Database changes

Confirm entities, ownership, data sensitivity, and the selected database. Inspect existing migration conventions and actual query access patterns before proposing schema or indexes.

Use constraints for invariants the database can enforce. Plan migration ordering, compatibility with deployed code, data backfill, and recovery. Distinguish reversible schema changes from data loss. Do not run destructive or production migrations without applicable user authorization.

Verify constraints and affected queries with the chosen database when available. Explain unmeasured performance assumptions. Record migration and recovery steps in docs/DEPLOYMENT.md and architectural decisions where material.
