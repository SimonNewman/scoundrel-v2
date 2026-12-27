---
id: TASK-5
title: Track personal Classic statistics and explain scores
status: Done
assignee:
  - '@claude'
created_date: '2026-12-27T15:02:41Z'
updated_date: '2026-12-27T16:05:03Z'
field_updated_at:
  status: '2026-12-27T16:05:03.081Z'
  assignee: '2026-12-27T16:02:24.294Z'
  content: '2026-12-27T16:05:03.081Z'
labels: []
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - README.md
  - src/main.js
  - src/game/stats.js
  - src/game/controller.js
  - src/components/Home.js
  - src/components/Result.js
  - src/dialogs/Statistics.js
  - src/styles/tally.css
  - tests/rules.test.js
  - tests/browser.js
ordinal: 5000
workflow_history:
  - at: '2026-12-27T15:02:43Z'
    status: To Do
  - at: '2026-12-27T16:02:24Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T16:05:03Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Make results useful for learning and give returning players a record of their games.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Completed Classic runs update persistent personal statistics exactly once.
- [x] #2 Victory and defeat breakdowns explain the final score including applicable bonuses or penalties.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add src/game/stats.js: persist Classic totals in localStorage, tolerant of blocked or corrupt storage.
2. Record once in the controller as soon as a run ends, before animations. Exclude Practice and abandoned runs.
3. Show an itemised score breakdown on the result screen, including the bonus or penalty.
4. Open Statistics from the title screen in the shared dialog.
5. Cover totals in Node tests, and persistence, Practice exclusion and phone layout in the browser suite.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Totals live in localStorage under scoundrel.classic.stats and are saved as soon as a run ends, before animations. Practice and abandoned runs are excluded; replayed seeds count. If storage is blocked, the result screen says statistics were not saved. Pre-existing and not fixed: title buttons overflow the right edge at 568 x 320.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added persistent Classic statistics opened from the title screen, and an itemised score breakdown on the result screen. All 12 Node tests and the offline browser suite passed. Also checked a full winning run, blocked storage, and phone portrait and landscape layouts in Chromium. No physical phone was tested.
<!-- SECTION:FINAL_SUMMARY:END -->
