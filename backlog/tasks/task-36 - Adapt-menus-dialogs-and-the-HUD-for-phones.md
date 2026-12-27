---
id: TASK-36
title: Adapt menus, dialogs and the HUD for phones
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:24:53Z'
updated_date: '2026-12-27T15:38:59Z'
field_updated_at:
  status: '2026-12-27T15:38:59.577Z'
  assignee: '2026-12-27T15:32:03.024Z'
  content: '2026-12-27T15:38:59.577Z'
labels:
  - mobile
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - index.html
  - src/main.js
  - src/styles/mobile.css
  - src/styles/dialogs.css
  - tests/browser.js
priority: high
ordinal: 1300
workflow_history:
  - at: '2026-12-27T15:24:54Z'
    status: To Do
  - at: '2026-12-27T15:32:03Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:38:59Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Small controls and the on-screen keyboard can prevent players from entering a seed, choosing a fight or returning to a run.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 At 320 × 568 and 390 × 844 CSS pixels, the title screen, guide, pause menu, combat choices and results have readable text and reachable controls. Long content scrolls without hiding actions.
- [x] #2 Players can enter, edit and submit a seed with the software keyboard open, then return to the game without a clipped screen.
- [x] #3 Health, equipped weapon, target limit and remaining cards stay readable. Interactive controls have distinct tap areas of at least 44 × 44 CSS pixels.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Fit home, seed entry, guide, menu, combat and results into the phone viewport with readable text and touch targets. Exercise the flows with a reduced viewport for the software keyboard and check desktop behaviour.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Checked home, pause, scrolling guide, combat, results, seed entry and replay using mobile Chromium. Simulated a keyboard by shrinking to 320 × 300 and 320 × 284. Verified touch control dimensions and both phone layouts.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Adjusted the HUD, home, dialogs and results for portrait play. Form controls stay reachable in short viewports. The offline suite passed. Real software keyboards still need checking on physical devices in TASK-39.
<!-- SECTION:FINAL_SUMMARY:END -->
