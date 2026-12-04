---
name: code-review
description: Review a proposed code diff for correctness, regressions, maintainability, and missing verification without changing implementation unless requested.
---
# Code review

Determine the review base and scope, then inspect the diff and only the surrounding code needed to assess behavior. Compare changed behavior with requirements and contracts.

Prioritize concrete defects, access-control gaps, data loss, and regressions. Ground findings in an observable trigger and a precise file location. Distinguish defects from preferences and speculation. Assess whether tests exercise the behavior rather than repeat implementation.

Report findings by impact with a concise fix direction. If none are found, say so and list material verification limits. Do not edit implementation during a review-only request.
