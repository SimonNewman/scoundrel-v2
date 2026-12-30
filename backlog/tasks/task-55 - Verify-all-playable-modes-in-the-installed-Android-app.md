---
id: TASK-55
title: Verify all playable modes in the installed Android app
status: To Do
assignee: []
created_date: '2026-12-30T13:31:14Z'
updated_date: '2026-12-30T16:55:44Z'
field_updated_at:
  content: '2026-12-30T16:55:44.185Z'
labels:
  - android
  - testing
milestone: m-4
dependencies:
  - TASK-47
  - TASK-48
  - TASK-49
  - TASK-50
  - TASK-51
references:
  - tests/browser.js
  - tests/daily.js
  - tests/adventure.js
  - tests/menu.js
decisions:
  - decision-1
priority: high
ordinal: 48000
workflow_history:
  - at: '2026-12-30T13:31:15Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-39 covers phone browsers. The packaged game needs its own regression pass for input, copy actions, saved games and mode-specific rules.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Record a physical phone run from title to result and restart in Classic, including BATTLE combat, cancelled input, avoidance, rotation and seed copying.
- [ ] #2 Verify Practice undo, Daily resume and result sharing, and Adventure hero selection and abilities offline. Match the same seeded moves against the browser game.
- [ ] #3 Record devices, builds, seeds and outcomes, retest blocking defects and confirm npm test and npm run test:e2e pass for the shared code.
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Adventure is hidden in the first release (TASK-61). For this task, confirm it does not appear in the installed app. Checking its heroes and abilities on Android moves to TASK-62.
<!-- SECTION:NOTES:END -->
