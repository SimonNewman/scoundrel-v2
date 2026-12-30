---
id: TASK-62
title: Bring back Adventure mode after the free release
status: To Do
assignee: []
created_date: '2026-12-30T16:51:04Z'
updated_date: '2026-12-30T16:55:44Z'
field_updated_at:
  content: '2026-12-30T16:55:44.053Z'
labels:
  - release
  - adventure
milestone: m-2
dependencies:
  - TASK-61
  - TASK-58
references:
  - src/game/features.js
documentation:
  - doc-1
  - doc-3
decisions:
  - decision-1
ordinal: 55000
workflow_history:
  - at: '2026-12-30T16:51:06Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Adventure was hidden for the free first release (TASK-61). Bring it back once the app is published on Google Play and real players are using it. Decide first whether it will be paid, because switching it on makes it free to everyone.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The app is live on Google Play and there is evidence of real players using it
- [ ] #2 Free or paid is decided and recorded. If paid, the purchase in TASK-26 works before Adventure is public
- [ ] #3 ADVENTURE is true in src/game/features.js, and the game, landing page, npm test and npm run test:e2e all work with it
- [ ] #4 The README, landing page handoff, roadmap and Play listing describe Adventure as available
- [ ] #5 Adventure hero selection, abilities and saved runs are verified offline in the installed Android app, which TASK-55 leaves out
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Decide free or paid, and finish TASK-26 first if paid. The switch has no payment check.
2. Set ADVENTURE to true in src/game/features.js. This restores the Play menu entry, ?hero= links, Adventure saves and the landing page library.
3. Run npm test and npm run test:e2e, then review the forge, library and crypt on a phone and desktop.
4. Check the app on a phone, then update the README, doc-1, doc-3 and the Play listing.
5. Once Adventure is public, the switch, scripts/output.js and the no adventure blocks in index.html can be removed.
Related work: TASK-17 playtests, TASK-23 records, TASK-24 trial, TASK-26 purchase.
<!-- SECTION:PLAN:END -->
