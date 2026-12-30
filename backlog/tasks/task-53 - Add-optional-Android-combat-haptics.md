---
id: TASK-53
title: Add optional Android combat haptics
status: To Do
assignee: []
created_date: '2026-12-30T13:30:50Z'
labels:
  - android
  - optional
milestone: m-4
dependencies:
  - TASK-46
references:
  - src/game/controller.js
  - src/dialogs/Settings.js
priority: low
ordinal: 46000
workflow_history:
  - at: '2026-12-30T13:30:52Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
A short tactile cue could reinforce a resolved hit. This polish is optional and should not hold up the Android release.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A completed hit gives one short cue on supported hardware. Previews, cancelled choices and replaying a save do not vibrate.
- [ ] #2 Disabling feedback or using an unsupported device leaves combat usable and silent to touch. Browser play is unchanged.
<!-- AC:END -->
