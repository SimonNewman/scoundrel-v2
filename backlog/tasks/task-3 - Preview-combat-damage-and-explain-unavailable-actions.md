---
id: TASK-3
title: Preview combat damage and explain unavailable actions
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:02:38Z'
updated_date: '2026-12-27T15:19:00Z'
field_updated_at:
  status: '2026-12-27T15:19:00.420Z'
  assignee: '2026-12-27T15:17:00.585Z'
  content: '2026-12-27T15:19:00.420Z'
labels: []
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - src/components/Card.js
  - src/components/HUD.js
  - src/dialogs/Combat.js
  - src/game/controller.js
  - src/game/rules.js
  - tests/browser.js
  - tests/rules.test.js
ordinal: 3000
workflow_history:
  - at: '2026-12-27T15:02:40Z'
    status: To Do
  - at: '2026-12-27T15:17:00Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:19:00Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Players need to understand the cost of a choice before committing a card.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Armed and barehanded previews agree with resolved damage and indicate lethal outcomes.
- [x] #2 Weapon limits are visible and unavailable actions explain the relevant rule.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Share the rules calculation for actual HP loss between combat, card hints and the fight dialog.
2. Show the weapon target limit on blocked cards and explain blocked avoidance for keyboard and pointer players.
3. Test preview and resolution agreement, lethal hits and blocked actions in the offline build.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Seed 223 reproduces the preview bug. After taking cards 1 and 2, card 3 would display 9 or 12 HP lost with just 8 remaining. Both previews now show 8 HP and mark the hit lethal. Cancelling and fighting card 4 armed leaves 5 HP and a target limit of 6. The carried card explains the limit in its hint and dialog.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Card hints, combat choices and resolution share the same HP loss calculation. Blocked attacks show the current weapon cap. The Avoid Room control and A shortcut explain restrictions. All 9 rules tests, offline Chromium checks and git diff --check passed.
<!-- SECTION:FINAL_SUMMARY:END -->
