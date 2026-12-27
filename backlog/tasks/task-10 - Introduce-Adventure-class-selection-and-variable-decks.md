---
id: TASK-10
title: Introduce Adventure class selection and variable decks
status: Done
assignee:
  - '@claude'
created_date: '2026-12-27T15:03:09Z'
updated_date: '2026-12-27T21:16:18Z'
field_updated_at:
  status: '2026-12-27T17:03:59.197Z'
  assignee: '2026-12-27T16:58:50.165Z'
  content: '2026-12-27T21:16:18.206Z'
labels: []
milestone: m-1
dependencies:
  - TASK-1
documentation:
  - doc-1
modified_files:
  - README.md
  - package.json
  - src/main.js
  - src/artwork.js
  - src/assets/images/heroes.webp
  - src/game/heroes.js
  - src/game/deck.js
  - src/game/rules.js
  - src/game/controller.js
  - src/components/Board.js
  - src/components/Card.js
  - src/components/HUD.js
  - src/components/Home.js
  - src/components/Icon.js
  - src/components/Result.js
  - src/dialogs/Adventure.js
  - src/dialogs/Supply.js
  - src/styles/adventure.css
  - src/styles/home.css
  - src/styles/mobile.css
  - tests/rules.test.js
  - tests/adventure.js
ordinal: 10000
workflow_history:
  - at: '2026-12-27T15:03:10Z'
    status: To Do
  - at: '2026-12-27T16:58:50Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T17:03:59Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Adventure needs to support different heroes and deck sizes while preserving the four-card room system.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Players can inspect Wizard, Ranger, Knight and Scoundrel playstyles, abilities and provisional difficulties before purchase.
- [x] #2 Adventure supports the prototype deck and ends on exhaustion across deck sizes. Classic keeps its existing combat and shuffle.
- [x] #3 The Adventure Scoundrel starts at 20 HP without equipment, abilities or Jokers.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Describe the four classes and the two special card types in src/game/heroes.js and deck.js. Keep the Classic pool, order and seed streams untouched.
2. Derive room count from deck size, and take maximum health from the class. Special cards use a room choice and otherwise do nothing until TASK-11 and TASK-15.
3. Prototype decks are 44 + 2 Kings for the Scoundrel and 44 + 2 Kings + 2 Jokers for other classes.
4. Add an Adventure dialog to inspect every class. Only the Scoundrel can start until TASK-12 to TASK-14 add abilities.
5. Keep Adventure out of Classic statistics and achievements (TASK-23).
6. Test 44, 46, 48, 52 and 54 card decks in Node, and the dialog and a full run in Chromium.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Prototype deck is the 44 Classic cards plus two King merchants, with two Jokers for classes that use them: 46 cards for the Scoundrel, 48 for the others. Kings and Jokers only use up a choice until TASK-15 and TASK-11 give them effects. Only the Scoundrel can start; set playable in src/game/heroes.js as TASK-12 to TASK-14 land. Room count is deck size / 3 rounded up. A room cannot be avoided once the deck is empty. Adventure stays out of Classic statistics and achievements until TASK-23. Access is open to everyone, with no purchase gate until TASK-26. At the user's request, added Wizard, Ranger and Knight portraits (heroes.webp, drawn in code) and reused the Scoundrel portrait. Merchant and Joker cards still use a plain icon. How to Play still describes the 44-card game. The title menu was rearranged, which also fixed its overflow at 568 x 320.
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
author: @codex
created: 2026-12-27T21:16:18Z

---

TASK-43 supersedes the original prototype deck counts. Scoundrel now uses 44 cards. Each charge class uses 46, including two Jokers. Both red Kings are deferred.

---
<!-- COMMENTS:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added an Adventure mode with four inspectable classes, class avatars, class-based health and decks of any size. The Scoundrel can play the 46-card prototype. Classic deals, combat and scoring are unchanged. All 19 Node tests and three browser suites passed, covering 44, 46, 48, 52 and 54 card decks and a full Adventure run. Layouts were checked in Chromium at five sizes. No physical phone was tested.
<!-- SECTION:FINAL_SUMMARY:END -->
