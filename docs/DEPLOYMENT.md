# Deployment

Sites hosts the Worker. `.openai/hosting.json` records its immutable project identity. Build using `node scripts/build.mjs`, then use the Sites source workflow helper to push exact source and package the build. Save and deploy that matching archive. Public access was requested and confirmed through Sites.

No environment secrets or database migrations. Rollback: deploy a previously saved, working Sites version. External feed outages should display source errors rather than guessed values. No uptime or recurring unattended content job is configured.
