---
name: backend
description: Implement approved API operations and server business rules within the selected backend architecture.
---
# Backend implementation

Read the relevant requirement, docs/API_SPEC.md, and selected architecture. Define operation inputs, outputs, errors, and authorization before implementation. Resolve missing runtime decisions rather than introducing an unselected framework.

Keep transport concerns separate from business rules where the existing architecture supports it. Validate inputs at the boundary, enforce identity and resource ownership on the server, and keep sensitive data out of public errors and logs. Use transactions, idempotency, and bounded queries where the operation needs them.

Verify success, relevant invalid requests, and forbidden access with targeted tests. Update the contract and progress for changed behavior.
