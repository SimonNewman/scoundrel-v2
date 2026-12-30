---
id: TASK-49
title: Fit the Android board around system bars and cutouts
status: To Do
assignee: []
created_date: '2026-12-30T13:30:20Z'
labels:
  - android
  - mobile
milestone: m-4
dependencies:
  - TASK-46
references:
  - src/styles/mobile.css
  - play/index.html
  - tests/browser.js
priority: high
ordinal: 42000
workflow_history:
  - at: '2026-12-30T13:30:21Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The existing mobile layout handles browser safe areas. Immersive Android play also needs to handle transient system bars, rotation and keyboard resizing.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 In portrait and landscape, the board, HUD and dialogs remain readable and tappable on a small phone and a tablet, including when system bars reappear.
- [ ] #2 Seed entry remains visible above the keyboard. Rotation with combat open preserves the selected card without committing a move.
- [ ] #3 Record checks with gesture and three-button navigation, a cutout and enlarged system text. Browser layout tests still pass.
<!-- AC:END -->
