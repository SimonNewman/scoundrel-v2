---
id: TASK-61
title: Hide Adventure mode for the free first release
status: Done
assignee:
  - '@claude'
created_date: '2026-12-30T16:51:03Z'
updated_date: '2026-12-30T16:57:55Z'
field_updated_at:
  content: '2026-12-30T16:57:55.209Z'
  status: '2026-12-30T16:57:55.208Z'
labels:
  - release
  - adventure
milestone: m-4
dependencies: []
documentation:
  - doc-1
  - doc-3
decisions:
  - decision-1
modified_files:
  - index.html
  - package.json
  - vite.config.js
  - README.md
  - scripts/export-cards.js
  - scripts/output.js
  - src/main.js
  - src/dialogs/Play.js
  - src/game/features.js
  - src/game/save.js
  - src/landing/crypt.css
  - src/landing/crypt.js
  - src/landing/entrance.js
  - src/landing/library.js
  - tests/adventure-on.js
  - tests/adventure.js
  - tests/landing.js
  - tests/menu.js
  - tests/rules.test.js
ordinal: 54000
workflow_history:
  - at: '2026-12-30T16:51:04Z'
    status: In Progress
  - at: '2026-12-30T16:57:55Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3, 4]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The first Google Play release is the free game. Adventure may need payment, so it waits until real players are using the published app. The work so far must stay intact, tested and easy to switch back on.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The game offers no Adventure mode, heroes or Shrines, and links with ?hero= open the normal menu
- [x] #2 The landing page has no Adventure section or links, and the forge leads directly to the crypt in every supported layout
- [x] #3 One switch controls the game and the landing page, and a preview build with Adventure cannot reach dist or the APK
- [x] #4 Tests cover both states, and the README and backlog explain the switch
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Add one switch, apply it to the game entry points and the landing page build, connect the forge to the crypt, and test with the mode off and on.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
A saved Adventure run is hidden rather than deleted, but a new Classic or Practice run replaces it without asking.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Adventure is hidden from the game, landing page and APK by one switch, ADVENTURE in src/game/features.js. The forge now leads directly to the crypt. Verified with 42 unit tests, all browser suites with the mode off, and the Adventure, menu and landing suites with it on. The APK was built and its page matches dist, but it was not run on a phone. TASK-62 brings the mode back.
<!-- SECTION:FINAL_SUMMARY:END -->
