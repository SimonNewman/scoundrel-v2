---
id: TASK-2
title: Teach Classic with an interactive tutorial
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:02:37Z'
updated_date: '2026-12-27T15:54:02Z'
field_updated_at:
  status: '2026-12-27T15:54:02.910Z'
  assignee: '2026-12-27T15:51:25.411Z'
  content: '2026-12-27T15:54:02.910Z'
labels: []
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - src/dialogs/Tutorial.js
  - src/dialogs/Guide.js
  - src/dialogs/Combat.js
  - src/styles/dialogs.css
  - tests/browser.js
ordinal: 2000
workflow_history:
  - at: '2026-12-27T15:02:38Z'
    status: To Do
  - at: '2026-12-27T15:51:25Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:54:02Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
A difficult first run should give players a free way to learn from mistakes.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Players practise selecting cards, fighting armed and barehanded, healing, carrying a card forward and avoiding a room.
- [x] #2 The tutorial explains restrictions and scoring and is replayable from How to Play.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Offer a replayable lesson inside How to Play using a separate Classic run with seed 842. Guide the player through equipment, combat, healing, carry-over, avoidance and scoring. Exercise touch and keyboard, cancellation, mistakes and returning to a live game.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
A separate seed 842 run uses Classic rules and the existing fight dialog. A wrong first combat choice explains the cost and retries without changing HP. Verified the hand and health of an active BATTLE run after completion and replay. Checked 320 × 568, 390 × 844, 844 × 390 and 1280 × 720 in Chromium. Short landscape dialogs scroll.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added a five-step tutorial accessible from How to Play. It covers equipping, armed and barehanded combat, potion limits, carrying a card, avoiding and end scoring. All nine rules tests and offline browser checks passed, including keyboard, touch, cancellation and replay. Physical phones untested.
<!-- SECTION:FINAL_SUMMARY:END -->
