---
id: TASK-51
title: Keep Android runs and player records across restarts and updates
status: To Do
assignee: []
created_date: '2026-12-30T13:30:43Z'
labels:
  - android
  - mobile
milestone: m-4
dependencies:
  - TASK-46
references:
  - src/game/save.js
  - src/game/daily.js
  - src/game/stats.js
  - src/game/achievements.js
  - src/effects/audio.js
priority: high
ordinal: 44000
workflow_history:
  - at: '2026-12-30T13:30:44Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The browser stores progress locally. Android needs durable app storage while preserving seeded replay and keeping browser data independent.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 After process death, Continue restores the last saved hand, health and moves for Classic, Practice and Adventure. Daily resumes or retains the completed result without granting another attempt.
- [ ] #2 An in-place update preserves runs, Daily history, statistics, achievements and mute state. Document that existing browser saves do not transfer automatically.
- [ ] #3 Tests cover restart, failed writes and damaged data without overwriting unrelated progress. Browser save and replay tests still pass.
<!-- AC:END -->
