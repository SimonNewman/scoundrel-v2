---
id: TASK-39
title: Verify Classic on iOS Safari and Android Chrome
status: In Progress
assignee:
  - '@codex'
created_date: '2026-12-27T15:25:05Z'
updated_date: '2026-12-27T15:43:13Z'
field_updated_at:
  status: '2026-12-27T15:42:24.453Z'
  assignee: '2026-12-27T15:42:24.453Z'
  content: '2026-12-27T15:43:13.136Z'
labels:
  - mobile
milestone: m-0
dependencies:
  - TASK-35
  - TASK-37
documentation:
  - doc-1
modified_files:
  - tests/browser.js
priority: high
ordinal: 1500
workflow_history:
  - at: '2026-12-27T15:25:06Z'
    status: To Do
  - at: '2026-12-27T15:42:24Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:43:13Z'
    checked: {ac: [1]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Desktop Chromium checks do not exercise real taps, software keyboards or phone browser controls.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Automated mobile viewport tests exercise touch play in portrait and landscape, including previews, cancelled actions, combat, potions, avoidance and room transitions.
- [ ] #2 Record results on a physical iPhone with Safari and an Android phone with Chrome, including device, OS, browser version and seeds. Cover seed entry, rotation, backgrounding, returning to play, results and restart.
- [ ] #3 Confirm both devices can complete a run without clipped controls, unintended plays or lost state. Record reproducible issues and retest fixes that block play.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Run the same touch choices in portrait and landscape, including cancellations and a room change. Verify both mobile platforms on connected phones when available and record evidence separately from Chromium emulation.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
npm run test:e2e passed on the standalone build in Chromium. PLAY covers cancellations, combat, healing, wasted potions, carrying a card and rapid avoidance taps in both 320 × 568 and 844 × 390. BATTLE checks an open armed choice through rotation. ADB and devicectl found zero connected phones. Physical Safari and Chrome checks remain open, including software keyboard, background and return, and complete runs on each device.
<!-- SECTION:NOTES:END -->
