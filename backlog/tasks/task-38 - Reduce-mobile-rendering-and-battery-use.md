---
id: TASK-38
title: Reduce mobile rendering and battery use
status: To Do
assignee: []
created_date: '2026-12-27T15:25:02Z'
labels:
  - mobile
milestone: m-0
dependencies: []
documentation:
  - doc-1
priority: medium
ordinal: 9100
workflow_history:
  - at: '2026-12-27T15:25:03Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Lighting, particles and card animations can keep a phone busy even when a player pauses to think or switches apps.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Record comparable before and after measurements of frame timing and idle CPU or energy use on the same phone with the same seed and device settings.
- [ ] #2 Show a measured reduction in idle rendering work. Continuous visual effects stop while the page is hidden and resume without changing the run or duplicating animation loops.
- [ ] #3 Deals, combat and room changes still give clear feedback with reduced motion both enabled and disabled.
<!-- AC:END -->
