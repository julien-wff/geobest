## Retrospective: qol-improvements-v2

**Date:** 2026-04-04
**Schema:** spec-driven

### What Worked

- The task list was the real working document — 19 tasks with checkboxes gave a clear execution checklist and progress tracking
- Batching small tweaks into a single change was the right call; one spec per tweak would have been disproportionate overhead
- The "play, discover, batch" cycle (v1 → play → v2) is a natural and effective way to iterate on a game

### What Didn't

- The full artifact stack (proposal, design, 8 per-capability spec files) was overhead for a change where the scope was already fully understood upfront
- These artifacts were generated but not referenced during implementation — they added review cost with no implementation value

### Learnings

- For "known tweaks" changes (user already knows exactly what they want, changes are small and self-contained), skip straight to the task list — maybe with a one-paragraph context note
- The full spec-driven workflow earns its cost on exploratory or architecturally significant changes, not on batched UX polish

### Process Improvements

- Consider a lighter-weight workflow variant: context note + tasks only, no proposal/design/per-capability specs
- The task list is the most durable and useful artifact for implementation; invest there first
