---
name: deployment
description: Prepare or execute a requested release, staging deployment, or rollback using the selected runtime and hosting platform.
---
# Deployment

Read docs/DEPLOYMENT.md, docs/GIT_WORKFLOW.md, and the actual build configuration. Confirm the target environment, release commit, applicable authorization, and available credentials without printing secrets. If the runtime or host is unknown, prepare the missing decisions rather than inventing infrastructure.

Make build and validation artifacts reviewable before any required final approval. Check health probes, environment configuration, migrations, prior artifact availability, and recovery compatibility. Use narrowly scoped deployment permissions.

Execute external publication or production operations only within the user's authorization. After deployment verify health and critical behavior; follow the tested recovery plan if release criteria fail. Record exact artifact/version, checks, outcome, and remaining risks. Never claim a deployment from preparation alone.
