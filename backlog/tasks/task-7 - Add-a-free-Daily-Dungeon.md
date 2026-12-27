---
id: TASK-7
title: Add a free Daily Dungeon
status: Done
assignee:
  - '@claude'
created_date: '2026-12-27T15:02:44Z'
updated_date: '2026-12-27T16:18:15Z'
field_updated_at:
  status: '2026-12-27T16:18:15.287Z'
  assignee: '2026-12-27T16:16:52.529Z'
  content: '2026-12-27T16:18:15.287Z'
labels: []
milestone: m-0
dependencies:
  - TASK-4
documentation:
  - doc-1
modified_files:
  - README.md
  - package.json
  - src/main.js
  - src/game/daily.js
  - src/game/rules.js
  - src/game/controller.js
  - src/components/Board.js
  - src/components/Home.js
  - src/components/Result.js
  - src/dialogs/Daily.js
  - src/dialogs/Menu.js
  - src/dialogs/Statistics.js
  - src/styles/daily.css
  - src/styles/home.css
  - tests/rules.test.js
  - tests/daily.js
ordinal: 7000
workflow_history:
  - at: '2026-12-27T15:02:46Z'
    status: To Do
  - at: '2026-12-27T16:16:52Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T16:18:15Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Offer a shared Classic puzzle without requiring an account or online leaderboard.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The same date produces the same starting deck for everyone. Only the first attempt can score, including across reloads.
- [x] #2 Unlimited unranked replays preserve the original result, local history calendar and streak.
- [x] #3 Players can share a summary with run metrics and room symbols as illustrated in section 8.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add src/game/daily.js: local-date seed, saved attempts, replay on resume, streak and share text. Extract replay from undo in rules.js.
2. Save every move of the scored attempt. Reloading resumes it. Refuse moves from a tab that has fallen behind.
3. After the result, offer the same dungeon as Practice only.
4. Add a Daily dialog with status, share button and month calendar, reached from home and the Daily result.
5. Hide seed, replay and new game in the menu during a scored attempt. Leaving keeps it saved.
6. Test date, resume, streak and share logic in Node, and reload, tab conflict, Practice isolation and layouts in Chromium.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Choices: the dungeon follows the player's local date and #1 is 2026-12-27. Each move of the scored attempt is saved under scoundrel.daily, so reloading resumes it. A tab that has fallen behind cannot change the result. An attempt left unfinished when the date changes stays open in the calendar and cannot be resumed. The streak counts consecutive days won. Squares show net health change per room: green none lost, orange 1 to 7, red 8 or more. Daily results count towards statistics and achievements; Practice replays do not. Limits of local storage: clearing browser data, changing the clock or practising the Daily seed first can get around the single attempt. How to Play moved to the link row on the title screen to make room; TASK-9 covers the full menu.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added a free Daily Dungeon with one resumable scored attempt, unlimited Practice replays, a results calendar, win streak and a copyable summary. All 16 Node tests and both browser suites passed, covering reloads, two tabs, Practice isolation and month changes. Desktop and phone layouts were checked in Chromium. No physical phone was tested.
<!-- SECTION:FINAL_SUMMARY:END -->
