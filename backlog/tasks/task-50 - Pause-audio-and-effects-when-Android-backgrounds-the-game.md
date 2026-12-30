---
id: TASK-50
title: Pause audio and effects when Android backgrounds the game
status: To Do
assignee: []
created_date: '2026-12-30T13:30:40Z'
labels:
  - android
  - mobile
milestone: m-4
dependencies:
  - TASK-46
references:
  - src/effects/audio.js
  - src/effects/atmosphere.js
  - tests/motion.js
priority: high
ordinal: 43000
workflow_history:
  - at: '2026-12-30T13:30:41Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Android can interrupt a deal, combat or room transition when the user locks the phone or switches apps. The existing visibility handling needs verification in the installed app.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Music, sound effects and rendering stop while backgrounded or locked. Returning respects mute and reduced motion.
- [ ] #2 Repeated pause and resume during deals, combat and room changes leave a playable board with no duplicated moves, music or animation loops.
- [ ] #3 Record a repeatable interruption test and confirm the existing browser motion suite passes.
<!-- AC:END -->
