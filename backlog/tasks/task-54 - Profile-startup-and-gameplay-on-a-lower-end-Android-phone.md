---
id: TASK-54
title: Profile startup and gameplay on a lower-end Android phone
status: To Do
assignee: []
created_date: '2026-12-30T13:30:53Z'
labels:
  - android
  - testing
milestone: m-4
dependencies:
  - TASK-47
  - TASK-50
references:
  - src/main.js
  - src/effects/atmosphere.js
  - vite.config.js
priority: medium
ordinal: 47000
workflow_history:
  - at: '2026-12-30T13:30:55Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-38 covers mobile browser rendering. The packaged WebView also needs measurements for embedded media startup, sustained play and background work.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Record device, OS, WebView, build, cold launch time, peak memory, frame timing during a BATTLE deal and room change, and idle and background CPU use.
- [ ] #2 Repeat runs and background cycles without crashes or steadily growing memory. Compare with the same seed in Chrome where possible.
- [ ] #3 Record reproducible performance issues and retest any fixes needed for responsive play on the same device.
<!-- AC:END -->
