---
name: debugging
description: Reproduce a reported software failure, establish its root cause, and make a focused repair with relevant regression verification.
---
# Debugging

Capture expected versus actual behavior, triggering input, environment, and error evidence. Reproduce with the smallest safe case; if reproduction is unavailable, state that limit and investigate concrete evidence.

Trace the failing path and test the most supported hypothesis before editing. Address the cause while preserving unrelated behavior. Avoid broad refactors and speculative dependency updates.

Run the reproduction after the fix and add a regression test when it meaningfully protects the behavior. Report cause, fix, and remaining uncertainty; remove temporary diagnostic data and avoid logging secrets.
