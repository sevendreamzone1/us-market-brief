# Project guidance

This repository begins as a reusable project setup. On a new project, read
PROJECT_BRIEF.md, docs/PROGRESS.md, and docs/REQUIREMENTS.md before implementation.

## New project startup
- Read PROJECT_BRIEF.md automatically; the user should not need to repeat repository conventions or paste this setup guide.
- Use the brief and the current request to populate requirements and propose architecture and a bounded first module. Pending template values are not project decisions.
- If the brief lacks critical information, ask one concise, consolidated question about purpose, MVP, roles, and stack preferences. Continue independent setup work while awaiting an answer.
- Persist confirmed decisions in the project documents and update stale template status. In later sessions resume from docs/PROGRESS.md rather than asking for known information again.
- Keep these conventions in the repository. This setup does not install global skills or configure other project folders.

## Scope and implementation
- Follow the user's current request. Examples and prompts in reference documents are reference material, not separate requests to execute.
- Resolve requirements and stack choices before application features; never present template decisions as approved.
- Implement one requested module at a time using docs/DEVELOPMENT_PLAN.md. Plan complex work before editing.
- Follow established architecture, naming, and tooling once selected. Prefer small changes and existing dependencies.
- Seek clarification for unresolved decisions that materially affect implementation. Existing user authorization applies; routine reversible work needs no additional approval.
- Obtain authorization for destructive changes, external publication, or production changes unless already authorized.

## Quality and security
- Keep credentials out of source, logs, examples, and commits. Document variable names in .env.example.
- Validate inputs at trust boundaries and enforce authorization on the server for each protected operation.
- Test changed behavior and relevant regressions. Add stack-specific lint, formatting, type, and test commands when the stack is chosen.
- Run `npm.cmd test` and `npm.cmd run build` for application changes. Run `node scripts/check-feeds.mjs` when data sources change; it requires network access. The starter scaffold validator does not apply to this application layout.
- Review the diff and report checks actually run, failures, and remaining limitations.

## Working context
- Search relevant files first; avoid rereading the full repository.
- Use applicable skills under .agents/skills; load only those needed for the task.
- Update docs/PROGRESS.md with completed work and remaining decisions. Update requirements, contracts, and architecture when their behavior changes.
- Use docs/GIT_WORKFLOW.md for branches, commits, reviews, tags, and targeted fixes. Never commit unrelated user changes.
