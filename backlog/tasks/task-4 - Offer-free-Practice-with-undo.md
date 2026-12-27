---
id: TASK-4
title: Offer free Practice with undo
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:02:40Z'
updated_date: '2026-12-27T15:58:45Z'
field_updated_at:
  status: '2026-12-27T15:58:45.320Z'
  assignee: '2026-12-27T15:55:48.287Z'
  content: '2026-12-27T15:58:45.321Z'
labels: []
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - src/components/Board.js
  - src/components/HUD.js
  - src/components/Home.js
  - src/components/Result.js
  - src/dialogs/Guide.js
  - src/game/controller.js
  - src/game/rules.js
  - src/styles/home.css
  - src/styles/hud.css
  - src/styles/mobile.css
  - tests/browser.js
  - tests/rules.test.js
ordinal: 4000
workflow_history:
  - at: '2026-12-27T15:02:41Z'
    status: To Do
  - at: '2026-12-27T15:55:48Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:58:45Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Players need a space to learn difficult Classic rooms without risking their records.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Undo restores the prior playable state including cards, health, weapon history and room restrictions.
- [x] #2 Practice is unlimited and never submits a competitive score or changes a scored Daily result.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Offer unscored Practice with an optional seed from home. Record only successful moves and reconstruct prior states from the same seed for repeated undo, including terminal moves. Verify restrictions, room transitions, result and restart controls, and Classic isolation.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Practice logs only successful actions in memory and replays them from the original seed to restore the exact hand and scenery stream. It never assigns a numeric score or writes results. Daily is still pending in TASK-7, so there is no live Daily integration to exercise.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added unlimited Practice and repeated Undo from play or results, including U on the keyboard. Verified losing and rewinding TEST, potion and carry-over state in PLAY, and avoidance plus weapon history in BATTLE. A separate 2238 run won, rewound and won again without a score. All 11 rules tests, offline Chromium desktop and touch checks and git diff --check passed.
<!-- SECTION:FINAL_SUMMARY:END -->
