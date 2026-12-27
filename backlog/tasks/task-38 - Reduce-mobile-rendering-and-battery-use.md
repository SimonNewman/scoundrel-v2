---
id: TASK-38
title: Reduce mobile rendering and battery use
status: In Progress
assignee:
  - '@codex'
created_date: '2026-12-27T15:25:02Z'
updated_date: '2026-12-27T15:47:29Z'
field_updated_at:
  status: '2026-12-27T15:45:25.632Z'
  assignee: '2026-12-27T15:45:25.632Z'
  content: '2026-12-27T15:47:29.589Z'
labels:
  - mobile
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - src/effects/atmosphere.js
  - src/main.js
  - src/styles/animations.css
  - tests/browser.js
priority: medium
ordinal: 9100
workflow_history:
  - at: '2026-12-27T15:25:03Z'
    status: To Do
  - at: '2026-12-27T15:45:25Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:47:29Z'
    checked: {ac: [2, 3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Lighting, particles and card animations can keep a phone busy even when a player pauses to think or switches apps.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Record comparable before and after measurements of frame timing and idle CPU or energy use on the same phone with the same seed and device settings.
- [x] #2 Show a measured reduction in idle rendering work. Continuous visual effects stop while the page is hidden and resume without changing the run or duplicating animation loops.
- [x] #3 Deals, combat and room changes still give clear feedback with reduced motion both enabled and disabled.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Measure a six-second idle window after the BATTLE deal on the same Chromium phone profile. Suspend the canvas loop during touch inactivity and when hidden. Check wake-up, motion preferences and gameplay. Leave the hardware comparison open if no phone is connected.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Compared c146915 with the working tree in headless Chromium, 390 × 844 mobile touch, offline build, normal motion, BATTLE. Waited 4.5 seconds after dealing and sampled for 6 seconds. Counted #air clearRect calls and the change in CDP Performance TaskDuration. Before, 180 redraws at 33.33 ms mean intervals and 126 ms of renderer task time. After, zero idle redraws and 4 ms task time. These are single emulated samples, not phone energy measurements.

Coarse-pointer screens freeze ambient effects after 3 seconds without activity. Hiding the page cancels the loop and discards transient effects. A simulated hide produced zero redraws and four consecutive visibility restores produced 16 redraws in 500 ms with 43 cards still present. Verified BATTLE through combat and room two with motion, PLAY with reduced motion, all 9 rules tests and the offline browser suite. No physical iPhone or Android device connected. Repeat the baseline and updated build on one phone with fixed settings, recording frame timing and idle CPU or energy before closing AC 1.
<!-- SECTION:NOTES:END -->
