---
id: TASK-37
title: Support rotation, tablets and mobile safe areas
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:24:58Z'
updated_date: '2026-12-27T15:41:57Z'
field_updated_at:
  status: '2026-12-27T15:41:57.543Z'
  assignee: '2026-12-27T15:39:07.051Z'
  content: '2026-12-27T15:41:57.543Z'
labels:
  - mobile
milestone: m-0
dependencies:
  - TASK-34
  - TASK-36
documentation:
  - doc-1
modified_files:
  - index.html
  - src/styles/mobile.css
  - tests/browser.js
priority: high
ordinal: 1400
workflow_history:
  - at: '2026-12-27T15:25:00Z'
    status: To Do
  - at: '2026-12-27T15:39:07Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:41:57Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Players rotate their devices during runs. Screen cutouts, gesture bars and changing browser controls can cover important parts of the game.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Check phone landscape at 844 × 390 and tablet layouts at 768 × 1024 and 1024 × 768 CSS pixels. Cards, HUD and dialog actions remain reachable without zoom.
- [x] #2 Rotating during a room or combat choice preserves the seed, hand, health, weapon, turn and pending choice without playing a card.
- [x] #3 Browser controls expanding or collapsing, display cutouts and home indicators never obscure required information or controls.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Keep one row of cards in landscape. Reuse mobile button sizes and scrollable dialogs, allow for browser chrome and safe areas, then test an open fight across both tablet orientations and phone rotation.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Verified 844 × 390 phone landscape and both tablet orientations at 768 × 1024 and 1024 × 768. Chromium safe-area overrides simulated 47px side cutouts, top cutouts and bottom gesture areas. Reducing viewport height from 844px to 724px kept controls visible. A pending BATTLE fight retained its choices, cards, seed and HP after rotation.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
The game keeps the four-card row in landscape and reflows into two columns in portrait. Controls and dialogs use the safe viewport. Offline Chromium tests passed. Physical device checks remain in TASK-39.
<!-- SECTION:FINAL_SUMMARY:END -->
