---
id: TASK-35
title: Make card previews and actions work by touch
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:24:49Z'
updated_date: '2026-12-27T15:38:59Z'
field_updated_at:
  status: '2026-12-27T15:38:59.446Z'
  assignee: '2026-12-27T15:32:01.682Z'
  content: '2026-12-27T15:38:59.446Z'
labels:
  - mobile
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - src/components/Card.js
  - src/game/controller.js
  - src/dialogs/Guide.js
  - src/dialogs/Supply.js
  - src/styles/dialogs.css
  - tests/browser.js
priority: high
ordinal: 1200
workflow_history:
  - at: '2026-12-27T15:24:50Z'
    status: To Do
  - at: '2026-12-27T15:32:01Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:38:59Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Players using a touchscreen need to understand the consequences of picking a card before it is spent. Hover and keyboard shortcuts are unavailable on many phones.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Players can inspect damage, lethal outcomes, weapon restrictions, potion waste and equipment replacement by touch and dismiss the preview without spending a card.
- [x] #2 Players can fight armed or barehanded, equip, heal, discard and avoid using touch alone. Blocked actions explain the relevant rule.
- [x] #3 Rapid taps during a transition cannot spend another card or skip a room. Mouse and keyboard controls still work.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Use the existing combat dialog for touch fights and offer a cancellable preview for supplies. Keep click and shortcut behaviour. Test cancellation, blocked choices, rapid taps and replay in Chromium.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Verified touch previews, cancellation, weapon replacement and potion waste with PLAY and BATTLE. Seed 223 showed both lethal and blocked attacks. Rapid taps during animated avoidance left 41 cards, with no extra action. Checked keyboard and mouse in the desktop suite.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Touch starts a cancellable choice for every card. Existing desktop controls remain available. Browser tests passed in Chromium emulation. Physical phones remain in TASK-39.
<!-- SECTION:FINAL_SUMMARY:END -->
