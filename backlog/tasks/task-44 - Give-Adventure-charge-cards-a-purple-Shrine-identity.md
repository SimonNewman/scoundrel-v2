---
id: TASK-44
title: Give Adventure charge cards a purple Shrine identity
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T21:22:54Z'
updated_date: '2026-12-27T21:27:08Z'
field_updated_at:
  status: '2026-12-27T21:27:08.597Z'
  content: '2026-12-27T21:27:08.597Z'
labels: []
milestone: m-1
dependencies: []
documentation:
  - doc-1
modified_files:
  - README.md
  - backlog/docs/Scoundrel-product-proposal-and-roadmap.md
  - src/assets/images/magic.png
  - src/components/Board.js
  - src/components/Icon.js
  - src/dialogs/Adventure.js
  - src/dialogs/Spells.js
  - src/dialogs/Supply.js
  - src/effects/atmosphere.js
  - src/game/deck.js
  - src/styles/adventure.css
  - tests/adventure.js
ordinal: 37000
workflow_history:
  - at: '2026-12-27T21:22:55Z'
    author: '@codex'
    status: In Progress
  - at: '2026-12-27T21:27:08Z'
    author: '@codex'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
A shrine lets any class channel power in the dungeon. Give it a distinct purple palette.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Both cards show a purple Shrine, a crystal symbol and +1 charge. The preview offers Channel Power.
- [x] #2 Keep card IDs, deals, charge rules and spell art unchanged.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Replace the jester tile in the magic sheet, update player-facing labels and check the Adventure flow in Chromium.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Matched the dungeon backgrounds and pixel scale of the potion and weapon cards. Checked seed 17 as Wizard on desktop and phone. All 28 rules checks and the Adventure browser tests passed. Pixel comparison confirmed all three spell tiles are unchanged.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Both Adventure charge cards now show a purple Shrine. Channel Power grants one class charge. Card IDs, seeded deals and Classic rules are unchanged.
<!-- SECTION:FINAL_SUMMARY:END -->
