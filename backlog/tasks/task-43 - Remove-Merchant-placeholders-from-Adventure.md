---
id: TASK-43
title: Remove Merchant placeholders from Adventure
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T21:12:55Z'
updated_date: '2026-12-27T21:16:29Z'
field_updated_at:
  status: '2026-12-27T21:16:29.889Z'
  content: '2026-12-27T21:16:29.889Z'
labels: []
milestone: m-1
dependencies: []
documentation:
  - doc-1
modified_files:
  - src/artwork.js
  - src/components/Board.js
  - src/components/Card.js
  - src/dialogs/Adventure.js
  - src/dialogs/Supply.js
  - src/game/deck.js
  - src/game/rules.js
  - src/styles/adventure.css
  - tests/adventure.js
  - tests/rules.test.js
ordinal: 36000
workflow_history:
  - at: '2026-12-27T21:12:55Z'
    author: '@codex'
    status: In Progress
  - at: '2026-12-27T21:16:29Z'
    author: '@codex'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Players should not spend a room choice on an empty shop. Defer both red Kings and keep the remaining cards playable.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Adventure has 44 cards for the Scoundrel and 46 for charge classes. Neither King appears in the deck or interface.
- [x] #2 Classic deals, Joker rewards, Wizard spells and new saved runs still work.
- [x] #3 Park trading and remove dependencies on it from playtests, simulations and Endless.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Remove both placeholders and their interface. Refresh seeded coverage, align the roadmap and tasks, and verify the build and gameplay.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
The revised shuffle changes Adventure seeds. The existing save check rejects incompatible Adventure runs. Classic, Practice and Daily retain the original deck. Archived TASK-15, removed it from the dependencies of TASK-17, TASK-21 and TASK-29, and updated TASK-22, Phase 2 and the roadmap.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Removed both Merchant cards and all pass-by controls. Verified 44 cards for Adventure Scoundrel and 46 for charge classes. All 28 rules tests, the production build and all five Chromium suites passed. Playwright served the built HTML offline because direct file navigation was blocked. The motion suite passed on retry after a tap timeout.
<!-- SECTION:FINAL_SUMMARY:END -->
