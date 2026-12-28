---
id: TASK-45
title: Widen dungeon views and add depth, room transitions and ambient animation
status: In Progress
assignee:
  - '@codex'
created_date: '2026-12-27T22:15:10Z'
updated_date: '2026-12-28T10:16:54Z'
field_updated_at:
  status: '2026-12-27T22:22:54.907Z'
  assignee: '2026-12-27T22:22:54.907Z'
  content: '2026-12-28T10:16:54.117Z'
labels: []
dependencies: []
modified_files:
  - src/assets/images/room-1-portrait.webp
  - src/assets/images/room-2-portrait.webp
  - src/assets/images/room-3-portrait.webp
  - src/assets/images/room-4-portrait.webp
  - src/assets/images/room-5-portrait.webp
  - README.md
  - src/artwork.js
  - src/effects/atmosphere.js
  - src/styles/base.css
  - tests/browser.js
  - src/effects/roomAmbience.js
  - index.html
  - tests/motion.js
  - src/assets/images/intro-portrait.webp
  - src/assets/images/defeat-portrait.webp
  - src/assets/images/victory-portrait.webp
  - src/styles/animations.css
  - src/styles/cards.css
  - src/styles/mobile.css
  - src/components/Board.js
  - src/game/controller.js
  - src/effects/parallax.js
type: enhancement
ordinal: 38000
workflow_history:
  - at: '2026-12-27T22:15:11Z'
    author: '@codex'
    status: To Do
  - at: '2026-12-27T22:22:54Z'
    author: '@codex'
    from: To Do
    status: In Progress
  - at: '2026-12-28T07:43:19Z'
    author: '@codex'
    checked: {ac: [1]}
  - at: '2026-12-28T07:50:40Z'
    author: '@codex'
    checked: {ac: [4]}
  - at: '2026-12-28T10:10:40Z'
    author: '@codex'
    checked: {ac: [2, 5]}
  - at: '2026-12-28T10:16:54Z'
    author: '@codex'
    checked: {ac: [3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Make each room feel like a place the player travels through. Preserve the existing pixel art and keep the cards and controls steady and readable.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Zoom out slightly in all five dungeon backgrounds to reveal more architecture without exposing blank edges or misaligning torchlight.
- [x] #2 Advancing to the next room uses a brief, smooth forward camera movement that settles into the new view.
- [x] #3 Create a subtle 3D effect with layered parallax so nearby scenery moves farther than distant walls.
- [x] #4 Add distinct ambient animations suited to the rooms, such as drifting crypt mist, swaying temple vines or sparks rising from the forge.
- [x] #5 Verify desktop and phone layouts, keep card input responsive during transitions and respect reduced motion preferences.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
First improve room framing across phone, tablet and desktop viewports. Check all five rooms and torch alignment. Keep transitions, parallax and new ambient effects for subsequent passes.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Added 1:2 portrait versions of all five rooms, with separate torch coordinates and automatic landscape switching. At 390 × 844, 92% of the new scene width is visible compared with 26% of the previous landscape image. Checked desktop, phone and tablet framing in offline Chromium, including rotation. All 34 rules tests passed. Room transitions, parallax, ambient animation and final motion testing remain open.

Added 12 fps pixel animations behind the cards. The castle has bats and moonlight, the temple has leaves and fireflies, the library has runes and portal sparks, the forge has molten falls and embers, and the crypt has mist, wisps and candlelight. Verified landscape and portrait movement for every room, reduced motion, mouse and touch in Chromium. Room travel, parallax and final transition testing remain open.

Extended portrait framing to the title, defeat and victory screens. Checked the three screens at 320 × 568, 390 × 844, 768 × 1024 and 1280 × 720. On touch devices, room animations and card drift now share a one-minute idle timer that resets on a tap or keypress.

Added pixel animations to the title (cloak, bats and clouds), defeat (candles, ground mist and falling ash) and victory (sunbeams, swaying ivy and treasure glints). Each uses the same 12 fps layer, idle pause and reduced-motion setting as the five rooms. Checked all three scenes in Chromium in both orientations.

The camera moves through the doorway over 900 ms when clearing or avoiding a room. The new hand arrives on its original schedule. Verified both rooms move forward, tested tapping the held card during arrival at 960 × 540 and 390 × 844, and checked that switching to reduced motion settles the scene. Separate foreground and wall parallax remains open.

Added perspective to the floor and both side walls during room travel. The doorway anchors the view, and the hand and HUD remain outside the moving layers. Checked all five rooms in portrait and landscape, including rotation and reduced motion during travel. The parallax version is on codex/room-parallax for visual review.
<!-- SECTION:NOTES:END -->
