---
id: TASK-45
title: Widen dungeon views and add depth, room transitions and ambient animation
status: To Do
assignee: []
created_date: '2026-12-27T22:15:10Z'
labels: []
dependencies: []
type: enhancement
ordinal: 38000
workflow_history:
  - at: '2026-12-27T22:15:11Z'
    status: To Do
    author: '@codex'
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Make each room feel like a place the player travels through. Preserve the existing pixel art and keep the cards and controls steady and readable.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Zoom out slightly in all five dungeon backgrounds to reveal more architecture without exposing blank edges or misaligning torchlight.
- [ ] #2 Advancing to the next room uses a brief, smooth forward camera movement that settles into the new view.
- [ ] #3 Create a subtle 3D effect with layered parallax so nearby scenery moves farther than distant walls.
- [ ] #4 Add distinct ambient animations suited to the rooms, such as drifting crypt mist, swaying temple vines or sparks rising from the forge.
- [ ] #5 Verify desktop and phone layouts, keep card input responsive during transitions and respect reduced motion preferences.
<!-- AC:END -->
